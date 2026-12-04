/* In Situ Hunter study views: My Weak Spots, the daily review, exam mode, backup and transfer.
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


  // ---- Offline use --------------------------------------------------------------------
  // The service worker caches every image the moment it is fetched, so "prepare" is just fetching them all once.
  const offlineView = { running: false, done: 0, total: 0, failed: 0, finished: false };
  function renderOffline(panel, api) {
    const { add, button, say, images } = api;
    add(panel, "h3", say("Use Without a Connection", "Çevrimdışı Kullanım"), "insitu-subtitle");
    const bytes = images.reduce((sum, image) => sum + (image.bytes || 0), 0);
    const megabytes = Math.round(bytes / 1048576);
    add(panel, "p", say("Docutis keeps the pages you opened and the images you viewed on this device. To practise somewhere without signal, store every In Situ image now (about " + megabytes + " MB, once, ideally on Wi-Fi). Your progress is saved on the device either way.", "Docutis, açtığın sayfaları ve baktığın görüntüleri bu cihazda tutar. Sinyalsiz bir yerde çalışmak için tüm In Situ görüntülerini şimdi sakla (yaklaşık " + megabytes + " MB, bir kez, mümkünse Wi-Fi ile). İlerlemen her durumda cihazda kaydedilir."), "insitu-muted");
    const controlled = () => typeof navigator !== "undefined" && Boolean(navigator.serviceWorker && navigator.serviceWorker.controller);
    const status = add(panel, "p", "", "insitu-muted", { role: "status", id: "insitu-offline-status" });
    const paint = () => {
      status.textContent = offlineView.running ? say("Storing images: " + offlineView.done + " of " + offlineView.total + "…", "Görüntüler saklanıyor: " + offlineView.total + " görüntüden " + offlineView.done + "…")
        : offlineView.finished ? (offlineView.failed ? say("Stored " + (offlineView.total - offlineView.failed) + " of " + offlineView.total + " images. Some images could not be stored. Check your connection and free storage, then try again.", "Saklanan: " + offlineView.total + " görüntüden " + (offlineView.total - offlineView.failed) + ". Bazı görüntüler kaydedilemedi. Bağlantını ve boş depolama alanını kontrol edip tekrar dene.")
          : say("All " + offlineView.total + " images are stored on this device.", "Tüm " + offlineView.total + " görüntü bu cihazda saklandı."))
        : controlled() ? "" : say("Offline storage starts after the page has been open for a moment. Reload once if this button stays unavailable. It needs a secure (https) address.", "Çevrimdışı saklama, sayfa bir süre açık kaldıktan sonra başlar. Düğme kullanılamıyorsa bir kez yenile. Güvenli (https) adres gerekir.");
    };
    const start = button(panel, say("Store All Images on This Device", "Tüm Görüntüleri Bu Cihaza Sakla"), () => {
      if (offlineView.running) return;
      Object.assign(offlineView, { running: true, done: 0, total: images.length, failed: 0, finished: false });
      start.disabled = true; paint();
      const queue = images.map(image => image.file);
      const worker = async () => {
        while (queue.length) {
          const file = queue.shift();
          try { const response = await fetch(file); if (!response.ok) offlineView.failed += 1; else {
            await response.blob();
            // A successful network response alone does not mean the browser stored it (for example, storage may be full).
            const cached = typeof caches !== "undefined" && await caches.match(new URL(file, window.location.href).href);
            if (!cached) offlineView.failed += 1;
          } } catch (error) { offlineView.failed += 1; }
          offlineView.done += 1; paint();
        }
      };
      Promise.all([worker(), worker(), worker(), worker()]).then(() => { offlineView.running = false; offlineView.finished = true; start.disabled = false; paint(); });
    }, "insitu-button");
    const updateAvailability = () => { start.disabled = !controlled() || offlineView.running; paint(); };
    if (!controlled() && typeof navigator !== "undefined" && navigator.serviceWorker && navigator.serviceWorker.addEventListener) {
      navigator.serviceWorker.addEventListener("controllerchange", updateAvailability, { once: true });
    }
    updateAvailability();
    add(panel, "p", say("Only stored content works offline; external sources still need a connection. Browser cleanup or storage pressure can remove saved files. Keep a separate progress backup.", "Çevrimdışıyken yalnızca kaydedilmiş içerik açılır; dış kaynaklar için internet gerekir. Tarayıcı temizliği veya depolama alanının dolması kayıtları silebilir. İlerlemenin ayrıca yedeğini al."), "insitu-muted");
    paint();
  }

  function renderBackup(panel, api) {
    const { add, button, say, pick, study, images } = api;
    const note = (en, tr, tone) => { backupView.message = pick({ en, tr }); backupView.tone = tone || "ok"; api.view.refocus = "insitu-backup-status"; api.render(); };
    add(panel, "h3", say("Backup and Transfer", "Yedekleme ve Aktarma"), null, { tabindex: "-1", id: "insitu-study-title" });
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

    renderOffline(panel, api);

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
      add(list, "li", say("Exam results: ", "Sınav sonucu: ") + summary.exams);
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

  // ---- Exam mode ----------------------------------------------------------------------
  const examUi = { confirm: false, reportAt: null, timer: null, warned: 0 };
  const clock = seconds => { const total = Math.max(0, Math.round(seconds)); return Math.floor(total / 60) + ":" + String(total % 60).padStart(2, "0"); };
  const remaining = active => Math.max(0, (active.startedAt + active.limitSec * 1000 - Date.now()) / 1000);
  function stopTimer() { if (examUi.timer) { clearInterval(examUi.timer); examUi.timer = null; } }
  const dateText = (at, say) => new Date(at).toLocaleDateString(document.documentElement.lang === "de" ? "de-DE" : say("en-GB", "tr-TR"), { day: "numeric", month: "short", year: "numeric" });

  function finishActive(api) {
    const record = api.getStudy(), active = record.activeExam;
    if (!active) return;
    const at = Math.min(Date.now(), active.startedAt + active.limitSec * 1000);
    const exam = { at, startedAt: active.startedAt, size: active.size, limitSec: active.limitSec, durationSec: Math.round((at - active.startedAt) / 1000), items: active.items.map(item => Object.assign({}, item)) };
    while (record.exams.some(other => other.at === exam.at)) exam.at += 1;
    record.exams.push(exam);
    record.exams.sort((a, b) => a.at - b.at);
    if (record.exams.length > api.study.MAX_EXAMS) record.exams.splice(0, record.exams.length - api.study.MAX_EXAMS);
    record.activeExam = null;
    api.setState(api.study.finishExam(api.getState(), exam, api.images));
    api.saveStudy();
    examUi.reportAt = exam.at; examUi.confirm = false;
  }

  function renderExam(panel, api) {
    stopTimer();
    const record = api.getStudy();
    if (record.activeExam && Date.now() >= record.activeExam.startedAt + record.activeExam.limitSec * 1000) finishActive(api);
    if (examUi.reportAt != null) {
      const exam = record.exams.find(item => item.at === examUi.reportAt);
      if (exam) { renderReport(panel, api, exam); return; }
      examUi.reportAt = null;
    }
    if (record.activeExam) renderRun(panel, api); else renderSetup(panel, api);
  }

  function renderSetup(panel, api) {
    const { add, button, say, pick, percent, study, images } = api;
    const record = api.getStudy();
    add(panel, "h3", say("Exam Mode", "Sınav Modu"), null, { tabindex: "-1", id: "insitu-study-title" });
    add(panel, "p", say("A timed set of dermoscopy images with no feedback until the end, then a full report. Use it to find out where you really stand.", "Süreli bir dermoskopi görüntüsü seti: sonuna kadar geri bildirim yok, sonunda tam bir rapor. Gerçekte nerede olduğunu görmek için kullan."), "insitu-lead");
    const rules = add(panel, "ul", null, "insitu-facts");
    [["Each image asks for one thing: melanoma in situ or another diagnosis, with an optional confidence rating. There is no structure or management step.", "Her görüntüde tek bir şey istenir: melanom in situ ya da diğer tanılar, isteğe bağlı eminlik ile. Yapı ya da yönetim adımı yok."],
      ["Nothing is marked right or wrong until you finish. You can change answers and move between images before that.", "Bitirene kadar hiçbir şey doğru ya da yanlış diye işaretlenmez. O zamana kadar cevapları değiştirebilir ve görüntüler arasında gezebilirsin."],
      ["Images left unanswered count as wrong. The time limit is " + study.EXAM_SECONDS_PER_ITEM + " seconds per image; the exam ends by itself when time is up.", "Cevapsız bırakılan görüntüler yanlış sayılır. Süre görüntü başına " + study.EXAM_SECONDS_PER_ITEM + " saniyedir; süre dolunca sınav kendiliğinden biter."],
      ["The set is balanced and random, not tuned to your weak spots, so exams can be compared with each other. Images from your previous exam are avoided when possible.", "Set dengeli ve rastgeledir, zayıf noktalarına göre ayarlanmaz; böylece sınavlar birbiriyle karşılaştırılabilir. Mümkünse önceki sınavındaki görüntüler seçilmez."],
      ["When you finish, your answers count like ordinary answers: they enter the statistics and move your review boxes. The exam is an educational check, not a validated test.", "Bitirince cevapların olağan cevaplar gibi sayılır: istatistiklere girer ve tekrar kutularını hareket ettirir. Sınav eğitim amaçlı bir kontroldür, doğrulanmış bir test değildir."]]
      .forEach(([en, tr]) => add(rules, "li", say(en, tr)));
    const group = add(panel, "fieldset", null, "insitu-fieldset");
    add(group, "legend", say("Number of images", "Görüntü sayısı"));
    study.EXAM_SIZES.forEach(size => {
      const row = add(group, "div", null, "insitu-field insitu-check");
      const input = add(row, "input", null, null, { type: "radio", name: "insitu-exam-size", id: "insitu-exam-size-" + size, value: String(size) });
      input.checked = record.prefs.examSize === size;
      add(row, "label", size + say(" images · ", " görüntü · ") + clock(study.examLimitSeconds(size)) + say(" minutes", " dakika"), null, { for: "insitu-exam-size-" + size });
      input.addEventListener("change", () => { record.prefs.examSize = size; api.saveStudy(); });
    });
    const row = add(panel, "div", null, "insitu-row");
    button(row, say("Start Exam", "Sınavı Başlat"), () => {
      const previous = record.exams.length ? record.exams[record.exams.length - 1].items.map(item => item.id) : [];
      const size = record.prefs.examSize;
      record.activeExam = { startedAt: Date.now(), size, limitSec: study.examLimitSeconds(size), items: study.buildExam(images, size, null, previous), index: 0 };
      examUi.reportAt = null; examUi.confirm = false; examUi.warned = 0;
      api.saveStudy(); api.view.refocus = "insitu-exam-question"; api.render();
    }, "insitu-button insitu-primary");
    renderHistory(panel, api);
  }

  function renderHistory(panel, api) {
    const { add, button, say, percent, study, images } = api;
    const record = api.getStudy();
    add(panel, "h3", say("Past Exams", "Geçmiş Sınavlar"), "insitu-subtitle");
    if (!record.exams.length) { add(panel, "p", say("No exams yet.", "Henüz sınav yok."), "insitu-muted"); return; }
    const table = add(panel, "table", null, "insitu-table");
    const head = add(add(table, "thead"), "tr");
    [say("Date", "Tarih"), say("Images", "Görüntü"), say("Correct", "Doğru"), say("Sensitivity", "Duyarlılık"), say("Specificity", "Özgüllük"), say("Change", "Değişim"), ""].forEach(text => add(head, "th", text || say("Report", "Rapor"), null, { scope: "col" }));
    const body = add(table, "tbody");
    study.compareExams(record.exams, images).slice(0, 8).forEach(entry => {
      const tr = add(body, "tr");
      add(tr, "th", dateText(entry.exam.at, say), null, { scope: "row" });
      add(tr, "td", String(entry.score.total));
      add(tr, "td", entry.score.correct + say(" of ", " / ") + entry.score.total + " (" + percent(entry.score.accuracy) + ")");
      add(tr, "td", entry.score.sensitivity == null ? "–" : percent(entry.score.sensitivity));
      add(tr, "td", entry.score.specificity == null ? "–" : percent(entry.score.specificity));
      add(tr, "td", entry.delta == null ? "–" : (entry.delta >= 0 ? "+" : "") + entry.delta + say(" pts", " puan") + (entry.sameSize ? "" : "*"));
      const cell = add(tr, "td");
      button(cell, say("Open Report", "Raporu Aç"), () => { examUi.reportAt = entry.exam.at; api.view.refocus = "insitu-study-title"; api.render(); }, "insitu-button");
    });
    add(panel, "p", say("Change is the difference in accuracy from the exam before it. * Exams of different length are not directly comparable. Differences of a few points are within chance.", "Değişim, bir önceki sınava göre doğruluk farkıdır. * Farklı uzunluktaki sınavlar doğrudan karşılaştırılamaz. Birkaç puanlık farklar şans sınırları içindedir."), "insitu-muted");
  }

  function renderRun(panel, api) {
    const { add, button, say, pick, study } = api;
    const record = api.getStudy(), active = record.activeExam;
    const index = Math.max(0, Math.min(active.items.length - 1, active.index || 0));
    const item = active.items[index], image = api.byId.get(item.id);
    const answered = active.items.filter(entry => entry.answer).length;
    const bar = add(panel, "div", null, "insitu-queue-bar insitu-exam-bar");
    add(bar, "p", say("Question ", "Soru ") + (index + 1) + " / " + active.items.length + " · " + say("answered ", "cevaplanan ") + answered, "insitu-queue-title");
    const timer = add(bar, "p", null, "insitu-queue-title", { role: "timer", "aria-live": "off", id: "insitu-exam-timer" });
    const warning = add(panel, "p", "", "insitu-muted", { role: "status", id: "insitu-exam-warning" });
    const paint = () => {
      const left = remaining(active);
      timer.textContent = say("Time left ", "Kalan süre ") + clock(left);
      if (left <= 0) { stopTimer(); finishActive(api); api.view.refocus = "insitu-study-title"; api.render(); return; }
      if (left <= 60 && examUi.warned < 2) { examUi.warned = 2; warning.textContent = say("Last minute.", "Son bir dakika."); }
      else if (left <= 300 && examUi.warned < 1) { examUi.warned = 1; warning.textContent = say("Five minutes left.", "Beş dakika kaldı."); }
    };
    paint();
    examUi.timer = setInterval(() => { if (!document.getElementById("insitu-exam-timer")) { stopTimer(); return; } paint(); }, 1000);

    const stage = add(panel, "div", null, "insitu-stage");
    api.figure(stage, image, true);
    const side = add(stage, "div", null, "insitu-question");
    add(side, "h3", say("Which Diagnosis Group?", "Hangi Tanı Grubu?"), null, { tabindex: "-1", id: "insitu-exam-question" });
    add(side, "p", say("Exam: no feedback until you finish.", "Sınav: bitirene kadar geri bildirim yok."), "insitu-muted");
    const save = () => { api.saveStudy(); };
    const group = add(side, "div", null, "insitu-classifications", { role: "group", "aria-label": say("Diagnosis group", "Tanı grubu") });
    [["in_situ", say("Melanoma in situ", "Melanom in situ")], ["benign", say("Other diagnoses (nevi, keratoses, lentigines)", "Diğer tanılar (nevüsler, keratozlar, lentigolar)")]].forEach(([key, label]) => {
      const b = button(group, label, () => { item.answer = item.answer === key ? null : key; if (!item.answer) item.confidence = null; save(); api.view.refocus = "insitu-exam-" + key; api.render(); }, "insitu-button insitu-classification");
      b.id = "insitu-exam-" + key; b.dataset.classification = key; b.setAttribute("aria-pressed", String(item.answer === key));
    });
    const sure = add(side, "div", null, "insitu-confidence", { role: "group", "aria-labelledby": "insitu-confidence-label" });
    add(sure, "span", pick(api.data.quiz.confidence.prompt), "insitu-confidence-label", { id: "insitu-confidence-label" });
    api.engine.CONFIDENCE.forEach(level => {
      const b = button(sure, pick(api.data.quiz.confidence[level]), () => { if (!item.answer) return; item.confidence = item.confidence === level ? null : level; save(); api.view.refocus = "insitu-exam-" + level; api.render(); }, "insitu-button insitu-toggle" + (item.confidence === level ? " insitu-active" : ""));
      b.id = "insitu-exam-" + level; b.setAttribute("aria-pressed", String(item.confidence === level)); if (!item.answer) b.disabled = true;
    });
    const move = add(side, "div", null, "insitu-row");
    const go = delta => () => { active.index = index + delta; examUi.confirm = false; save(); api.view.refocus = "insitu-exam-question"; api.render(); };
    const previous = button(move, say("Previous", "Önceki"), go(-1), "insitu-button"); if (index === 0) previous.disabled = true;
    const following = button(move, say("Next", "Sonraki"), go(1), "insitu-button insitu-primary"); if (index === active.items.length - 1) following.disabled = true;

    add(panel, "h4", say("All Questions", "Tüm Sorular"), "insitu-exam-nav-title");
    const nav = add(panel, "div", null, "insitu-exam-nav", { role: "group", "aria-label": say("Questions", "Sorular") });
    active.items.forEach((entry, position) => {
      const b = button(nav, String(position + 1), () => { active.index = position; examUi.confirm = false; api.saveStudy(); api.view.refocus = "insitu-exam-question"; api.render(); }, "insitu-button insitu-exam-jump" + (entry.answer ? " insitu-answered" : ""));
      b.setAttribute("aria-label", say("Question ", "Soru ") + (position + 1) + ", " + (entry.answer ? say("answered", "cevaplandı") : say("not answered", "cevaplanmadı")));
      if (position === index) b.setAttribute("aria-current", "step");
    });

    const finish = add(panel, "div", null, "insitu-exam-finish");
    if (!examUi.confirm) {
      button(finish, say("Finish Exam", "Sınavı Bitir"), () => { examUi.confirm = true; api.view.refocus = "insitu-exam-confirm"; api.render(); }, "insitu-button");
    } else {
      const left = active.items.length - answered;
      const box = add(finish, "div", null, "insitu-callout", { id: "insitu-exam-confirm", tabindex: "-1", role: "group", "aria-label": say("Finish the exam?", "Sınav bitirilsin mi?") });
      add(box, "p", left ? say(left + (left === 1 ? " image is" : " images are") + " not answered and will count as wrong. Finish the exam now?", left + " görüntü cevapsız ve yanlış sayılacak. Sınav şimdi bitirilsin mi?") : say("All images are answered. Finish the exam now?", "Tüm görüntüler cevaplandı. Sınav şimdi bitirilsin mi?"));
      const actions = add(box, "div", null, "insitu-row");
      button(actions, say("Yes, Show My Report", "Evet, Raporu Göster"), () => { stopTimer(); finishActive(api); api.view.refocus = "insitu-study-title"; api.render(); }, "insitu-button insitu-primary");
      button(actions, say("Keep Working", "Devam Et"), () => { examUi.confirm = false; api.view.refocus = "insitu-exam-question"; api.render(); }, "insitu-button");
    }
    const discard = add(panel, "p", null, "insitu-muted");
    button(discard, say("Discard This Exam", "Bu Sınavı Bırak"), () => {
      if (!window.confirm(say("Discard this exam without a result?", "Bu sınav sonuç olmadan bırakılsın mı?"))) return;
      stopTimer(); record.activeExam = null; examUi.confirm = false; api.saveStudy(); api.view.refocus = "insitu-study-title"; api.render();
    }, "insitu-button insitu-danger");
  }

  function renderReport(panel, api, exam) {
    const { add, button, say, pick, percent, study, images, data, notes } = api;
    const record = api.getStudy();
    const score = study.scoreExam(exam, images);
    const compare = study.compareExams(record.exams, images);
    const mine = compare.find(entry => entry.exam.at === exam.at);
    add(panel, "h3", say("Exam Report", "Sınav Raporu"), null, { tabindex: "-1", id: "insitu-study-title" });
    add(panel, "p", dateText(exam.at, say) + " · " + score.total + say(" images · time used ", " görüntü · kullanılan süre ") + clock(exam.durationSec) + " / " + clock(exam.limitSec), "insitu-muted");
    add(panel, "p", say("Correct: " + score.correct + " of " + score.total + " (" + percent(score.accuracy) + ")" + (score.unanswered ? ". " + score.unanswered + " not answered, counted as wrong." : "."), "Doğru: " + score.total + " görüntüden " + score.correct + " (" + percent(score.accuracy) + ")" + (score.unanswered ? ". " + score.unanswered + " cevapsız, yanlış sayıldı." : ".")), "insitu-callout", { role: "status" });
    const grid = add(panel, "div", null, "insitu-stats");
    const block = (label, hits, total, rate, ci, word) => {
      const box = add(grid, "div", null, "insitu-stat");
      add(box, "p", label, "insitu-stat-label");
      add(box, "p", total ? percent(rate) : "–", "insitu-stat-value");
      add(box, "p", total ? hits + say(" of ", " / ") + total + " " + word + (ci ? " · " + say("95% CI ", "%95 GA ") + percent(ci.low) + "–" + percent(ci.high) : "") : say("No images", "Görüntü yok"), "insitu-muted");
    };
    block(say("Sensitivity for in situ", "In situ için duyarlılık"), score.tp, score.tp + score.fn, score.sensitivity, score.sensitivityCI, say("in situ images called in situ", "in situ görüntü in situ olarak işaretlendi"));
    block(say("Specificity", "Özgüllük"), score.tn, score.tn + score.fp, score.specificity, score.specificityCI, say("other-diagnosis images classified as other", "diğer tanılı görüntü diğer olarak işaretlendi"));
    add(panel, "p", say("Sensitivity and specificity use the answered images only. With so few images the intervals are wide, so compare trends over several exams rather than single numbers.", "Duyarlılık ve özgüllük yalnızca cevaplanan görüntülerle hesaplanır. Bu kadar az görüntüyle aralıklar geniştir; tek sayılar yerine birkaç sınavdaki gidişi karşılaştır."), "insitu-muted");

    add(panel, "h3", say("Confidence in This Exam", "Bu Sınavda Eminlik"), "insitu-subtitle");
    const cal = add(panel, "ul", null, "insitu-facts");
    [["sure", say("When sure: ", "Emin olduğunda: ")], ["unsure", say("When unsure: ", "Emin olmadığında: ")]].forEach(([level, label]) => {
      const bucket = score.calibration[level];
      add(cal, "li", label + (bucket.n ? bucket.ok + say(" of ", " / ") + bucket.n + say(" correct", " doğru") : "–"));
    });

    add(panel, "h3", say("Compared With Earlier Exams", "Önceki Sınavlarla Karşılaştırma"), "insitu-subtitle");
    const previousEntry = compare[compare.indexOf(mine) + 1];
    if (!previousEntry) add(panel, "p", say("This is your first exam. Later reports compare with it.", "Bu ilk sınavın. Sonraki raporlar bununla karşılaştırır."), "insitu-muted");
    else {
      const delta = mine.delta;
      add(panel, "p", say("Accuracy against the exam before: " + percent(previousEntry.score.accuracy) + " then, " + percent(score.accuracy) + " now (" + (delta >= 0 ? "+" : "") + delta + " points)" + (mine.sameSize ? "." : ". The exams differ in length, so treat this loosely."), "Önceki sınava göre doğruluk: o zaman " + percent(previousEntry.score.accuracy) + ", şimdi " + percent(score.accuracy) + " (" + (delta >= 0 ? "+" : "") + delta + " puan)" + (mine.sameSize ? "." : ". Sınavların uzunluğu farklı, bu yüzden gevşek yorumla.")), "insitu-callout");
      if (previousEntry.score.sensitivity != null && score.sensitivity != null) add(panel, "p", say("Sensitivity for in situ: " + percent(previousEntry.score.sensitivity) + " then, " + percent(score.sensitivity) + " now. Specificity: " + (previousEntry.score.specificity == null || score.specificity == null ? "–" : percent(previousEntry.score.specificity) + " then, " + percent(score.specificity) + " now") + ".", "In situ için duyarlılık: o zaman " + percent(previousEntry.score.sensitivity) + ", şimdi " + percent(score.sensitivity) + ". Özgüllük: " + (previousEntry.score.specificity == null || score.specificity == null ? "–" : "o zaman " + percent(previousEntry.score.specificity) + ", şimdi " + percent(score.specificity)) + "."), "insitu-muted");
    }

    add(panel, "h3", say("Missed In Situ Images", "Kaçırılan In Situ Görüntüleri"), "insitu-subtitle");
    if (!score.missedInSitu.length) add(panel, "p", say("No melanoma in situ was missed in this exam.", "Bu sınavda kaçırılan melanom in situ yok."), "insitu-muted");
    const list = add(panel, "ul", null, "insitu-missed");
    score.missedInSitu.forEach(row => {
      const li = add(list, "li");
      add(li, "img", null, null, { src: row.image.file, width: row.image.width, height: row.image.height, loading: "lazy", decoding: "async", alt: say("Dermoscopy image ", "Dermoskopi görüntüsü ") + row.image.id });
      const text = add(li, "div");
      add(text, "strong", pick(row.image.diagnosis));
      add(text, "p", (row.status === "unanswered" ? say("not answered", "cevapsız") : say("you answered: other diagnoses", "cevabın: diğer tanılar")) + " · " + pick(row.image.site), "insitu-muted");
      add(text, "p", row.image.id + " · " + row.image.license.name + (row.image.license.verified ? "" : "*"), "insitu-muted");
      button(text, say("Practise This Image", "Bu Görüntüyü Çalış"), () => api.startQueue("exam", { en: "Exam Review", tr: "Sınav Tekrarı" }, [{ id: row.image.id, retry: false }], "exam"), "insitu-button");
    });
    if (score.missedInSitu.some(row => !row.image.license.verified)) add(panel, "p", say("* ISIC lists these images as CC-BY without a version number. Docutis reads this as CC BY 4.0. This still needs a human check.", "* ISIC bu görüntüleri sürüm numarası olmadan CC-BY olarak listeler. Docutis bunu CC BY 4.0 olarak okur. Bunun bir kişi tarafından doğrulanması gerekir."), "insitu-muted");

    add(panel, "h3", say("By Diagnosis Group", "Tanı Grubuna Göre"), "insitu-subtitle");
    const table = add(panel, "table", null, "insitu-table");
    const head = add(add(table, "thead"), "tr");
    [say("Group", "Grup"), say("Correct", "Doğru")].forEach(text => add(head, "th", text, null, { scope: "col" }));
    const body = add(table, "tbody");
    score.groups.forEach(group => {
      const tr = add(body, "tr");
      const names = notes.vocabulary.subtypes[group.key];
      add(tr, "th", (names ? pick(names) : group.key) + " · " + (group.cls === "in_situ" ? "in situ" : say("other diagnosis", "diğer tanı")), null, { scope: "row" });
      add(tr, "td", group.ok + say(" of ", " / ") + group.n + (group.unanswered ? " (" + group.unanswered + say(" not answered", " cevapsız") + ")" : ""));
    });

    const all = add(panel, "details", null, "insitu-source-list");
    add(all, "summary", say("Every Image of This Exam", "Bu Sınavın Tüm Görüntüleri"));
    const items = add(all, "ul", null, "insitu-missed");
    score.rows.forEach((row, position) => {
      const li = add(items, "li");
      add(li, "img", null, null, { src: row.image.file, width: row.image.width, height: row.image.height, loading: "lazy", decoding: "async", alt: say("Dermoscopy image ", "Dermoskopi görüntüsü ") + row.image.id });
      const text = add(li, "div");
      add(text, "strong", (position + 1) + ". " + (row.status === "correct" ? say("Correct", "Doğru") : row.status === "wrong" ? say("Wrong", "Yanlış") : say("Not answered", "Cevapsız")));
      add(text, "p", pick(row.image.diagnosis) + " · " + (row.image.cls === "in_situ" ? "in situ" : say("other diagnosis", "diğer tanı")), "insitu-muted");
      add(text, "p", row.answer ? say("You answered: ", "Cevabın: ") + (row.answer === "in_situ" ? "in situ" : say("other diagnoses", "diğer tanılar")) + (row.confidence ? " · " + pick(data.quiz.confidence.names[row.confidence]) : "") : say("No answer", "Cevap yok"), "insitu-muted");
    });

    const actions = add(panel, "div", null, "insitu-row");
    if (score.wrong.length) button(actions, say("Study My Mistakes", "Yanlışlarımı Çalış"), () => api.startQueue("exam", { en: "Exam Review", tr: "Sınav Tekrarı" }, study.entriesOf(study.shuffle(score.wrong.map(row => row.image.id), null)), "exam"), "insitu-button insitu-primary");
    button(actions, say("New Exam", "Yeni Sınav"), () => { examUi.reportAt = null; api.view.refocus = "insitu-study-title"; api.render(); }, "insitu-button");
  }

  function render(panel, api, name) {
    if (name !== "exam") stopTimer();
    if (name === "exam") renderExam(panel, api);
    else if (name === "weak") renderWeak(panel, api);
    else if (name === "daily") renderDaily(panel, api);
    else if (name === "backup") renderBackup(panel, api);
  }

  window.DOCUTIS_INSITU_STUDY_UI = Object.freeze({ render });
})();
