(function () {
  "use strict";

  let data = window.DOCUTIS_DATA;
  const mediaData = window.DOCUTIS_MEDIA || { items: [] };
  const cardsElement = document.getElementById("cards");
  const detailsElement = document.getElementById("details");
  const filtersElement = document.getElementById("categoryFilters");
  const libraryStatsElement = document.getElementById("libraryStats");
  const noResultElement = document.getElementById("noResult");
  const resultStatusElement = document.getElementById("resultStatus");
  const searchClear = document.getElementById("searchClear");
  const searchInput = document.getElementById("searchInput");
  const guideCards = Array.from(document.getElementById("guideEntries")?.querySelectorAll(".nail-entry-card") || []);
  const reviewDashboardCounts = document.getElementById("reviewDashboardCounts");
  const reviewUi = window.DOCUTIS_REVIEW_UI || null;
  const praxis = window.DOCUTIS_PRAXIS;
  let activeCategory = "all";
  let lastOpenedCard = null;
  let displayedCondition = null;

  function prefersReducedMotion() {
    try {
      return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (error) {
      return false;
    }
  }

  function focusWithoutScrolling(element) {
    if (!element || typeof element.focus !== "function") return;
    try {
      element.focus({ preventScroll: true });
    } catch (error) {
      element.focus();
    }
  }

  function scrollElementIntoView(element) {
    if (!element || typeof element.scrollIntoView !== "function") return;
    const behavior = prefersReducedMotion() ? "auto" : "smooth";
    try {
      element.scrollIntoView({ behavior, block: "start" });
    } catch (error) {
      element.scrollIntoView();
    }
  }

  function appendTextElement(parent, tagName, value, className) {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    element.textContent = value;
    parent.appendChild(element);
    return element;
  }

  function categoryTitle(categoryId) {
    const category = data.categories.find(item => item.id === categoryId);
    return category ? category.title : "Uncategorized";
  }

  function subcategoryTitle(subcategoryId) {
    const subcategory = data.subcategories.find(item => item.id === subcategoryId);
    return subcategory ? subcategory.title : "Uncategorized";
  }

  function codingSearchText(coding) {
    const diagnoses = coding.diagnoses.flatMap(item => [item.system, item.version, item.code, item.label, item.note]);
    const oncology = coding.icdo
      ? [coding.icdo.system, coding.icdo.version, coding.icdo.topography.code, coding.icdo.topography.label,
        coding.icdo.topography.note, ...coding.icdo.morphologies.flatMap(item => [item.code, item.label, item.note])]
      : [];
    return [...diagnoses, ...oncology, coding.icdoApplicability, coding.verificationNote].filter(Boolean);
  }

  function compactCodingLabel(disease) {
    const diagnosis = disease.coding.diagnoses[0];
    if (diagnosis) return `${diagnosis.system}: ${diagnosis.code}`;
    const morphology = disease.coding.icdo && disease.coding.icdo.morphologies[0];
    if (morphology) return `ICD-O ${disease.coding.icdo.version} morphology: ${morphology.code}`;
    return "Coding: verification required";
  }

  function clinicalProfileSearchText(profile) {
    if (!profile) return [];
    const values = [];
    function visit(value) {
      if (value === null || value === undefined) return;
      if (typeof value === "string") values.push(value);
      else if (Array.isArray(value)) value.forEach(visit);
      else if (typeof value === "object") Object.values(value).forEach(visit);
    }
    visit(profile.aliases);
    visit(profile.epidemiology);
    visit(profile.etiology);
    visit(profile.presentation);
    return values;
  }

  function normalizeSearch(value) {
    return String(value)
      .replace(/İ/g, "i").replace(/ı/g, "i")
      .replace(/[Şş]/g, "s").replace(/[Ğğ]/g, "g").replace(/[Çç]/g, "c")
      .replace(/[Öö]/g, "o").replace(/[Üü]/g, "u")
      .normalize("NFKD").replace(/\p{M}/gu, "").toLocaleLowerCase("en")
      .replace(/[‐‑‒–—-]/g, " ").replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
  }

  function searchValues(value) {
    if (!value) return [];
    const text = String(value);
    const turkish = window.DOCUTIS_LOCALE?.translate?.(text);
    return turkish && turkish !== text ? [text, turkish] : [text];
  }

  const buildSearchIndex = () => data.diseases.map(disease => ({
    disease,
    fields: [disease.name, window.DOCUTIS_LOCALE?.conditionName(disease.name), disease.alternative, disease.description, categoryTitle(disease.category),
      subcategoryTitle(disease.subcategory), ...(praxis?.aliases(disease.id) || []), ...codingSearchText(disease.coding), ...clinicalProfileSearchText(disease.clinicalProfile)]
      .flatMap(searchValues).filter(Boolean).map(normalizeSearch)
  }));
  let searchIndex = buildSearchIndex();

  // Dictionaries arrive on demand. Rebuild only when one is replaced, rather
  // than translating and normalizing every title on every search keystroke.
  let germanSearchIndex;
  let germanNameMap;
  let indexedGermanReference;
  let indexedGermanLocale;
  let indexedTurkishLocale;
  function currentSearchIndex() {
    if (document.documentElement?.lang === "tr" && window.DOCUTIS_CLINICAL_LOCALE && window.DOCUTIS_CLINICAL_LOCALE !== indexedTurkishLocale) {
      indexedTurkishLocale = window.DOCUTIS_CLINICAL_LOCALE;
      searchIndex = buildSearchIndex();
      germanSearchIndex = null;
      germanNameMap = null;
    }
    const reference = window.DOCUTIS_GERMAN_REFERENCE;
    const locale = window.DOCUTIS_GERMAN_LOCALE;
    if (document.documentElement?.lang !== "de" || !reference) return searchIndex;
    if (!germanSearchIndex || reference !== indexedGermanReference || locale !== indexedGermanLocale) {
      germanNameMap = new Map();
      germanSearchIndex = searchIndex.map(({ disease, fields }) => {
        const deName = reference[disease.name] || locale?.[disease.name];
        if (deName) germanNameMap.set(disease.id, deName);
        return {
          disease,
          fields: fields.concat([
            deName,
            ...[categoryTitle(disease.category), subcategoryTitle(disease.subcategory)]
              .map(label => reference[label] || locale?.[label]),
            // Match the aliases already displayed in the German condition detail.
            reference[`Alternative name: ${disease.alternative}`]?.replace(/^Alternativbezeichnung:\s*/, "")
          ].filter(Boolean).map(normalizeSearch))
        };
      });
      indexedGermanReference = reference;
      indexedGermanLocale = locale;
    }
    return germanSearchIndex;
  }

  function filteredDiseases() {
    const query = normalizeSearch(searchInput.value);
    const searchable = (query ? currentSearchIndex() : searchIndex)
      .filter(({ disease }) => activeCategory === "all" || disease.category === activeCategory);
    if (!query) return searchable.map(({ disease }) => disease);
    const phraseMatches = searchable.filter(({ fields }) => fields.some(field => field.includes(query)));
    if (phraseMatches.length) return phraseMatches.map(({ disease }) => disease);
    const terms = query.split(" ");
    return searchable.filter(({ fields }) => terms.every(term => fields.some(field => field.includes(term))))
      .map(({ disease }) => disease);
  }

  function conditionUrl(id) {
    if (!window.location) return "";
    const url = new URL(window.location.href);
    if (id) url.searchParams.set("condition", id);
    else url.searchParams.delete("condition");
    if (url.hash.startsWith("#detail-") && (!id || id !== displayedCondition)) url.hash = "";
    return `${url.pathname}${url.search}${url.hash}`;
  }

  function updateConditionUrl(id, mode = "push", state = {}) {
    if (!window.history?.[`${mode}State`] || !window.location) return;
    window.history[`${mode}State`]({ ...state, docutisCondition: id || null }, "", conditionUrl(id));
  }

  function hideDetails(options = {}) {
    const wasOpen = !detailsElement.hidden;
    displayedCondition = null;
    detailsElement.hidden = true;
    detailsElement.replaceChildren();
    if (options.clearUrl) updateConditionUrl(null, "replace");
    if (wasOpen && options.restoreFocus) {
      const target = lastOpenedCard && document.contains(lastOpenedCard) ? lastOpenedCard : searchInput;
      target.focus();
    }
  }

  function closeDiseaseDetails() {
    if (window.location && new URL(window.location.href).searchParams.has("condition")) {
      if (window.history?.state?.docutisCondition && !window.history.state.directEntry && window.history.length > 1) {
        window.history.back();
        return;
      }
      updateConditionUrl(null, "replace");
    }
    hideDetails({ restoreFocus: true });
  }

  function activeLang() {
    const lang = document.documentElement?.lang;
    return lang === "tr" || lang === "de" ? lang : "en";
  }

  function localizedDiseaseName(disease) {
    const lang = activeLang();
    if (lang === "tr") {
      return window.DOCUTIS_LOCALE?.conditionName?.(disease.name) || window.DOCUTIS_LOCALE?.translate?.(disease.name) || disease.name;
    }
    if (lang === "de") {
      if (!germanNameMap && window.DOCUTIS_GERMAN_REFERENCE) currentSearchIndex();
      return germanNameMap?.get(disease.id) || disease.name;
    }
    return disease.name;
  }

  function sortDiseasesAlphabetically(list) {
    const lang = activeLang();
    const collator = typeof Intl === "object" && Intl.Collator
      ? new Intl.Collator(lang, { sensitivity: "base", numeric: true })
      : null;
    return list.slice().sort((a, b) => {
      const nameA = localizedDiseaseName(a);
      const nameB = localizedDiseaseName(b);
      return collator ? collator.compare(nameA, nameB) : nameA.localeCompare(nameB, lang);
    });
  }

  function buildCaseCountMap() {
    const cases = (window.DOCUTIS_CASE_INDEX || window.DOCUTIS_CASES)?.cases;
    const counts = new Map();
    if (!Array.isArray(cases)) return counts;
    const seenIds = new Set();
    const seenLesions = new Set();
    for (const item of cases) {
      if (!item || !item.diseaseId) continue;
      if (item.id) {
        if (seenIds.has(item.id)) continue;
        seenIds.add(item.id);
      }
      const duplicateKey = window.DOCUTIS_LESIONS?.idOf?.(item.id) || item.duplicateOf || item.sameLesionAs || item.duplicateLesionId;
      if (duplicateKey) {
        if (seenLesions.has(duplicateKey)) continue;
        seenLesions.add(duplicateKey);
      } else if (item.id) {
        seenLesions.add(item.id);
      }
      counts.set(item.diseaseId, (counts.get(item.diseaseId) || 0) + 1);
    }
    return counts;
  }

  function formatCaseCount(count) {
    const lang = activeLang();
    if (lang === "tr") return `${count} vaka`;
    if (lang === "de") return `${count} ${count === 1 ? "Fall" : "Fälle"}`;
    return `${count} ${count === 1 ? "case" : "cases"}`;
  }

  function createCard(disease, caseCounts) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.dataset.conditionId = disease.id;
    // No aria-label: the visible card text is the accessible name (WCAG 2.5.3 label in name).
    appendTextElement(card, "span", disease.name, "card-title");
    appendTextElement(card, "span", subcategoryTitle(disease.subcategory), "subcategory-label");
    appendTextElement(card, "span", disease.description, "card-description");
    const footer = document.createElement("span");
    footer.className = "card-footer-meta";
    appendTextElement(footer, "span", compactCodingLabel(disease), "icd");
    const caseCount = caseCounts ? (caseCounts.get(disease.id) || 0) : 0;
    if (caseCount > 0) {
      const badge = appendTextElement(footer, "span", formatCaseCount(caseCount), "card-case-count");
      badge.setAttribute("data-no-translate", "");
      badge.dataset.caseCount = String(caseCount);
    }
    card.appendChild(footer);
    card.addEventListener("click", () => {
      lastOpenedCard = card;
      showDisease(disease.id, { updateUrl: true });
    });
    return card;
  }

  let renderedMatches;
  let renderedLang;
  let renderedCaseTotal = -1;
  // Kept for backwards-compatibility when a test harness mounts legacy guideEntries.
  function updateGuideEntries(conditionCount) {
    if (!guideCards.length) return;
    const terms = normalizeSearch(searchInput.value).split(" ").filter(Boolean);
    guideCards.forEach(card => {
      const text = normalizeSearch(Array.from(card.querySelectorAll("strong"))
        .concat(Array.from(card.querySelectorAll("span")))
        .flatMap(element => ["data-en", "data-tr", "data-de"].map(name => element.getAttribute(name) || ""))
        .join(" "));
      card.hidden = Boolean(terms.length && conditionCount) && !terms.every(term => text.includes(term));
    });
  }

  function renderCards(options = {}) {
    const matches = filteredDiseases();
    const lang = activeLang();
    const caseCounts = buildCaseCountMap();
    const caseTotal = caseCounts.size;
    if (options.preserveDetails && !options.force && renderedLang === lang && renderedCaseTotal === caseTotal &&
        matches.length === renderedMatches?.length &&
        matches.every((disease, index) => disease === renderedMatches[index])) return;
    renderedMatches = matches;
    renderedLang = lang;
    renderedCaseTotal = caseTotal;
    const focusedCard = options.preserveDetails && document.activeElement?.dataset?.conditionId;
    const openedCard = options.preserveDetails && lastOpenedCard?.dataset.conditionId;
    const sections = [];
    data.categories.forEach(category => {
      const categoryDiseases = sortDiseasesAlphabetically(matches.filter(disease => disease.category === category.id));
      if (!categoryDiseases.length) return;
      const section = document.createElement("section");
      section.className = "category-section";
      section.setAttribute("aria-labelledby", `category-${category.id}`);
      const heading = appendTextElement(section, "h3", category.title, "category-title");
      heading.id = `category-${category.id}`;
      const grid = document.createElement("div");
      grid.className = "category-grid";
      categoryDiseases.forEach(disease => grid.appendChild(createCard(disease, caseCounts)));
      section.appendChild(grid);
      sections.push(section);
    });
    // Build off-DOM, then publish the result in one mutation for the locale observer.
    cardsElement.replaceChildren(...sections);
    updateGuideEntries(matches.length);
    noResultElement.style.display = matches.length ? "none" : "block";
    resultStatusElement.textContent = `${matches.length} condition${matches.length === 1 ? "" : "s"} shown.`;
    if (searchClear) searchClear.hidden = !searchInput.value;
    if (options.preserveDetails) {
      const currentCards = (focusedCard || openedCard) ? Array.from(cardsElement.querySelectorAll(".card")) : [];
      const findCard = id => currentCards.find(card => card.dataset.conditionId === id);
      if (openedCard) lastOpenedCard = findCard(openedCard);
      if (focusedCard) focusWithoutScrolling(findCard(focusedCard) || searchInput);
    } else {
      hideDetails({ clearUrl: !options.preserveUrl && !detailsElement.hidden });
    }
  }

  function addDetailSection(parent, title, content, id, modifier = "") {
    const section = document.createElement("section");
    section.className = `detail-section${modifier ? ` ${modifier}` : ""}`;
    section.id = id;
    appendTextElement(section, "h3", title);
    appendTextElement(section, "p", content);
    parent.appendChild(section);
    return section;
  }

  function humanize(value) {
    return String(value)
      .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
      .replaceAll("-", " ")
      .replace(/\b\w/g, character => character.toUpperCase());
  }

  function chipSource(value) {
    if (window.DOCUTIS_LOCALE && typeof window.DOCUTIS_LOCALE.chipSource === "function") {
      return window.DOCUTIS_LOCALE.chipSource(value);
    }
    return humanize(value);
  }

  function addStructuredList(parent, values, className = "structured-list") {
    const list = document.createElement("ul");
    list.className = className;
    values.forEach(value => appendTextElement(list, "li", value));
    parent.appendChild(list);
    return list;
  }

  function addStructuredField(parent, label, values) {
    if (!values || (Array.isArray(values) && !values.length)) return;
    const row = document.createElement("div");
    row.className = "structured-field";
    appendTextElement(row, "h4", label);
    if (Array.isArray(values)) {
      const tags = document.createElement("div");
      tags.className = "clinical-tags";
      values.forEach(value => appendTextElement(tags, "span", chipSource(value), "clinical-tag"));
      row.appendChild(tags);
    } else appendTextElement(row, "p", values);
    parent.appendChild(row);
  }

  function addEvidenceDisclosure(parent, disease, domain, label) {
    const urls = disease.clinicalProfile?.evidenceMap?.[domain];
    if (!urls?.length) return;
    const disclosure = document.createElement("details");
    disclosure.className = "evidence-disclosure";
    appendTextElement(disclosure, "summary", `Evidence for ${label || humanize(domain)} (${urls.length})`);
    appendTextElement(disclosure, "p", "Mapped sources support this section at section level; source attachment is not physician endorsement.", "evidence-note");
    const list = document.createElement("ul");
    urls.forEach(url => {
      const reference = disease.references.find(item => item.url === url);
      const item = document.createElement("li");
      const link = appendTextElement(item, "a", `Source supporting ${label || humanize(domain)}: ${reference.title} (opens in a new tab)`);
      link.href = reference.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      list.appendChild(item);
    });
    disclosure.appendChild(list);
    parent.appendChild(disclosure);
  }

  function addClinicalPresentationSection(parent, disease) {
    const profile = disease.clinicalProfile;
    if (!profile?.presentation?.morphology) return addDetailSection(parent, "Clinical features", disease.clinical, "detail-clinical");
    const section = document.createElement("section");
    section.className = "detail-section structured-section";
    section.id = "detail-clinical";
    appendTextElement(section, "h3", "Clinical presentation");
    appendTextElement(section, "p", disease.clinical, "structured-summary");
    const morphology = profile.presentation.morphology;
    const morphologyTerms = [
      ...(morphology.primaryLesions || []), ...(morphology.otherPrimaryLesions || []),
      ...(morphology.secondaryChanges || []), ...(morphology.colors || []),
      ...(morphology.surface || []), ...(morphology.border || []), ...(morphology.configuration || [])
    ];
    addStructuredField(section, "Morphology", morphologyTerms);
    if (morphology.typicalSize) addStructuredField(section, "Typical size", morphology.typicalSize);
    if (morphology.text) appendTextElement(section, "p", morphology.text, "structured-note");
    const localization = profile.presentation.localization;
    if (localization) {
      addStructuredField(section, "Typical localization", [...(localization.sites || []), ...(localization.distribution || [])]);
      if (localization.text) appendTextElement(section, "p", localization.text, "structured-note");
    }
    if (profile.presentation.symptoms) {
      addStructuredField(section, "Symptoms", profile.presentation.symptoms.values);
      if (profile.presentation.symptoms.text) appendTextElement(section, "p", profile.presentation.symptoms.text, "structured-note");
    }
    if (profile.presentation.course) addStructuredField(section, "Course", profile.presentation.course.values);
    if (profile.etiology) addStructuredField(section, "Etiology / pathogenesis", profile.etiology.text || profile.etiology.mechanisms);
    if (profile.epidemiology) {
      addStructuredField(section, "Typical age groups", profile.epidemiology.ageGroups);
      if (profile.epidemiology.sexDistribution) addStructuredField(section, "Sex distribution", profile.epidemiology.sexDistribution);
      addStructuredField(section, "Risk groups", profile.epidemiology.riskGroups);
      if (profile.epidemiology.prevalence) addStructuredField(section, "Prevalence / rarity", profile.epidemiology.prevalence);
      addStructuredField(section, "Seasonal / environmental associations", profile.epidemiology.associations);
    }
    addEvidenceDisclosure(section, disease, "presentation", "clinical presentation");
    parent.appendChild(section);
    return section;
  }

  function addDiagnosisSection(parent, disease) {
    const profile = disease.clinicalProfile;
    if (!profile) return addDetailSection(parent, "Dermoscopy", disease.dermoscopy, "detail-dermoscopy");
    const section = document.createElement("section");
    section.className = "detail-section structured-section";
    section.id = "detail-dermoscopy";
    appendTextElement(section, "h3", "Diagnosis and dermoscopy");
    if (Array.isArray(profile.diagnostics)) {
      appendTextElement(section, "h4", "Diagnostic approach");
      const list = document.createElement("ul");
      list.className = "structured-list diagnostic-list";
      profile.diagnostics.forEach(item => {
        const row = document.createElement("li");
        appendTextElement(row, "strong", `${humanize(item.method)} · ${humanize(item.role)}`);
        appendTextElement(row, "span", item.indication);
        if (item.findings) appendTextElement(row, "span", item.findings, "structured-note");
        list.appendChild(row);
      });
      section.appendChild(list);
    }
    appendTextElement(section, "h4", "Dermoscopy");
    appendTextElement(section, "p", disease.dermoscopy);
    if (profile.dermoscopy) {
      const dermoscopyTerms = [
        ...(profile.dermoscopy.patterns || []), ...(profile.dermoscopy.vascularStructures || []),
        ...(profile.dermoscopy.pigmentStructures || []), ...(profile.dermoscopy.scaleKeratinClues || []),
        ...(profile.dermoscopy.highRiskClues || [])
      ];
      addStructuredField(section, "Structured findings", dermoscopyTerms);
      if (profile.dermoscopy.text) appendTextElement(section, "p", profile.dermoscopy.text, "structured-note");
    }
    if (profile.histopathology) {
      appendTextElement(section, "h4", "High-yield histopathology");
      appendTextElement(section, "p", profile.histopathology);
    }
    addEvidenceDisclosure(section, disease, "diagnostics", "diagnostic workflow");
    addEvidenceDisclosure(section, disease, "dermoscopy", "dermoscopy");
    parent.appendChild(section);
    return section;
  }

  function addDifferentialSection(parent, disease) {
    const profile = disease.clinicalProfile;
    if (!profile?.differentials) return addDetailSection(parent, "Differential diagnosis", disease.differential, "detail-differential");
    const section = document.createElement("section");
    section.className = "detail-section structured-section";
    section.id = "detail-differential";
    appendTextElement(section, "h3", "Differential diagnosis");
    const list = document.createElement("ul");
    list.className = "structured-list differential-list";
    profile.differentials.forEach(item => {
      const row = document.createElement("li");
      appendTextElement(row, "strong", item.diagnosis);
      if (item.distinguishingClue) appendTextElement(row, "span", item.distinguishingClue);
      list.appendChild(row);
    });
    section.appendChild(list);
    addEvidenceDisclosure(section, disease, "differentials", "differential diagnosis");
    parent.appendChild(section);
    return section;
  }

  function addTreatmentSection(parent, disease) {
    const profile = disease.clinicalProfile;
    if (!profile?.treatment) return addDetailSection(parent, "Treatment overview", disease.treatment, "detail-treatment", "detail-section--treatment");
    const section = document.createElement("section");
    section.className = "detail-section detail-section--treatment structured-section";
    section.id = "detail-treatment";
    appendTextElement(section, "h3", "Treatment overview");
    appendTextElement(section, "p", disease.treatment, "structured-summary");
    profile.treatment.steps.forEach(step => {
      const tier = document.createElement("div");
      tier.className = "treatment-tier";
      appendTextElement(tier, "h4", humanize(step.level));
      const list = document.createElement("ul");
      list.className = "structured-list";
      step.interventions.forEach(item => {
        const row = document.createElement("li");
        appendTextElement(row, "strong", item.intervention);
        if (item.details) appendTextElement(row, "span", item.details);
        (item.medications || []).forEach(medication => {
          const details = [medication.formulation, medication.dose, medication.frequency, medication.duration].filter(Boolean).join(" · ");
          appendTextElement(row, "span", `${medication.name}${details ? ` — ${details}` : ""}`, "medication-detail");
          const safeguards = [medication.contraindications, medication.precautions, medication.monitoring, medication.pregnancy].filter(Boolean);
          if (safeguards.length) appendTextElement(row, "span", safeguards.join(" · "), "structured-note");
        });
        list.appendChild(row);
      });
      tier.appendChild(list);
      section.appendChild(tier);
    });
    if (profile.treatment.nonPharmacological) {
      appendTextElement(section, "h4", "Non-pharmacological care");
      addStructuredList(section, profile.treatment.nonPharmacological);
    }
    addEvidenceDisclosure(section, disease, "treatment", "treatment hierarchy");
    parent.appendChild(section);
    return section;
  }

  function addFollowUpSection(parent, disease) {
    const profile = disease.clinicalProfile;
    if (!profile?.followUp) return addDetailSection(parent, "Follow-up", disease.followup, "detail-follow-up", "detail-section--follow-up");
    const section = document.createElement("section");
    section.className = "detail-section detail-section--follow-up structured-section";
    section.id = "detail-follow-up";
    appendTextElement(section, "h3", "Follow-up and escalation");
    appendTextElement(section, "span", humanize(profile.followUp.strategy), "strategy-label");
    appendTextElement(section, "p", profile.followUp.text);
    if (profile.redFlags) {
      appendTextElement(section, "h4", "Red flags");
      addStructuredList(section, profile.redFlags, "structured-list red-flag-list");
    }
    if (profile.referral) {
      appendTextElement(section, "h4", "Referral / escalation");
      addStructuredList(section, profile.referral.map(item => `${humanize(item.type)} — ${item.indication}`));
    }
    if (profile.patientCounseling) {
      appendTextElement(section, "h4", "Patient counseling");
      addStructuredList(section, profile.patientCounseling);
    }
    addEvidenceDisclosure(section, disease, "followUp", "follow-up");
    addEvidenceDisclosure(section, disease, "redFlags", "red flags");
    parent.appendChild(section);
    return section;
  }

  function addOncologySection(parent, disease) {
    const oncology = disease.clinicalProfile?.oncology;
    if (!oncology) return false;
    const section = document.createElement("section");
    section.className = "detail-section structured-section oncology-section";
    section.id = "detail-oncology";
    appendTextElement(section, "h3", "Oncology context");
    Object.entries(oncology).forEach(([key, value]) => addStructuredField(section, humanize(key), value));
    addEvidenceDisclosure(section, disease, "oncology", "oncology context");
    parent.appendChild(section);
    return true;
  }

  function addCodingSection(parent, disease) {
    const section = document.createElement("section");
    section.className = "detail-section coding-section";
    section.id = "detail-coding";
    appendTextElement(section, "h3", "Classification and coding");

    if (disease.coding.diagnoses.length) {
      appendTextElement(section, "h4", "Diagnosis classification");
      const diagnosisList = document.createElement("ul");
      disease.coding.diagnoses.forEach(entry => {
        const item = document.createElement("li");
        appendTextElement(item, "strong", `${entry.system} ${entry.version}: ${entry.code} — ${entry.label}`);
        if (entry.note) appendTextElement(item, "p", entry.note, "coding-note");
        diagnosisList.appendChild(item);
      });
      section.appendChild(diagnosisList);
    }

    if (disease.coding.icdo) {
      const oncology = disease.coding.icdo;
      appendTextElement(section, "h4", `${oncology.system} ${oncology.version} (oncology registry coding)`);
      const oncologyList = document.createElement("ul");
      const topographyItem = document.createElement("li");
      const topographyCode = oncology.topography.code ? ` ${oncology.topography.code}` : "";
      appendTextElement(topographyItem, "strong", `Topography${topographyCode} — ${oncology.topography.label}`);
      if (oncology.topography.note) appendTextElement(topographyItem, "p", oncology.topography.note, "coding-note");
      oncologyList.appendChild(topographyItem);
      oncology.morphologies.forEach(entry => {
        const item = document.createElement("li");
        appendTextElement(item, "strong", `Morphology ${entry.code} — ${entry.label}`);
        if (entry.note) appendTextElement(item, "p", entry.note, "coding-note");
        oncologyList.appendChild(item);
      });
      section.appendChild(oncologyList);
    } else {
      appendTextElement(section, "h4", "ICD-O 3.2 (oncology registry coding)");
      const applicabilityText = disease.coding.icdoApplicability === "not applicable"
        ? "No ICD-O morphology code is assigned for this record."
        : "Not established for this record — no ICD-O mapping is asserted.";
      appendTextElement(section, "p", applicabilityText, "coding-note");
    }

    if (disease.coding.verificationNote) {
      appendTextElement(section, "p", `Verification note: ${disease.coding.verificationNote}`, "coding-warning");
    }
    parent.appendChild(section);
  }

  function mediaReviewText(item) {
    const publicReview = reviewUi?.asset("visual", item.id);
    if (publicReview) return `Media review: ${reviewUi.statusLabel(publicReview.status)}`;
    const review = item.clinicalReview;
    const reviewed = item.reviewStatus === "clinician reviewed" && review &&
      review.reviewerRole === "physician" && review.reviewerSpecialty && review.reviewedAt;
    return reviewed
      ? `Media review: Reviewed by a physician in ${review.reviewerSpecialty} on ${review.reviewedAt}`
      : "Media review: Clinical review pending";
  }

  function addMediaSection(parent, disease) {
    const items = (mediaData.items || []).filter(item => item.diseaseId === disease.id);
    if (!items.length) return false;
    const section = document.createElement("section");
    section.className = "detail-section media-section";
    section.id = "detail-media";
    appendTextElement(section, "h3", "Educational media");
    appendTextElement(section, "p", "Media supports visual learning and does not replace clinical examination or histopathologic assessment.", "media-intro");
    const gallery = document.createElement("div");
    gallery.className = "media-gallery";
    items.forEach(item => {
      const figure = document.createElement("figure");
      figure.className = "media-item";
      const image = document.createElement("img");
      if (/-schematic\.svg$/.test(item.src)) image.setAttribute("data-schematic-src", item.src);
      const lang = document.documentElement?.lang;
      image.src = /-schematic\.svg$/.test(item.src) && (lang === "tr" || lang === "de") ? item.src.replace(/\.svg$/, `.${lang}.svg`) : item.src;
      image.alt = item.alt;
      image.loading = "lazy";
      image.decoding = "async";
      image.width = item.dimensions.width;
      image.height = item.dimensions.height;
      const fallback = appendTextElement(figure, "p", "Educational image unavailable. Source details remain below.", "media-unavailable");
      fallback.hidden = true;
      image.addEventListener("error", () => {
        image.hidden = true;
        fallback.hidden = false;
      });
      figure.appendChild(image);
      const caption = document.createElement("figcaption");
      caption.className = "media-caption";
      appendTextElement(caption, "strong", item.title || item.caption);
      if (item.title) appendTextElement(caption, "span", item.caption);
      appendTextElement(caption, "span", item.educationalDescription);
      const metadata = document.createElement("div");
      metadata.className = "media-metadata";
      appendTextElement(metadata, "div", `${item.type} · Diagnosis: ${item.diagnosis}`);
      if (item.anatomicalSite) appendTextElement(metadata, "div", `Anatomical site: ${item.anatomicalSite}`);
      appendTextElement(metadata, "div", `License: ${item.license} · Attribution: ${item.attribution}`);
      appendTextElement(metadata, "div", `Patient-identifiable content: No · Consent basis: ${item.consentBasis}`);
      const licence = /^CC ?(BY(?:-SA)?|0) (\d\.\d)$/.exec(item.license || "");
      if (licence) {
        const licenceLink = appendTextElement(metadata, "a", `${item.license} (opens in a new tab)`);
        licenceLink.href = licence[1] === "0" ? "https://creativecommons.org/publicdomain/zero/1.0/" : `https://creativecommons.org/licenses/${licence[1].toLowerCase()}/${licence[2]}/`;
        licenceLink.target = "_blank";
        licenceLink.rel = "noopener noreferrer";
        metadata.appendChild(document.createElement("br"));
      }
      const sourceLink = appendTextElement(metadata, "a", `${item.source} (opens in a new tab)`);
      sourceLink.href = item.sourceUrl;
      sourceLink.target = "_blank";
      sourceLink.rel = "noopener noreferrer";
      appendTextElement(metadata, "div", `Source metadata checked: ${item.metadataCheckedAt}`);
      appendTextElement(metadata, "div", mediaReviewText(item));
      caption.appendChild(metadata);
      figure.appendChild(caption);
      gallery.appendChild(figure);
    });
    section.appendChild(gallery);
    parent.appendChild(section);
    return true;
  }

  function addReferencesSection(parent, disease) {
    const section = document.createElement("section");
    section.className = "detail-section references-section";
    section.id = "detail-sources";
    appendTextElement(section, "h3", "Sources");
    const disclosure = document.createElement("details");
    disclosure.className = "source-disclosure";
    appendTextElement(disclosure, "summary", `View ${disease.references.length} traceable source${disease.references.length === 1 ? "" : "s"}`);
    const list = document.createElement("ol");
    list.className = "source-list";
    disease.references.forEach(reference => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = reference.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `${reference.title} (opens in a new tab)`;
      item.appendChild(link);
      const metadata = document.createElement("div");
      metadata.className = "reference-metadata";
      const bibliographicParts = [
        `Organization or journal: ${reference.organization}`,
        `Source type: ${reference.type}`,
        reference.year ? `Publication year: ${reference.year}` : null,
        reference.version ? `Version: ${reference.version}` : null
      ].filter(Boolean);
      appendTextElement(metadata, "div", bibliographicParts.join(" · "));
      if (reference.doi) {
        const doiLink = document.createElement("a");
        doiLink.href = `https://doi.org/${reference.doi}`;
        doiLink.target = "_blank";
        doiLink.rel = "noopener noreferrer";
        doiLink.textContent = `DOI: ${reference.doi} (opens in a new tab)`;
        metadata.appendChild(doiLink);
      }
      appendTextElement(metadata, "div", `Source metadata checked: ${reference.metadataCheckedAt}`);
      item.appendChild(metadata);
      list.appendChild(item);
    });
    disclosure.appendChild(list);
    section.appendChild(disclosure);
    parent.appendChild(section);
  }

  const guidedDiseaseIds = new Set(["cutaneous-melanoma", "cutaneous-squamous-cell-carcinoma", "squamous-cell-carcinoma-in-situ"]);
  const learningPathDiseaseIds = new Set(["actinic-keratosis", "basal-cell-carcinoma", ...guidedDiseaseIds]);

  function learningReview(assetType, id) {
    const item = reviewUi?.asset(assetType, id);
    const status = item?.status || "review required";
    return {
      label: reviewUi ? reviewUi.statusLabel(status) : "Clinical review pending",
      reviewed: status === "clinician reviewed"
    };
  }

  function openCaseId(id) {
    if (window.DOCUTIS_CASE_APP) window.DOCUTIS_CASE_APP.openCase?.(id);
    else window.DOCUTIS_LOAD_CASES?.(["cases"]).then(() => {
      if (window.location?.hash === "#caseModule") window.DOCUTIS_CASE_APP?.openCase?.(id);
    }, () => {});
  }

  function learningStep(parent, step) {
    const item = document.createElement("li");
    item.className = "learning-path-step";
    if (step.unavailable) {
      appendTextElement(item, "p", `${step.label}. ${step.unavailable}`, "learning-path-missing");
      parent.appendChild(item);
      return;
    }
    const link = appendTextElement(item, "a", step.label, "learning-path-link");
    link.href = step.href;
    link.setAttribute("data-learning-kind", step.kind);
    if (step.assetId) link.setAttribute("data-asset-id", step.assetId);
    if (step.kind === "quiz" || step.kind === "follow-up" || step.kind === "case") {
      link.addEventListener("click", event => {
        if (event && typeof event.preventDefault === "function") event.preventDefault();
        if (step.kind === "quiz") window.DOCUTIS_QUIZ_APP?.openQuestion?.(step.assetId);
        if (step.kind === "follow-up") {
          const openFollowUp = () => window.DOCUTIS_NACHSORGE_APP?.openProtocol?.(step.assetId);
          if (window.DOCUTIS_NACHSORGE_APP) openFollowUp();
          else window.DOCUTIS_LOAD_NACHSORGE?.().then(openFollowUp).catch(() => {});
        }
        if (step.kind === "case") openCaseId(step.assetId);
        const target = document.getElementById(step.targetId);
        if (target) {
          if (target.tabIndex < 0) target.tabIndex = -1;
          focusWithoutScrolling(target);
          scrollElementIntoView(target);
        }
      });
    }
    const status = learningReview(step.assetType, step.assetId);
    const badge = appendTextElement(item, "span", status.label, `learning-path-status${status.reviewed ? " is-reviewed" : " is-pending"}`);
    badge.setAttribute("aria-label", `${step.label} review status: ${status.label}`);
    parent.appendChild(item);
  }

  const recordComparisons = {
    "atypical-fibroxanthoma": "pleomorphic-dermal-sarcoma",
    "pleomorphic-dermal-sarcoma": "atypical-fibroxanthoma",
    "seborrheic-keratosis": "cutaneous-melanoma",
    "dermatofibroma": "dermatofibrosarcoma-protuberans",
    "solar-lentigo": "lentigo-maligna"
  };

  function addFocusedLearningPath(parent, disease, comparisonId) {
    const comparison = data.diseases.find(item => item.id === comparisonId);
    const section = document.createElement("section");
    section.className = "learning-path";
    section.id = "detail-learning-path";
    appendTextElement(section, "h3", "Learning path");
    const related = appendTextElement(section, "p");
    appendTextElement(related, "span", "Compare with ");
    const link = appendTextElement(related, "a", comparison.name);
    link.href = "?condition=" + encodeURIComponent(comparison.id);
    const cases = ((window.DOCUTIS_CASE_INDEX || window.DOCUTIS_CASES)?.cases || []).filter(item => item.diseaseId === disease.id);
    if (cases.length) {
      const list = document.createElement("ol");
      list.className = "learning-path-list";
      cases.forEach(item => learningStep(list, {
        kind: "case", label: item.title, href: "#caseModule", targetId: "caseModule", assetType: "case", assetId: item.id
      }));
      section.appendChild(list);
    }
    parent.appendChild(section);
    return true;
  }

  const GUIDE_LINKS = [
    ["scalpHairModule", new Set(["alopecia-areata", "androgenetic-alopecia", "tinea-capitis", "pediculosis-capitis", "telogen-effluvium"])],
    ["nailChangesModule", new Set(["onychomycosis", "nail-psoriasis", "chronic-paronychia", "nail-lichen-planus"])]
  ];
  const saveRefCtx = id => { try { window.sessionStorage?.setItem("docutis-ref-context-v1", JSON.stringify({ conditionId: id || null, query: searchInput?.value || "", category: activeCategory || "all", scrollY: window.scrollY || 0 })); } catch (_) {} };
  const guideLabel = id => {
    const g = (window.DOCUTIS_GUIDES_REGISTRY || []).find(x => x.id === id);
    const i = activeLang() === "tr" ? 1 : activeLang() === "de" ? 2 : 0;
    return (g ? g.title[i] : id) + " →";
  };

  function addCrossLinks(parent, disease) {
    const links = disease.crossLinks || {};
    const entries = [
      ...(links.cases || []).map(id => ({ label: "Practice case", href: "#caseModule", kind: "case", id })),
      ...(links.patterns || []).map(id => ({ label: "Dermoscopy pattern", href: "#guidedPatternModule", kind: "pattern", id })),
      ...(links.contrast || []).map(id => ({ label: "Compare mimics", href: "#contrastLabModule", kind: "contrast", id })),
      ...(links.praxis || []).map(id => ({ label: "Practice chapter", href: `praxis.html?chapter=${encodeURIComponent(id)}`, kind: "praxis", id })),
      ...(links.handouts || []).map(id => ({ label: "Patient information", href: `praxis.html?handout=${encodeURIComponent(id)}`, kind: "handout", id }))
    ];
    GUIDE_LINKS.forEach(([gid, ids]) => { if (ids.has(disease.id)) entries.push({ label: guideLabel(gid), href: `#${gid}`, kind: "guide" }); });
    if (/topical\s+(?:cortico)?steroid/i.test(JSON.stringify(disease.treatment || "") + JSON.stringify(disease.clinicalProfile?.treatment || ""))) {
      entries.push({ label: guideLabel("topicalGuideModule"), href: "#topicalGuideModule", kind: "guide" });
    }
    if (!entries.length) return;
    const section = document.createElement("section");
    section.className = "detail-section";
    section.id = "detail-cross-links";
    appendTextElement(section, "h3", "Related on Docutis");
    const list = document.createElement("ul");
    list.className = "learning-path-list";
    for (const item of entries) {
      const li = document.createElement("li");
      li.className = "learning-path-step";
      const a = appendTextElement(li, "a", item.kind === "guide" ? item.label : `${item.label}: ${item.id}`, "learning-path-link");
      a.href = item.href;
      if (item.kind === "guide") a.setAttribute("data-no-translate", "");
      if (item.kind === "case" || item.kind === "guide") {
        a.addEventListener("click", event => {
          saveRefCtx(disease.id);
          if (item.kind === "case") {
            event?.preventDefault?.();
            window.location.hash = "#caseModule";
            openCaseId(item.id);
          }
        });
      }
      list.appendChild(li);
    }
    section.appendChild(list);
    parent.appendChild(section);
  }

  function addLearningPath(parent, disease) {
    const comparisonId = Object.hasOwn(recordComparisons, disease.id) && recordComparisons[disease.id];
    if (comparisonId) return addFocusedLearningPath(parent, disease, comparisonId);
    if (!learningPathDiseaseIds.has(disease.id)) return false;
    const section = document.createElement("section");
    section.className = "learning-path";
    section.id = "detail-learning-path";
    const guided = guidedDiseaseIds.has(disease.id);
    appendTextElement(section, "h3", "Learning path");
    appendTextElement(section, "p", "These links open material already published for this record. Each item keeps its own review status. A reviewed record does not review the schematic, quiz, follow-up protocol or case. Cases keep the diagnosis hidden until you reveal it. This path is not a diagnostic or treatment sequence.", "learning-path-intro");
    if (guided) {
      const info = window.DOCUTIS_CASE_APP?.pathwayFor?.(disease.id);
      const countLabel = info && info.count ? ` (${info.count})` : "";
      const launch = appendTextElement(section, "a", `Start guided cases${countLabel}`, "learning-path-launch hero-action hero-action-primary");
      launch.href = "#caseModule";
      launch.addEventListener("click", event => {
        if (event && typeof event.preventDefault === "function") event.preventDefault();
        if (!window.DOCUTIS_CASE_APP && window.DOCUTIS_LOAD_CASES) {
          window.DOCUTIS_LOAD_CASES(["cases"]).then(() => {
            if (window.location?.hash === "#caseModule") window.DOCUTIS_CASE_APP?.openPathway?.(disease.id);
          }, () => {});
          return;
        }
        const opened = window.DOCUTIS_CASE_APP?.openPathway?.(disease.id);
        if (opened === false) return;
        const target = document.getElementById("caseModule");
        if (!target) return;
        if (target.tabIndex < 0) target.tabIndex = -1;
        focusWithoutScrolling(target);
        scrollElementIntoView(target);
      });
      appendTextElement(section, "p", "The guided series is the case path for this record. The full case library stays under Clinical Cases. Notes stay in this tab. Every guided case remains clinician review required.", "learning-path-note");
    }
    const list = document.createElement("ol");
    list.className = "learning-path-list";

    learningStep(list, {
      kind: "record",
      label: "Condition record",
      href: "#detail-overview",
      assetType: "disease",
      assetId: disease.id
    });

    const mediaItems = (mediaData.items || []).filter(item => item.diseaseId === disease.id);
    if (mediaItems.length) {
      mediaItems.forEach(item => learningStep(list, {
        kind: "schematic",
        label: item.title || "Schematic",
        href: "#detail-media",
        assetType: "visual",
        assetId: item.id
      }));
    } else {
      learningStep(list, { label: "Schematic", unavailable: "No original schematic is published for this record." });
    }

    const questions = (window.DOCUTIS_QUIZ?.questions || []).filter(item => item.diseaseId === disease.id);
    if (questions.length) {
      questions.forEach(question => learningStep(list, {
        kind: "quiz",
        label: question.prompt,
        href: "#quizModule",
        targetId: "quizModule",
        assetType: "quiz",
        assetId: question.id
      }));
    } else {
      learningStep(list, { label: "Quiz", unavailable: "No quiz item is published for this record." });
    }

    const protocols = (window.DOCUTIS_FOLLOW_UP_DATA?.protocols || []).filter(item => item.diseaseId === disease.id);
    if (protocols.length) {
      protocols.forEach(protocol => learningStep(list, {
        kind: "follow-up",
        label: `${protocol.jurisdictionLabel} follow-up`,
        href: "#nachsorgeModule",
        targetId: "nachsorgeModule",
        assetType: "follow_up",
        assetId: protocol.id
      }));
    } else {
      learningStep(list, { label: "Follow-up protocol", unavailable: "No German follow-up protocol is published for this record." });
    }

    const cases = guided ? [] : ((window.DOCUTIS_CASE_INDEX || window.DOCUTIS_CASES)?.cases || []).filter(item => item.diseaseId === disease.id);
    if (cases.length) {
      cases.forEach(caseItem => learningStep(list, {
        kind: "case",
        label: caseItem.title || "Pilot case",
        href: "#caseModule",
        targetId: "caseModule",
        assetType: "case",
        assetId: caseItem.id
      }));
    } else if (!guided) {
      learningStep(list, { label: "Case", unavailable: "No pilot case is published for this record." });
    }

    section.appendChild(list);
    parent.appendChild(section);
    return true;
  }

  function addDetailNavigation(hasMedia, hasOncology, hasLearningPath, hasPraxis, hasPraxisHandout) {
    const navigation = document.createElement("nav");
    navigation.className = "detail-jump-nav";
    navigation.setAttribute("aria-label", "Condition detail sections");
    const links = [
      ["detail-overview", "Overview"],
      ["detail-clinical", "Clinical features"],
      ["detail-dermoscopy", "Dermoscopy"],
      ["detail-differential", "Differential"],
      ["detail-treatment", "Treatment"],
      ["detail-follow-up", "Follow-up"],
      ["detail-coding", "Coding"]
    ];
    if (hasPraxisHandout) links.unshift(["detail-patient-info", "Patient information"]);
    if (hasPraxis) links.unshift(["detail-praxis", "Practice"]);
    if (hasLearningPath) links.unshift(["detail-learning-path", "Learning path"]);
    if (hasMedia) links.push(["detail-media", "Media"]);
    if (hasOncology) links.push(["detail-oncology", "Oncology"]);
    links.push(["detail-sources", "Sources"]);
    links.forEach(([id, label]) => {
      const link = appendTextElement(navigation, "a", label);
      link.href = `#${id}`;
      link.addEventListener("click", event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !window.history?.replaceState) return;
        const section = document.getElementById(id);
        if (!section) return;
        event.preventDefault();
        window.history.replaceState(window.history.state, "", link.href);
        focusDetailSection(section);
      });
    });
    detailsElement.appendChild(navigation);
  }

  function focusDetailSection(section) {
    section.tabIndex = -1;
    focusWithoutScrolling(section);
    scrollElementIntoView(section);
  }

  function showDisease(id, options = {}) {
    const disease = data.diseases.find(item => item.id === id);
    if (!disease) return false;
    if (options.updateUrl && id !== displayedCondition) {
      const mode = displayedCondition ? "replace" : "push";
      updateConditionUrl(id, mode, mode === "replace" ? window.history?.state : {});
    }
    detailsElement.replaceChildren();
    const header = document.createElement("div");
    header.className = "detail-header";
    const headingGroup = document.createElement("div");
    const detailsHeading = appendTextElement(headingGroup, "h2", disease.name);
    detailsHeading.id = "diseaseDetailsTitle";
    appendTextElement(headingGroup, "p", `Alternative name: ${disease.alternative}`, "detail-alternative");
    const meta = document.createElement("div");
    meta.className = "detail-meta";
    appendTextElement(meta, "span", categoryTitle(disease.category), "detail-meta-item detail-category");
    appendTextElement(meta, "span", subcategoryTitle(disease.subcategory), "detail-meta-item detail-content-type");
    const publicReview = reviewUi?.asset("disease", disease.id);
    const review = disease.clinicalReview;
    const reviewed = publicReview ? publicReview.status === "clinician reviewed" : disease.reviewStatus === "clinician reviewed" && review &&
      review.reviewerRole === "physician" && typeof review.reviewerSpecialty === "string" &&
      review.reviewerSpecialty.trim() && /^\d{4}-\d{2}-\d{2}$/.test(review.reviewedAt) &&
      /^sha256-v1:[0-9a-f]{64}$/.test(review.reviewedContentHash);
    const statusText = publicReview
      ? reviewUi.statusLabel(publicReview.status)
      : reviewed ? `Reviewed by a physician in ${review.reviewerSpecialty}` : "Clinical review pending";
    const statusBadge = appendTextElement(meta, "span", statusText, "detail-meta-item review-status");
    statusBadge.setAttribute("aria-label", `Clinical review status: ${statusText}`);
    if (reviewed && review) appendTextElement(meta, "span", `Reviewed: ${review.reviewedAt}`, "detail-meta-item review-date");
    headingGroup.appendChild(meta);
    header.appendChild(headingGroup);
    const headerActions = document.createElement("div");
    headerActions.style.display = "flex";
    headerActions.style.flexWrap = "wrap";
    headerActions.style.gap = "8px";
    headerActions.style.alignItems = "center";
    const atlasLink = document.createElement("a");
    atlasLink.className = "close-button";
    atlasLink.href = `?condition=${encodeURIComponent(disease.id)}#atlasModule`;
    atlasLink.setAttribute("data-no-translate", "");
    atlasLink.setAttribute("data-en", "Open in Atlas");
    atlasLink.setAttribute("data-tr", "Atlas’ta aç");
    atlasLink.setAttribute("data-de", "Im Atlas öffnen");
    const activeLang = document.documentElement?.lang;
    atlasLink.textContent = activeLang === "tr" ? "Atlas’ta aç" : activeLang === "de" ? "Im Atlas öffnen" : "Open in Atlas";
    headerActions.appendChild(atlasLink);
    // The diagnoses in diagnosis-pages/index.js.
    if (["cutaneous-melanoma", "basal-cell-carcinoma", "common-acquired-melanocytic-nevus", "acral-melanoma", "seborrheic-keratosis", "cutaneous-squamous-cell-carcinoma", "dermatofibroma", "actinic-keratosis", "squamous-cell-carcinoma-in-situ", "lentigo-maligna"].includes(disease.id)) {
      const pageLink = document.createElement("a");
      const words = { en: "Image page", tr: "Görselli sayfa", de: "Bildseite" };
      pageLink.className = "close-button";
      pageLink.href = `diagnosis.html?d=${disease.id}`;
      pageLink.setAttribute("data-no-translate", "");
      Object.keys(words).forEach(key => pageLink.setAttribute(`data-${key}`, words[key]));
      pageLink.textContent = words[activeLang] || words.en;
      headerActions.appendChild(pageLink);
    }
    const closeButton = appendTextElement(headerActions, "button", "Close details", "close-button");
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", `Close details for ${disease.name}`);
    closeButton.addEventListener("click", closeDiseaseDetails);
    header.appendChild(headerActions);
    detailsElement.appendChild(header);
    appendTextElement(detailsElement, "p", reviewed
      ? "Physician review applies to this content version. It does not guarantee correctness or replace professional medical judgment."
      : "This article has not yet completed human physician review.", "review-explanation");
    if (reviewUi && publicReview) reviewUi.appendReviewPanel(detailsElement, "disease", disease.id, "Article review status");
    if (reviewUi && reviewUi.appendFeedbackActions) {
      reviewUi.appendFeedbackActions(detailsElement, { id: disease.id, title: disease.name, assetType: "disease" });
    }

    if (disease.clinicalProfile) {
      const workflow = document.createElement("div");
      workflow.className = "review-workflow";
      workflow.setAttribute("aria-label", "Clinical content workflow status");
      ["Structured content available", `${disease.references.length} sources attached`, "Automated schema validation included"]
        .forEach(value => appendTextElement(workflow, "span", value));
      detailsElement.appendChild(workflow);
    }

    const hasLearningPath = addLearningPath(detailsElement, disease);
    addCrossLinks(detailsElement, disease);
    const hasMedia = (mediaData.items || []).some(item => item.diseaseId === disease.id);
    const hasOncology = Boolean(disease.clinicalProfile?.oncology);
    addDetailNavigation(hasMedia, hasOncology, hasLearningPath, praxis?.has(disease.id), praxis?.hasHandout(disease.id));
    const content = document.createElement("div");
    content.className = "detail-content";
    addDetailSection(content, "Overview", disease.description, "detail-overview", "detail-section--wide");
    addClinicalPresentationSection(content, disease);
    addDiagnosisSection(content, disease);
    addDifferentialSection(content, disease);
    praxis?.mount(content, disease.id);
    addTreatmentSection(content, disease);
    addFollowUpSection(content, disease);
    addCodingSection(content, disease);
    addMediaSection(content, disease);
    addOncologySection(content, disease);
    addReferencesSection(content, disease);
    detailsElement.appendChild(content);
    displayedCondition = id;
    if (!window.DOCUTIS_CASE_APP && window.DOCUTIS_LOAD_CASES) {
      window.DOCUTIS_LOAD_CASES(["cases"]).catch(() => {});
    }
    detailsElement.hidden = false;
    const hash = window.location ? new URL(window.location.href).hash : "";
    const linkedSection = hash.startsWith("#detail-") && document.getElementById(hash.slice(1));
    focusDetailSection(linkedSection || detailsElement);
    return true;
  }

  function syncConditionFromUrl(options = {}) {
    if (!window.location) return;
    const id = new URL(window.location.href).searchParams.get("condition");
    if (!id) { hideDetails({ restoreFocus: !options.initial }); return; }
    if (id === displayedCondition) return;
    const opened = showDisease(id);
    if (opened && options.initial) updateConditionUrl(id, "replace", { directEntry: true });
    if (!opened) hideDetails();
  }

  function setActiveCategory(categoryId) {
    activeCategory = categoryId;
    filtersElement.querySelectorAll("button").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.category === categoryId));
    });
    renderCards();
  }

  function renderFilters() {
    filtersElement.replaceChildren();
    [{ id: "all", title: "All conditions" }, ...data.categories].forEach(category => {
      const button = document.createElement("button");
      button.className = "filter-button";
      button.type = "button";
      button.dataset.category = category.id;
      button.setAttribute("aria-pressed", String(category.id === activeCategory));
      const count = category.id === "all"
        ? data.diseases.length
        : data.diseases.filter(disease => disease.category === category.id).length;
      appendTextElement(button, "span", category.title, "filter-label");
      if (typeof document.createTextNode === "function") button.appendChild(document.createTextNode(" "));
      appendTextElement(button, "span", String(count), "filter-count");
      button.setAttribute("aria-label", `${category.title} ${count} condition${count === 1 ? "" : "s"}`);
      button.addEventListener("click", () => setActiveCategory(category.id));
      filtersElement.appendChild(button);
    });
  }

  function renderLibraryStats() {
    if (!libraryStatsElement) return;
    libraryStatsElement.replaceChildren();
    const followUpCount = window.DOCUTIS_FOLLOW_UP_DATA?.protocols?.length || 0;
    const stats = [
      [`${data.diseases.length}`, "condition records"],
      [`${data.categories.length}`, "clinical categories"],
      [`${followUpCount}`, "oncology follow-up protocols"]
    ];
    stats.forEach(([value, label]) => {
      const item = document.createElement("span");
      item.className = "stat-item";
      appendTextElement(item, "strong", value);
      appendTextElement(item, "span", ` ${label}`);
      libraryStatsElement.appendChild(item);
    });
  }

  function renderReviewDashboard() {
    if (!reviewDashboardCounts) return;
    reviewDashboardCounts.replaceChildren();
    const followUps = window.DOCUTIS_FOLLOW_UP_DATA?.protocols || [];
    const mediaItems = mediaData.items || [];
    const publicAssets = reviewUi?.registry.assets || [];
    const caseReview = reviewUi?.registry.caseReview || { total: 0, exceptions: {} };
    const caseExceptions = Object.entries(caseReview.exceptions).map(([id, status]) => ({ id, status, assetType: "case" }));
    const statusCount = (type, status) => (type === "case" ? caseExceptions : publicAssets).filter(item => item.assetType === type && item.status === status).length;
    const legacyReviewed = data.diseases.filter(item => !item.clinicalProfile && item.reviewStatus === "clinician reviewed").length;
    const reviewedRecords = statusCount("disease", "clinician reviewed") + legacyReviewed;
    const partialRecords = statusCount("disease", "partially reviewed");
    const changeRequestedRecords = statusCount("disease", "changes requested");
    const invalidatedRecords = statusCount("disease", "review invalidated");
    const quizLabels = { "bcc-dermoscopy": "BCC dermoscopy quiz" };
    const invalidatedLearning = [...publicAssets.filter(item => item.assetType !== "case"), ...caseExceptions].filter(item => item.assetType !== "disease" && item.status === "review invalidated");
    const invalidatedLearningNames = invalidatedLearning.map(item => item.assetType === "quiz" ? (quizLabels[item.id] || `${humanize(item.id)} quiz`) : `${item.assetType} ${item.id}`).join(", ");
    const legacyRequired = data.diseases.filter(item => !item.clinicalProfile && item.reviewStatus !== "clinician reviewed").length;
    const requiredRecords = legacyRequired + statusCount("disease", "review required");
    const stats = [
      [data.diseases.length, "Total conditions"],
      [data.diseases.filter(item => item.clinicalProfile).length, "Structured clinical profiles"],
      [reviewedRecords, "Clinician-reviewed records"],
      [partialRecords, "Partially reviewed records"],
      [requiredRecords, "Records requiring clinician review"],
      [changeRequestedRecords, "Records with changes requested"],
      [invalidatedRecords, "Invalidated condition reviews"],
      [invalidatedLearning.length, "Invalidated reviews of learning materials"],
      [`${statusCount("quiz", "clinician reviewed")}/${publicAssets.filter(item => item.assetType === "quiz").length || 0}`, "Reviewed quiz items"],
      [`${statusCount("visual", "clinician reviewed")}/${mediaItems.length}`, "Reviewed visual items"],
      [`${statusCount("follow_up", "clinician reviewed")}/${followUps.length}`, "Reviewed follow-up protocols"],
      [`${statusCount("case", "clinician reviewed")}/${caseReview.total || ((window.DOCUTIS_CASE_INDEX || window.DOCUTIS_CASES)?.cases || []).length}`, "Reviewed case units"],
      [reviewUi?.registry.latestValidHumanReviewDate || "None", "Most recent valid human review"]
    ];
    stats.forEach(([value, label]) => {
      const item = document.createElement("div");
      item.className = "review-stat";
      appendTextElement(item, "strong", String(value));
      appendTextElement(item, "span", label);
      if (label === "Invalidated reviews of learning materials" && invalidatedLearningNames) appendTextElement(item, "span", ` ${invalidatedLearningNames}`);
      reviewDashboardCounts.appendChild(item);
    });
  }

  function clearSearch() {
    searchInput.value = "";
    renderCards();
    searchInput.focus();
  }

  function ensureTurkishSearchLocale() {
    if (document.documentElement?.lang !== "tr" || window.DOCUTIS_CLINICAL_LOCALE || !window.DOCUTIS_LOAD_LOCALE) return;
    window.DOCUTIS_LOAD_LOCALE().then(() => { if (searchInput.value) renderCards({ preserveUrl: true }); }).catch(() => {});
  }
  searchInput.addEventListener("focus", ensureTurkishSearchLocale);
  searchInput.addEventListener("input", () => {
    ensureTurkishSearchLocale();
    renderCards();
  });
  searchInput.addEventListener("keydown", event => {
    if (event.key === "Escape" && searchInput.value) {
      if (event.preventDefault) event.preventDefault();
      clearSearch();
    }
  });
  if (searchClear) searchClear.addEventListener("click", clearSearch);
  if (document.addEventListener) {
    document.addEventListener("keydown", event => {
      const target = event.target;
      const typing = target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
      if (event.key === "/" && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
        if (event.preventDefault) event.preventDefault();
        searchInput.focus();
      }
    });
  }
  detailsElement.addEventListener("keydown", event => {
    if (event.key === "Escape") closeDiseaseDetails();
  });
  if (window.addEventListener) window.addEventListener("popstate", () => syncConditionFromUrl());
  renderLibraryStats();
  renderReviewDashboard();
  renderFilters();
  renderCards({ preserveUrl: true });
  syncConditionFromUrl({ initial: true });
  let searchLanguage = document.documentElement?.lang;
  let searchGermanReference = window.DOCUTIS_GERMAN_REFERENCE;
  let searchGermanLocale = window.DOCUTIS_GERMAN_LOCALE;
  window.DOCUTIS_REFRESH_REFERENCE_SEARCH_LOCALE = function () {
    const language = document.documentElement?.lang;
    const reference = window.DOCUTIS_GERMAN_REFERENCE;
    const locale = window.DOCUTIS_GERMAN_LOCALE;
    const changed = searchLanguage !== language ||
      (language === "de" && (reference !== searchGermanReference || locale !== searchGermanLocale));
    searchLanguage = language;
    searchGermanReference = reference;
    searchGermanLocale = locale;
    if (changed) renderCards({ preserveDetails: true, force: true });
  };
  window.DOCUTIS_REFRESH_CASE_COUNTS = function () {
    renderCards({ preserveDetails: true, force: true });
  };
  window.DOCUTIS_RESTORE_REFERENCE_CONTEXT = function () {
    try {
      const raw = window.sessionStorage?.getItem("docutis-ref-context-v1");
      if (!raw) return false;
      const ctx = JSON.parse(raw);
      window.sessionStorage.removeItem("docutis-ref-context-v1");
      if (ctx.category && ctx.category !== activeCategory) {
        activeCategory = ctx.category;
        filtersElement?.querySelectorAll("button").forEach(button => {
          button.setAttribute("aria-pressed", String(button.dataset.category === activeCategory));
        });
      }
      if (typeof ctx.query === "string" && searchInput && searchInput.value !== ctx.query) {
        searchInput.value = ctx.query;
      }
      renderCards({ preserveUrl: true, preserveDetails: true, force: true });
      if (ctx.conditionId && ctx.conditionId !== displayedCondition) {
        showDisease(ctx.conditionId, { updateUrl: false });
      }
      if (typeof ctx.scrollY === "number" && ctx.scrollY > 0 && typeof window.scrollTo === "function") {
        window.requestAnimationFrame?.(() => window.scrollTo(0, ctx.scrollY));
      }
      return true;
    } catch (_) {
      return false;
    }
  };
  window.DOCUTIS_SEARCH = Object.freeze({ normalize: normalizeSearch, sortDiseases: sortDiseasesAlphabetically, caseCounts: buildCaseCountMap });
  window.DOCUTIS_REFRESH_LEARNING_PATH = function () {
    if (!displayedCondition || detailsElement.hidden) return;
    const path = document.getElementById("detail-learning-path");
    if (praxis?.has(displayedCondition) && !path?.contains(document.activeElement)) {
      if (path) {
        const updated = document.createDocumentFragment();
        const disease = data.diseases.find(item => item.id === displayedCondition);
        if (addLearningPath(updated, disease)) path.replaceWith(updated);
      }
      return;
    }
    showDisease(displayedCondition);
  };
  window.DOCUTIS_REFRESH_REFERENCE = function () {
    data = window.DOCUTIS_DATA;
    searchIndex = buildSearchIndex();
    germanSearchIndex = null;
    renderLibraryStats();
    renderReviewDashboard();
    renderFilters();
    renderCards({ preserveUrl: true });
    syncConditionFromUrl({ initial: true });
  };
}());
