"use strict";

(() => {
  const W = window.SCORES_WORDS;
  const ART = window.SCORES_ART;
  const Scores = window.Scores;
  const IDS = ["PASI", "EASI", "BSA", "SALT", "IHS4", "FTU", "SCORTEN", "TDS", "UAS7", "MRSS", "MSWAT", "NRS"];
  const MAX = { PASI: 72, EASI: 72, BSA: 100, SALT: 100, IHS4: 6993, SCORTEN: 7, TDS: 8.9, UAS7: 42, MRSS: 51, MSWAT: 400, NRS: 10 };
  const UNIT = { BSA: "%", SALT: "%", FTU: " g" };
  const REFS = {
    PASI: [["Fredriksson T, Pettersson U. Severe psoriasis—oral therapy with a new retinoid. Dermatologica. 1978.", "https://pubmed.ncbi.nlm.nih.gov/357213/"], ["PASI (psoriasis area and severity index)", "https://dermnetnz.org/topics/pasi-score"]],
    EASI: [["Hanifin JM et al. The Eczema Area and Severity Index.", "https://www.homeforeczema.org/research/easi-for-clinical-signs.aspx"], ["EASI score", "https://dermnetnz.org/topics/easi-score"]],
    BSA: [["The surface area of the hand and the palm for estimating percentage of total body surface area.", "https://pubmed.ncbi.nlm.nih.gov/23448271/"]],
    SALT: [["Olsen EA et al. Alopecia areata investigational assessment guidelines—Part II.", "https://pubmed.ncbi.nlm.nih.gov/15337988/"]],
    IHS4: [["Zouboulis CC et al. Development and validation of IHS4.", "https://pubmed.ncbi.nlm.nih.gov/28636793/"]],
    FTU: [["Long CC, Finlay AY. The finger-tip unit—a new practical measure.", "https://pubmed.ncbi.nlm.nih.gov/1806320/"], ["Fingertip unit", "https://dermnetnz.org/topics/fingertip-unit"]],
    SCORTEN: [["Bastuji-Garin S et al. SCORTEN: a severity-of-illness score for toxic epidermal necrolysis.", "https://pubmed.ncbi.nlm.nih.gov/10951229/"]],
    TDS: [["Nachbar F et al. The ABCD rule of dermatoscopy.", "https://pubmed.ncbi.nlm.nih.gov/8157780/"]],
    UAS7: [["Młynek A et al. How to assess disease activity in patients with chronic urticaria?", "https://pubmed.ncbi.nlm.nih.gov/18445118/"], ["EAACI/GA²LEN/EDF/WAO urticaria guideline", "https://doi.org/10.1111/all.12313"]],
    MRSS: [["Khanna D et al. Standardization of the modified Rodnan skin score.", "https://pubmed.ncbi.nlm.nih.gov/28042125/"]],
    MSWAT: [["Olsen EA et al. Clinical end points and response criteria in mycosis fungoides and Sézary syndrome.", "https://pubmed.ncbi.nlm.nih.gov/21576639/"]],
    NRS: [["Reich A et al. Pruritus assessment in clinical trials: consensus recommendations from the International Forum for the Study of Itch (IFSI) Special Interest Group Scoring Itch in Clinical Trials.", "https://pubmed.ncbi.nlm.nih.gov/22111828/"], ["Zeidler C et al. Investigator’s Global Assessment of Chronic Prurigo.", "https://doi.org/10.2340/00015555-3701"]]
  };
  const EXAMPLES = {
    PASI: [8, 1, 1, 1, 20, 2, 2, 1, 35, 2, 1, 2, 45, 3, 2, 2],
    EASI: [1, 0, 0, 0, 0, 0, 5, 2, 1, 2, 0, 60, 1, 1, 0, 0, 20, 3, 3, 3, 1],
    BSA: [0.5, 1, 3, 2],
    BSA9: [20, 10, 10, 15, 15, 10, 10, 0],
    SALT: [30, 20, 25, 35],
    IHS4: [3, 2, 1],
    FTU: [3, 0.5, 2, 7],
    SCORTEN: [52, 0, 121, 12, 9, 10, 21],
    TDS: [1, 3, 3, 2],
    UAS7: [1, 1, 2, 1, 1, 2, 0, 1, 2, 2, 1, 1, 0, 0],
    MRSS: [1, 2, 2, 1, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    MSWAT: [0.2, 0.2, 0, 0.2, 0, 0, 3.2, 0.7, 0, 0.5, 0.5, 0, 0.2, 0, 0, 0.1, 0, 0, 2, 0.7, 0, 0.5, 0.4, 0, 0.8, 0.3, 0.1, 0, 0.1, 0, 1.2, 0, 0, 0.1, 0, 0],
    NRS: [6]
  };

  const $ = (q, p = document) => p.querySelector(q);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } }
  };

  let lang = ["tr", "de"].includes(store.get("docutis-language")) ? store.get("docutis-language") : "en";
  let dark = store.get("docutis-ac-mode") === "dark";
  let id = "PASI";
  let bsaMode = "nines";
  const state = {};
  const mobileQuery = window.matchMedia("(max-width: 720px)");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let scoreBarObserver = null;

  const t = key => (W[lang] && W[lang][key] != null ? W[lang][key] : W.en[key]);
  const fmt = n => Number(n).toLocaleString(lang, { maximumFractionDigits: 4, useGrouping: false });
  const fill = (text, n) => String(text).replace("{n}", n);

  function zeros(score) {
    if (score === "EASI") return [0, ...Array(20).fill(0)];
    if (score === "BSA") return bsaMode === "nines" ? Array(8).fill(0) : Array(4).fill(0);
    if (score === "FTU") return [0, 0.5, 1, 1];
    if (score === "SCORTEN") return [0, 0, 0, 0, 0, 0, 20];
    if (score === "TDS") return [0, 0, 1, 1];
    if (score === "UAS7") return Array(14).fill(0);
    if (score === "MRSS") return Array(17).fill(0);
    if (score === "MSWAT") return Array(36).fill(0);
    if (score === "NRS") return [0];
    if (score === "IHS4") return [0, 0, 0];
    if (score === "SALT") return [0, 0, 0, 0];
    return Array(16).fill(0);
  }

  function currentValues() {
    if (!state[id]) state[id] = zeros(id);
    if (id === "BSA") {
      const need = bsaMode === "nines" ? 8 : 4;
      if (state.BSA.length !== need) state.BSA = Array(need).fill(0);
    }
    return state[id];
  }

  function applyChrome() {
    document.documentElement.lang = lang;
    document.documentElement.classList.toggle("ac-dark", dark);
    document.title = t("title") + " · Docutis Academy";
    $("#scoresLanguage").value = lang;
    $("#scoresLanguageLabel").textContent = t("lang");
    $("#scoresLanguage").setAttribute("aria-label", t("lang"));
    $("#scoresTheme").setAttribute("aria-label", dark ? t("themeLight") : t("themeDark"));
    document.querySelector(".skip").textContent = t("skip");
    document.querySelector('[data-nav="home"]').textContent = t("home");
    document.querySelector('[data-nav="practice"]').textContent = t("practice");
    document.querySelector('[data-nav="scores"]').textContent = t("scores");
    $("#scoresFooter").textContent = t("footer");
    syncScoreBarLabel();
  }

  function isMobileScores() {
    return mobileQuery.matches;
  }

  function setScoreBarVisible(show) {
    const bar = $("#scoreBar");
    if (!bar) return;
    const visible = Boolean(show && isMobileScores());
    bar.hidden = !visible;
    document.body.classList.toggle("score-bar-on", visible);
  }

  function watchScoreCard() {
    if (scoreBarObserver) {
      scoreBarObserver.disconnect();
      scoreBarObserver = null;
    }
    setScoreBarVisible(false);
    const card = $("#scoreCard");
    if (!card || !isMobileScores() || typeof IntersectionObserver !== "function") return;
    scoreBarObserver = new IntersectionObserver(entries => {
      const entry = entries[0];
      setScoreBarVisible(Boolean(entry && !entry.isIntersecting));
    }, { threshold: 0 });
    scoreBarObserver.observe(card);
  }

  function syncScoreBarLabel() {
    const bar = $("#scoreBar");
    if (!bar) return;
    const value = $("#scoreBarValue") ? $("#scoreBarValue").textContent : "";
    bar.setAttribute("aria-label", t("jumpToResult") + (value ? ": " + id + " " + value : ""));
  }

  function syncScoreBar(score, unit, band, result) {
    const bar = $("#scoreBar");
    if (!bar) return;
    $("#scoreBarId").textContent = id;
    const valueText = (score == null ? "—" : fmt(score)) + unit;
    $("#scoreBarValue").textContent = valueText;
    const bandEl = $("#scoreBarBand");
    if (band) {
      bandEl.hidden = false;
      bandEl.className = "band " + bandClass(band, score);
      bandEl.textContent = t(band);
    } else {
      bandEl.hidden = true;
      bandEl.textContent = "";
    }
    const palm = $("#scoreBarPalm");
    if (id === "BSA" && result) {
      palm.hidden = false;
      palm.textContent = fill(t("palmsShort"), fmt(result.score));
    } else {
      palm.hidden = true;
      palm.textContent = "";
    }
    syncScoreBarLabel();
  }

  function jumpToScoreCard() {
    const card = $("#scoreCard");
    if (!card) return;
    card.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
    card.focus({ preventScroll: true });
  }

  function slider(i, label, min, max, step, value) {
    return '<div class="slider-row"><label>' + label + '<span class="badge" data-badge="' + i + '">' + fmt(value) + '</span></label>' +
      '<input type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + value + '" data-i="' + i + '" aria-label="' + label + '"></div>';
  }

  function chips(i, value) {
    return '<div class="chips" role="group">' + [0, 1, 2, 3].map(n =>
      '<button type="button" data-chip="' + i + '" data-v="' + n + '" aria-pressed="' + (Number(value) === n) + '">' + n + "</button>"
    ).join("") + "</div>";
  }

  function stepper(i, label, hint, value) {
    return '<div class="region"><div class="region-head"><div><strong>' + label + '</strong><div class="hint">' + hint +
      '</div></div><div class="stepper"><button type="button" data-step="' + i + '" data-d="-1" aria-label="' + t("decrease") + " " + label + '">−</button>' +
      '<output data-out="' + i + '">' + value + '</output><button type="button" data-step="' + i + '" data-d="1" aria-label="' + t("increase") + " " + label + '">+</button></div></div></div>';
  }

  function formHtml() {
    const v = currentValues();
    if (id === "PASI" || id === "EASI") {
      const fields = id === "PASI" ? t("pasiFields") : t("easiFields");
      const regions = t("body");
      let html = "";
      if (id === "EASI") {
        html += '<div class="seg" role="group" aria-label="' + t("age") + '"><button type="button" data-age="0" aria-pressed="' + (Number(v[0]) === 0) + '">' + t("adultToggle") +
          '</button><button type="button" data-age="1" aria-pressed="' + (Number(v[0]) === 1) + '">' + t("childToggle") + "</button></div>";
      }
      const h = id === "EASI" ? 1 : 0;
      regions.forEach((name, r) => {
        const base = h + r * (fields.length);
        html += '<section class="region"><div class="region-head"><strong>' + name + '</strong><span class="pill">' + t("weight") + " " + Scores.weights(id, id === "EASI" ? Number(v[0]) : 0)[r] + "%</span></div>";
        fields.forEach((f, j) => {
          const i = base + j;
          const max = j === 0 ? 100 : id === "EASI" ? 3 : 4;
          const step = j === 0 ? 1 : id === "EASI" ? 0.5 : 1;
          html += slider(i, f, 0, max, step, v[i]);
        });
        html += "</section>";
      });
      return html;
    }
    if (id === "BSA") {
      let html = '<div class="seg" role="group"><button type="button" data-bsa="nines" aria-pressed="' + (bsaMode === "nines") + '">' + t("nines") +
        '</button><button type="button" data-bsa="palm" aria-pressed="' + (bsaMode === "palm") + '">' + t("palmMethod") + "</button></div>";
      if (bsaMode === "nines") {
        t("ninesRegions").forEach((name, i) => {
          html += '<section class="region"><div class="region-head"><div><strong>' + name + '</strong><div class="hint">' + fill(t("ofBody"), Scores.BSA9_WEIGHTS[i]) +
            '</div></div><span class="pill" data-contrib="' + i + '">+0%</span></div>' + slider(i, t("regionShare"), 0, 100, 1, v[i]) + "</section>";
        });
      } else {
        t("body").forEach((name, i) => {
          html += '<section class="region"><div class="region-head"><strong>' + name + "</strong></div>" + slider(i, t("palmMethod"), 0, 100, 0.5, v[i]) + "</section>";
        });
      }
      return html;
    }
    if (id === "SALT") {
      return t("saltFields").map((name, i) => '<section class="region"><div class="region-head"><strong>' + name + "</strong></div>" + slider(i, name + " %", 0, 100, 1, v[i]) + "</section>").join("") +
        '<div class="salt-grid" id="saltCards"></div>';
    }
    if (id === "IHS4") {
      return t("ihs4Fields").map((name, i) => stepper(i, name, t("ihs4Mult")[i], v[i])).join("") + '<section class="panel"><h3>' + t("breakdown") + '</h3><div class="breakdown" id="ihs4Break"></div></section>';
    }
    if (id === "UAS7") {
      let html = '<div class="legend">' + t("uasLegend") + "</div>";
      for (let d = 0; d < 7; d++) {
        html += '<section class="day"><div class="day-head"><strong>' + fill(t("day"), d + 1) + '</strong><span class="pill" data-day="' + d + '">UAS: 0</span></div>' +
          "<p>" + t("wheals") + "</p>" + chips(d * 2, v[d * 2]) + "<p>" + t("itch") + "</p>" + chips(d * 2 + 1, v[d * 2 + 1]) + "</section>";
      }
      return html;
    }
    if (id === "MRSS") {
      return t("mrssSites").map((name, i) => '<section class="region"><div class="region-head"><strong>' + name + "</strong></div>" + slider(i, name, 0, 3, 1, v[i]) + "</section>").join("");
    }
    if (id === "MSWAT") {
      return t("mswatRegions").map((name, r) => {
        const max = Scores.MSWAT_MAX[r];
        return '<section class="region"><div class="region-head"><strong>' + name + '</strong><span class="pill">' + fill(t("ofBody"), max) + "</span></div>" +
          slider(r * 3, t("mswatPatch"), 0, max, 0.1, v[r * 3]) +
          slider(r * 3 + 1, t("mswatPlaque"), 0, max, 0.1, v[r * 3 + 1]) +
          slider(r * 3 + 2, t("mswatTumor"), 0, max, 0.1, v[r * 3 + 2]) + "</section>";
      }).join("");
    }
    if (id === "NRS") {
      return '<section class="region"><p>' + t("nrsHint") + "</p>" + slider(0, t("nrsLabel"), 0, 10, 1, v[0]) + "</section>";
    }
    if (id === "FTU" || id === "SCORTEN" || id === "TDS") {
      const fields = id === "FTU" ? t("ftuFields") : id === "SCORTEN" ? t("scortenFields") : t("tdsFields");
      return '<div class="fields">' + fields.map((name, i) => {
        if (id === "SCORTEN" && i === 1) {
          return '<label>' + name + '<select data-i="' + i + '"><option value="0"' + (Number(v[i]) === 0 ? " selected" : "") + ">" + t("no") + '</option><option value="1"' + (Number(v[i]) === 1 ? " selected" : "") + ">" + t("yes") + "</option></select></label>";
        }
        if (id === "FTU" && i === 1) {
          return '<label>' + name + '<select data-i="' + i + '"><option value="0.4"' + (Number(v[i]) === 0.4 ? " selected" : "") + ">0.4</option><option value=\"0.5\"" + (Number(v[i]) === 0.5 ? " selected" : "") + ">0.5</option></select></label>";
        }
        return '<label>' + name + '<input data-i="' + i + '" inputmode="decimal" value="' + v[i] + '"></label>';
      }).join("") + "</div>";
    }
    return "";
  }

  function licensedHtml() {
    const cards = t("licensedCards");
    return '<section class="panel" id="licensed"><h2>' + t("licensedTitle") + "</h2><p>" + t("licensedLead") + "</p>" +
      Object.keys(cards).map(key => {
        const c = cards[key];
        return '<article class="licensed-card" data-licensed="' + key + '"><h3>' + c.name + "</h3><p>" + c.desc + '</p><div class="notice">' + t("licensedNotice") +
          "</div><p><strong>" + t("officialSource") + ":</strong> " + c.holder + '<br><a href="' + c.href + '" target="_blank" rel="noopener noreferrer">' + c.href.replace(/\/(?!\/)/g, "/<wbr>") +
          "</a></p><p><strong>" + t("literature") + ":</strong> " + c.cite + "</p></article>";
      }).join("") + "</section>";
  }

  function render() {
    applyChrome();
    const v = currentValues();
    $("#scoresMain").innerHTML =
      "<h1>" + t("title") + "</h1><p>" + t("intro") + "</p>" +
      '<div class="picker" role="tablist" aria-label="' + t("calculators") + '">' + IDS.map(k =>
        '<button type="button" data-score="' + k + '" aria-pressed="' + (k === id) + '">' + ART.icon(k) + k + "</button>"
      ).join("") + "</div>" +
      '<section class="score-card" id="scoreCard" aria-live="polite" tabindex="-1"><div class="kicker" id="scoreKicker"></div><div class="value" id="scoreValue">0</div><div class="band" id="scoreBand"></div><div class="range" id="scoreRange"></div><p class="palm-eq" id="palmEq" hidden></p><p class="disclaimer">' + ART.icon("info") + "<span>" + t("disclaimer") + "</span></p></section>" +
      '<section class="panel"><div class="region-head"><div><span class="pill">' + id + "</span><h2>" + t(id) + "</h2></div><div class=\"toolbar\"><button type=\"button\" id=\"loadExample\">" + ART.icon("example") + t("example") + '</button><button type="button" id="resetScore">' + ART.icon("reset") + t("reset") + "</button></div></div><p>" + t("h" + id) + "</p><p class=\"warn\" id=\"scoreError\" hidden></p>" +
      formHtml() +
      '<div class="map" id="scoreMap" hidden></div>' +
      "<details open><summary>" + t("steps") + '</summary><div id="scoreSteps"></div></details>' +
      "<details><summary>" + t("sources") + "</summary>" + (REFS[id] || []).map(([name, url]) => '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + name + "</a>").join("") + "</details></section>" +
      licensedHtml();
    bind();
    update();
    watchScoreCard();
  }

  function bind() {
    document.querySelectorAll("[data-score]").forEach(btn => {
      btn.onclick = () => { id = btn.dataset.score; render(); $('[data-score="' + id + '"]').focus({ preventScroll: true }); };
    });
    $("#loadExample").onclick = () => {
      if (id === "BSA") state.BSA = (bsaMode === "nines" ? EXAMPLES.BSA9 : EXAMPLES.BSA).slice();
      else state[id] = EXAMPLES[id].slice();
      render();
    };
    $("#resetScore").onclick = () => { state[id] = zeros(id); render(); };
    document.querySelectorAll("[data-age]").forEach(btn => {
      btn.onclick = () => { currentValues()[0] = Number(btn.dataset.age); render(); };
    });
    document.querySelectorAll("[data-bsa]").forEach(btn => {
      btn.onclick = () => { bsaMode = btn.dataset.bsa; state.BSA = zeros("BSA"); render(); };
    });
    document.querySelectorAll("[data-i]").forEach(el => {
      const i = Number(el.dataset.i);
      const apply = () => {
        currentValues()[i] = el.value;
        const badge = document.querySelector('[data-badge="' + i + '"]');
        if (badge) badge.textContent = fmt(el.value);
        update();
      };
      el.addEventListener("input", apply);
      el.addEventListener("change", apply);
    });
    document.querySelectorAll("[data-chip]").forEach(btn => {
      btn.onclick = () => {
        const i = Number(btn.dataset.chip);
        currentValues()[i] = Number(btn.dataset.v);
        document.querySelectorAll('[data-chip="' + i + '"]').forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
        update();
      };
    });
    document.querySelectorAll("[data-step]").forEach(btn => {
      btn.onclick = () => {
        const i = Number(btn.dataset.step);
        const next = Math.max(0, Math.min(999, Number(currentValues()[i] || 0) + Number(btn.dataset.d)));
        currentValues()[i] = next;
        const out = document.querySelector('[data-out="' + i + '"]');
        if (out) out.textContent = next;
        update();
      };
    });
  }

  function bandClass(band, score) {
    if (band) return band;
    if (score === 0) return "free";
    return "";
  }

  function update() {
    const v = currentValues();
    let result;
    let error = "";
    try {
      result = id === "BSA" ? Scores.calc("BSA", v, { mode: bsaMode === "nines" ? "nines" : "palm" }) : Scores.calc(id, v);
    } catch (e) {
      error = e.message.startsWith("region") ? t("region") : t(e.message) || t("invalid");
    }
    const score = result ? result.score : null;
    const unit = UNIT[id] || "";
    $("#scoreKicker").textContent = id + " · " + t("result");
    $("#scoreValue").innerHTML = (score == null ? "—" : fmt(score)) + (unit ? '<span class="unit">' + unit + "</span>" : "");
    const band = result && result.band ? result.band : score === 0 ? "free" : "";
    const bandEl = $("#scoreBand");
    bandEl.className = "band " + bandClass(band, score);
    bandEl.textContent = band ? t(band) : t("studyNote");
    bandEl.hidden = false;
    $("#scoreRange").textContent = MAX[id] ? t("range") + ": 0 – " + fmt(MAX[id]) : "";
    const palm = $("#palmEq");
    if (id === "BSA" && result) {
      palm.hidden = false;
      palm.textContent = fill(t("palms"), fmt(result.score));
    } else palm.hidden = true;
    syncScoreBar(score, unit, band, result);
    const err = $("#scoreError");
    err.hidden = !error;
    err.textContent = error;

    document.querySelectorAll("[data-contrib]").forEach(el => {
      const i = Number(el.dataset.contrib);
      const part = result ? result.parts[i] : 0;
      el.textContent = "+" + fmt(part) + "%";
    });
    document.querySelectorAll("[data-day]").forEach(el => {
      const d = Number(el.dataset.day);
      const day = Number(v[d * 2] || 0) + Number(v[d * 2 + 1] || 0);
      el.textContent = "UAS: " + day;
    });
    if (id === "SALT") {
      const cards = $("#saltCards");
      if (cards) {
        cards.innerHTML = t("saltFields").map((name, i) => '<div class="salt-card"><span>' + name + "</span><b>" + (result ? fmt(result.parts[i]) : "—") + "</b></div>").join("");
      }
    }
    if (id === "IHS4") {
      const box = $("#ihs4Break");
      if (box) {
        const factors = [1, 2, 4];
        box.innerHTML = t("ihs4Fields").map((name, i) => "<div><span>" + name + "</span><span>" + v[i] + " × " + factors[i] + "</span><span>= " + (Number(v[i]) * factors[i]) + "</span></div>").join("");
      }
    }
    const map = $("#scoreMap");
    if (["PASI", "EASI", "BSA", "SALT"].includes(id)) {
      map.hidden = false;
      const labels = id === "SALT" ? t("saltFields") : id === "BSA" && bsaMode === "nines" ? t("ninesRegions") : t("body");
      map.innerHTML = ART.diagram(id === "SALT" ? "SALT" : "body") + '<div class="legend-list"><small>' + t(id === "SALT" ? "saltCards" : "weight") + "</small>" +
        labels.map((n, i) => "<div><span>" + n + "</span><b>" + (result && result.parts[i] != null && id !== "BSA" ? fmt(id === "SALT" ? result.parts[i] : Scores.weights(id, id === "EASI" ? Number(v[0]) : 0)[i] || "") : result && id === "BSA" ? fmt(result.parts[i]) : "—") + (id === "PASI" || id === "EASI" ? "%" : "") + "</b></div>").join("") + "</div>";
    } else map.hidden = true;

    const steps = $("#scoreSteps");
    if (!result) steps.textContent = "—";
    else if (id === "PASI" || id === "EASI") {
      steps.innerHTML = '<p class="hint">' + t("weight") + " × " + t("area") + " × " + t("sign") + "<br>" + t("areaHint") + "</p>" +
        result.terms.map((term, i) => '<div class="math">' + term.map(fmt).join(" × ") + " = " + fmt(result.parts[i]) + "</div>").join("") +
        "<b>" + result.parts.map(fmt).join(" + ") + " = " + fmt(result.score) + "</b>";
    } else {
      steps.innerHTML = result.parts.map((p, i) => '<div class="math">' + fmt(p) + "</div>").join("") + (result.parts.length > 1 ? "<b>" + result.parts.map(fmt).join(" + ") + " = " + fmt(result.score) + "</b>" : "<b>" + fmt(result.score) + "</b>");
    }
  }

  $("#scoresLanguage").addEventListener("change", e => {
    lang = e.target.value;
    store.set("docutis-language", lang);
    render();
  });
  $("#scoresTheme").addEventListener("click", () => {
    dark = !dark;
    store.set("docutis-ac-mode", dark ? "dark" : "light");
    applyChrome();
  });
  $("#scoreBar").addEventListener("click", jumpToScoreCard);
  const onViewportChange = () => watchScoreCard();
  if (typeof mobileQuery.addEventListener === "function") mobileQuery.addEventListener("change", onViewportChange);
  else if (typeof mobileQuery.addListener === "function") mobileQuery.addListener(onViewportChange);

  render();
})();
