/* In Situ Hunter study views: My Weak Spots, the daily review, backup and transfer (exam mode follows in a later part).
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

  // ---- Daily review ---------------------------------------------------------------
  function renderDaily(panel, api) {
    const { add, button, say, pick, engine, study, images } = api;
    const state = api.getState(), record = api.getStudy();
    const now = Date.now();
    const counts = engine.counts(state, images, now);
    const streak = study.streak(study.activeDays(state, record), now);
    const done = record.daily && record.daily.done && record.daily.date === study.dayKey(now) ? record.daily : null;
    add(panel, "h3", say("Daily Review", "Günlük Tekrar"), null, { tabindex: "-1", id: "insitu-study-title" });
    add(panel, "p", say("A short mixed set each day: images that are due for repetition come first, then new images, leaning towards your weak spots. Missed images return once in the same session.", "Her gün kısa, karışık bir set: önce tekrar zamanı gelen görüntüler, sonra zayıf noktalarına yönelen yeni görüntüler. Kaçırılan görüntüler aynı oturumda bir kez geri gelir."), "insitu-lead");
    const facts = add(panel, "ul", null, "insitu-facts insitu-daily-facts");
    add(facts, "li", say("Streak: ", "Seri: ") + streak.current + say(streak.current === 1 ? " day" : " days", " gün") + " · " + say("best ", "en iyi ") + streak.best + say(streak.best === 1 ? " day" : " days", " gün"));
    add(facts, "li", say("Today: ", "Bugün: ") + (done ? say("done, ", "tamamlandı, ") + done.correct + say(" of ", " / ") + done.total + say(" first tries correct", " ilk deneme doğru") : streak.today ? say("practised, daily review not finished", "çalışıldı, günlük tekrar bitmedi") : say("not started yet", "henüz başlamadı")));
    add(facts, "li", say("Due for repetition: ", "Tekrar zamanı gelen: ") + counts.due + " · " + say("New images: ", "Yeni görüntü: ") + counts.new);
    const field = add(panel, "div", null, "insitu-field");
    add(field, "label", say("Images per session", "Oturum başına görüntü"), null, { for: "insitu-daily-size" });
    const select = add(field, "select", null, null, { id: "insitu-daily-size" });
    study.DAILY_SIZES.forEach(size => { const option = add(select, "option", String(size), null, { value: String(size) }); if (size === record.prefs.dailySize) option.selected = true; });
    select.addEventListener("change", () => { record.prefs.dailySize = Number(select.value); api.saveStudy(); api.view.refocus = "insitu-daily-size"; api.render(); });
    const row = add(panel, "div", null, "insitu-row");
    const start = button(row, done ? say("One More Round", "Bir Tur Daha") : say("Start Today's Review", "Bugünkü Tekrarı Başlat"), () => {
      const entries = study.dailyQueue(images, api.getState(), Date.now(), api.getStudy().prefs.dailySize, null);
      api.startQueue("daily", { en: "Daily Review", tr: "Günlük Tekrar" }, entries, "daily");
    }, "insitu-button insitu-primary");
    start.id = "insitu-daily-start";
    add(panel, "p", say("The streak continues on any day you answer at least one image or open a case in Find the Clue. Everything stays in this browser.", "Seri, bir günde en az bir görüntüyü cevapladığında ya da İpucunu Görüntüde Bul'da bir vaka açtığında devam eder. Her şey bu tarayıcıda kalır."), "insitu-muted");
    add(panel, "h3", say("Waiting in Other Modules", "Diğer Modüllerde Bekleyenler"), "insitu-subtitle");
    const others = add(panel, "ul", null, "insitu-facts");
    otherModuleCounts(api).forEach(entry => {
      const li = add(others, "li");
      add(li, "a", say(entry.en, entry.tr), null, { href: entry.href });
      add(li, "span", say(": revisit list ", ": tekrar listesi ") + entry.n);
    });
    add(panel, "p", say("Those modules keep no scores, so only the lists you saved there can be counted.", "O modüller puan tutmaz; yalnızca orada kaydettiğin listeler sayılabilir."), "insitu-muted");
  }

  // ---- Backup and transfer ----------------------------------------------------------
  const backupView = { text: "", parsed: null, message: null, tone: "ok" };
  const ERRORS = {
    empty: ["Nothing to import: choose a file or paste the backup text.", "İçe aktarılacak bir şey yok: dosya seç ya da yedek metnini yapıştır."],
    json: ["This is not a valid backup: the text could not be read.", "Bu geçerli bir yedek değil: metin okunamadı."],
    format: ["This is not a Docutis progress backup.", "Bu bir Docutis ilerleme yedeği değil."],
    large: ["The backup is too large to import.", "Yedek içe aktarmak için çok büyük."]
  };

  function download(name, text) {
    const blob = new Blob([text], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = name; link.rel = "noopener";
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  function stamp(now) { const d = new Date(now); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }

  function renderBackup(panel, api) {
    const { add, button, say, pick, study, images } = api;
    const note = (en, tr, tone) => { backupView.message = pick({ en, tr }); backupView.tone = tone || "ok"; api.view.refocus = "insitu-backup-status"; api.render(); };
    add(panel, "h3", say("Backup and Transfer", "Yedek ve Aktarım"), null, { tabindex: "-1", id: "insitu-study-title" });
    add(panel, "p", say("Your progress lives only in this browser. To move it between your phone and your computer, save a backup file (or copy the text) here and import it on the other device. It contains your quiz progress, study days, exam results and saved revisit lists, and nothing else.", "İlerlemen yalnızca bu tarayıcıda durur. Telefonla bilgisayar arasında taşımak için burada bir yedek dosyası kaydet (ya da metni kopyala) ve diğer cihazda içe aktar. Yedek; sınav ilerlemeni, çalışma günlerini, sınav sonuçlarını ve kaydettiğin tekrar listelerini içerir, başka bir şey içermez."), "insitu-lead");
    const status = add(panel, "p", backupView.message || "", backupView.tone === "error" ? "insitu-callout insitu-error" : backupView.message ? "insitu-callout" : "insitu-muted", { role: "status", id: "insitu-backup-status", tabindex: "-1" });
    if (!backupView.message) status.hidden = true;

    add(panel, "h3", say("Save a Backup", "Yedek Kaydet"), "insitu-subtitle");
    const exportRow = add(panel, "div", null, "insitu-row");
    const text = () => JSON.stringify(study.exportBundle(api.storage(), Date.now()), null, 1);
    button(exportRow, say("Download Backup File", "Yedek Dosyasını İndir"), () => {
      download("docutis-progress-" + stamp(Date.now()) + ".json", text());
      note("The backup file was created. Check your downloads or the share sheet.", "Yedek dosyası oluşturuldu. İndirilenlere ya da paylaşım ekranına bak.");
    }, "insitu-button insitu-primary");
    button(exportRow, say("Copy Backup Text", "Yedek Metnini Kopyala"), () => {
      const value = text();
      const fallback = () => { backupView.text = value; note("Copying was not allowed here. The text is in the box below: select it and copy it by hand.", "Burada kopyalamaya izin verilmedi. Metin aşağıdaki kutuda: seçip elle kopyala.", "error"); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(value).then(() => note("The backup text was copied.", "Yedek metni kopyalandı."), fallback); else fallback();
    }, "insitu-button");

    add(panel, "h3", say("Import a Backup", "Yedeği İçe Aktar"), "insitu-subtitle");
    const fileField = add(panel, "div", null, "insitu-field");
    add(fileField, "label", say("Backup file", "Yedek dosyası"), null, { for: "insitu-backup-file" });
    const file = add(fileField, "input", null, null, { type: "file", id: "insitu-backup-file", accept: ".json,application/json" });
    file.addEventListener("change", () => {
      const chosen = file.files && file.files[0];
      if (!chosen) return;
      const read = chosen.text ? chosen.text() : Promise.reject(new Error("unsupported"));
      read.then(content => { backupView.text = content; preview(); }, () => note("The file could not be read.", "Dosya okunamadı.", "error"));
    });
    const pasteField = add(panel, "div", null, "insitu-field");
    add(pasteField, "label", say("Or paste the backup text", "Ya da yedek metnini yapıştır"), null, { for: "insitu-backup-text" });
    const area = add(pasteField, "textarea", null, "insitu-textarea", { id: "insitu-backup-text", rows: "4", spellcheck: "false", autocomplete: "off" });
    area.value = backupView.text;
    area.addEventListener("input", () => { backupView.text = area.value; });
    const previewRow = add(panel, "div", null, "insitu-row");
    button(previewRow, say("Check Backup", "Yedeği Denetle"), () => preview(), "insitu-button");

    function preview() {
      const parsed = study.parseBundle(backupView.text, images);
      if (!parsed.ok) { backupView.parsed = null; note(ERRORS[parsed.error][0], ERRORS[parsed.error][1], "error"); return; }
      backupView.parsed = parsed; backupView.message = null; api.view.refocus = "insitu-backup-preview"; api.render();
    }
    if (backupView.parsed) {
      const { summary, bundle } = backupView.parsed;
      const box = add(panel, "section", null, "insitu-callout", { id: "insitu-backup-preview", tabindex: "-1", "aria-labelledby": "insitu-backup-preview-title" });
      add(box, "h4", say("This Backup Contains", "Bu Yedeğin İçeriği"), null, { id: "insitu-backup-preview-title" });
      const list = add(box, "ul", null, "insitu-facts");
      add(list, "li", say("Images with progress: ", "İlerlemesi olan görüntü: ") + summary.items);
      add(list, "li", say("Saved answers: ", "Kayıtlı cevap: ") + summary.answers);
      add(list, "li", say("Study days: ", "Çalışma günü: ") + summary.days);
      add(list, "li", say("Revisit list entries: ", "Tekrar listesi kaydı: ") + summary.lists);
      if (summary.exportedAt) add(list, "li", say("Saved on: ", "Kaydedilme: ") + summary.exportedAt.slice(0, 10));
      add(box, "p", say("Merge keeps everything from both devices (recommended). Replace overwrites the matching progress on this device with the backup.", "Birleştir, iki cihazdaki her şeyi korur (önerilir). Üzerine Yaz, bu cihazdaki ilgili ilerlemeyi yedekle değiştirir."), "insitu-muted");
      const actions = add(box, "div", null, "insitu-row");
      const apply = mode => {
        if (mode === "replace" && !window.confirm(say("Replace the progress on this device with the backup?", "Bu cihazdaki ilerleme yedekle değiştirilsin mi?"))) return;
        const result = study.applyBundle(api.storage(), bundle, mode, images);
        backupView.parsed = null; backupView.text = "";
        api.reload();
        if (result.ok) note(mode === "replace" ? "Backup restored on this device." : "Backup merged into the progress on this device.", mode === "replace" ? "Yedek bu cihaza geri yüklendi." : "Yedek bu cihazdaki ilerlemeyle birleştirildi.");
        else note("Some data could not be saved in this browser.", "Bazı veriler bu tarayıcıda kaydedilemedi.", "error");
      };
      button(actions, say("Merge", "Birleştir"), () => apply("merge"), "insitu-button insitu-primary");
      button(actions, say("Replace", "Üzerine Yaz"), () => apply("replace"), "insitu-button insitu-danger");
      button(actions, say("Cancel", "Vazgeç"), () => { backupView.parsed = null; api.render(); }, "insitu-button");
    }
  }

  function render(panel, api, name) {
    if (name === "weak") renderWeak(panel, api);
    else if (name === "daily") renderDaily(panel, api);
    else if (name === "backup") renderBackup(panel, api);
  }

  window.DOCUTIS_INSITU_STUDY_UI = Object.freeze({ render });
})();
