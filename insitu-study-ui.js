/* In Situ Hunter study views: My Weak Spots (and, in later parts, the daily review, exam mode and backup).
   Loaded on demand by insitu-app.js, which hands in the helpers it already owns. Text is built with textContent only. */
(function () {
  "use strict";

  const OTHER_MODULES = [
    { key: "docutis-training-revisit-v1", href: "#trainingModule", en: "Mixed-Case Training", tr: "Karma Vaka Eğitimi", count: raw => Array.isArray(raw && raw.patternIds) ? raw.patternIds.length : 0 },
    { key: "docutis-subtle-revisit-v1", href: "#subtleClueModule", en: "Subtle Clues", tr: "Silik İpuçları", count: raw => Array.isArray(raw) ? raw.length : 0 },
    { key: "docutis-contrast-lab-revisit-v1", href: "#contrastLabModule", en: "Comparisons", tr: "Karşılaştırmalar", count: raw => raw && raw.version === 1 && Array.isArray(raw.ids) ? raw.ids.length : 0 }
  ];

  function otherModuleCounts(api) {
    const store = api.storage();
    return OTHER_MODULES.map(entry => {
      let count = 0;
      try { const text = store && store.getItem(entry.key); count = text ? entry.count(JSON.parse(text)) : 0; } catch (error) { count = 0; }
      return Object.assign({ n: count }, entry);
    });
  }

  function rowPair(api, row) {
    const { data, notes } = api;
    if (row.dim === "subtype") {
      const names = notes.vocabulary.subtypes[row.key] || { en: row.key, tr: row.key };
      return { en: names.en + " · " + (row.cls === "in_situ" ? "in situ" : "other diagnosis"), tr: names.tr + " · " + (row.cls === "in_situ" ? "in situ" : "diğer tanı") };
    }
    if (row.dim === "difficulty") return data.quiz.difficulty.levels[row.key];
    return data.quiz.filters.regions[row.key];
  }

  function bar(api, parent, rate) {
    const track = api.add(parent, "span", null, "insitu-bar", { "aria-hidden": "true" });
    const fill = api.add(track, "span", null, "insitu-bar-fill");
    fill.style.width = Math.round(Math.max(0, Math.min(1, rate)) * 100) + "%";
    return track;
  }

  function renderWeak(panel, api) {
    const { add, button, say, pick, percent, engine, study, images } = api;
    const state = api.getState();
    const now = Date.now();
    const spots = study.weakSpots(state, images, now);
    const stats = spots.stats;
    add(panel, "h3", say("My Weak Spots", "Zayıf Noktalarım"), null, { tabindex: "-1", id: "insitu-study-title" });
    add(panel, "p", say("Built only from your own first answers on this device. Groups need at least " + study.MIN_GROUP + " answers to appear, and small numbers are noisy. Nothing here is a clinical measure.", "Yalnızca bu cihazdaki kendi ilk cevaplarından hesaplanır. Bir grubun görünmesi için en az " + study.MIN_GROUP + " cevap gerekir ve az sayıda cevap güvenilir değildir. Burada hiçbir şey klinik bir ölçüt değildir."), "insitu-lead");
    if (!spots.answered) add(panel, "p", say("No scored answers yet. Practise a few images first; this page fills in as you go.", "Henüz puanlanan cevap yok. Önce birkaç görüntü çalış; bu sayfa ilerledikçe dolar."), "insitu-callout", { role: "status" });

    // One-tap sessions
    add(panel, "h3", say("One-Tap Sessions", "Tek Dokunuşla Çalış"), "insitu-subtitle");
    add(panel, "p", say("Sessions mix in a few images with other diagnoses so the group is not given away. The card never names the group.", "Oturumlara, grubu ele vermemek için başka tanılı birkaç görüntü karışır. Kart grubun adını söylemez."), "insitu-muted");
    const inSituImages = images.filter(image => image.cls === "in_situ");
    const missedInSitu = engine.missed(state, inSituImages);
    const sure = study.overconfidentIds(state, images);
    const top = spots.rows[0];
    const sessions = add(panel, "ul", null, "insitu-session-list");
    const session = (label, count, countText, make, help) => {
      const li = add(sessions, "li");
      const b = button(li, label, make, "insitu-button insitu-primary");
      if (!count) b.disabled = true;
      add(li, "span", " " + countText, "insitu-muted");
      if (help && !count) add(li, "span", " · " + help, "insitu-muted");
    };
    session(say("Study My Missed In Situ Images", "Kaçırdığım In Situ Görüntülerini Çalış"), missedInSitu.length,
      missedInSitu.length + say(" waiting", " bekliyor"), () => api.startQueue("missed", { en: "Missed Images Session", tr: "Kaçırdıklarım Oturumu" }, study.missedQueue(images, api.getState(), Date.now(), null)),
      say("none missed right now", "şu an kaçırılan yok"));
    session(say("Study Confident Misses", "Emin Olup Kaçırdıklarımı Çalış"), sure.length,
      sure.length + say(" waiting", " bekliyor"), () => api.startQueue("sure", { en: "Confident Misses", tr: "Emin Olup Kaçırılanlar" }, study.overconfidentQueue(images, api.getState(), null)),
      say("none yet", "henüz yok"));
    session(say("Study My Weakest Group", "En Zayıf Grubumu Çalış"), top ? 1 : 0,
      top ? "(" + pick(rowPair(api, top)) + ")" : "", () => startGroup(api, top),
      say("needs " + study.MIN_GROUP + " answers in a group", "bir grupta " + study.MIN_GROUP + " cevap gerekir"));

    // Weakest groups
    add(panel, "h3", say("Weakest Groups", "En Zayıf Gruplar"), "insitu-subtitle");
    const shown = spots.rows.slice(0, 6);
    if (!shown.length) add(panel, "p", say("Not enough answers yet.", "Henüz yeterli cevap yok."), "insitu-muted");
    const list = add(panel, "ul", null, "insitu-weak-list");
    const dimName = { subtype: say("Diagnosis group", "Tanı grubu"), difficulty: say("Difficulty", "Zorluk"), siteGroup: say("Region", "Bölge") };
    shown.forEach(row => {
      const li = add(list, "li");
      const head = add(li, "p", null, "insitu-weak-head");
      add(head, "strong", pick(rowPair(api, row)));
      add(head, "span", dimName[row.dim], "insitu-chip");
      bar(api, li, row.rate);
      add(li, "p", row.ok + say(" of ", " / ") + row.n + say(" correct · ", " doğru · ") + percent(row.rate) + " (" + say("95% CI ", "%95 GA ") + percent(row.ci.low) + "–" + percent(row.ci.high) + ")", "insitu-muted");
      const study_ = button(li, say("Study These", "Bunları Çalış"), () => startGroup(api, row), "insitu-button");
      study_.setAttribute("aria-label", say("Study these: ", "Bunları çalış: ") + pick(rowPair(api, row)));
    });

    // Confidence calibration
    add(panel, "h3", pick(api.data.ui.headings.calibration), "insitu-subtitle");
    const cal = stats.calibration;
    const calList = add(panel, "ul", null, "insitu-facts");
    const line = (label, bucket) => add(calList, "li", label + (bucket.n ? bucket.ok + say(" of ", " / ") + bucket.n + " " + say("correct", "doğru") + " (" + percent(bucket.rate) + ")" : "–"));
    line(pick(api.data.quiz.stats.whenSure) + ": ", cal.sure);
    line(pick(api.data.quiz.stats.whenUnsure) + ": ", cal.unsure);
    add(calList, "li", pick(api.data.quiz.stats.overconfident) + ": " + cal.overconfidentMisses);

    // Trend
    add(panel, "h3", say("Weekly Trend", "Haftalık Gidişat"), "insitu-subtitle");
    const weeks = study.trend(state, images, now, 6).slice().reverse();
    const labels = [say("Last 7 days", "Son 7 gün")].concat(weeks.slice(1).map((_, i) => say((i * 7 + 8) + "–" + (i * 7 + 14) + " days ago", (i * 7 + 8) + "–" + (i * 7 + 14) + " gün önce")));
    const trend = add(panel, "ul", null, "insitu-trend");
    weeks.forEach((week, index) => {
      const li = add(trend, "li");
      add(li, "span", labels[index], "insitu-trend-label");
      bar(api, li, week.n ? week.rate : 0);
      add(li, "span", week.n ? percent(week.rate) + " · " + week.ok + say(" of ", " / ") + week.n : say("No answers", "Cevap yok"), "insitu-muted");
    });
    const [thisWeek, lastWeek] = weeks;
    if (thisWeek.n >= 5 && lastWeek.n >= 5) {
      const delta = Math.round((thisWeek.rate - lastWeek.rate) * 100);
      add(panel, "p", say("Last 7 days compared with the 7 days before: " + (delta >= 0 ? "+" : "") + delta + " percentage points. Treat small changes as noise.", "Son 7 gün, öncesindeki 7 günle karşılaştırıldığında: " + (delta >= 0 ? "+" : "") + delta + " puan. Küçük değişimleri gürültü say."), "insitu-muted");
    } else add(panel, "p", say("A comparison needs at least 5 answers in each of the last two weeks.", "Karşılaştırma için son iki haftanın her birinde en az 5 cevap gerekir."), "insitu-muted");

    // Other modules: only the saved revisit lists exist there, not results.
    add(panel, "h3", say("Revisit Lists in Other Modules", "Diğer Modüllerdeki Tekrar Listem"), "insitu-subtitle");
    add(panel, "p", say("Those modules do not keep scores. Only the revisit lists you chose to save are counted here.", "O modüller puan tutmaz. Burada yalnızca kaydetmeyi seçtiğin tekrar listeleri sayılır."), "insitu-muted");
    const others = add(panel, "ul", null, "insitu-facts");
    otherModuleCounts(api).forEach(entry => {
      const li = add(others, "li");
      add(li, "a", say(entry.en, entry.tr), null, { href: entry.href });
      add(li, "span", ": " + entry.n);
    });
  }

  function startGroup(api, row) {
    if (!row) return;
    const entries = api.study.groupQueue(api.images, api.getState(), Date.now(), image => image[row.dim] === row.key, null);
    api.startQueue("group", { en: "Weak-Spot Session", tr: "Zayıf Nokta Oturumu" }, entries);
  }

  function render(panel, api, name) {
    if (name === "weak") renderWeak(panel, api);
  }

  window.DOCUTIS_INSITU_STUDY_UI = Object.freeze({ render });
})();
