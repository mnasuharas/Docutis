import { refreshCurrency, answered, answers, blockers, blank, checksFor, current, decide, edit, empty, exportPacket, progress, restore, select, status, verdicts, wordDiff } from './model.mjs'

const data = JSON.parse(document.getElementById('data').textContent)
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-') }
refreshCurrency(data, today())
const words = {
  expired: ['Abgelaufen am', 'Süresi doldu', 'Expired on'],
  title: ['Prüfplatz Sprechstunde', 'Sprechstunde inceleme', 'Sprechstunde review'],
  notice: ['KI-Entwurf. Nichts ist ärztlich freigegeben. Ihre Eingaben bleiben auf diesem Gerät.', 'Yapay zekâ taslağı. Hiçbir içerik hekim onaylı değil. Girdikleriniz bu cihazda kalır.', 'AI draft. Nothing is clinically approved. Your entries stay on this device.'],
  start: ['Start', 'Başlangıç', 'Start'], decide: ['Entscheiden', 'Kararlar', 'Decide'], content: ['Inhalte', 'İçerik', 'Content'], course: ['Verlauf', 'İzlem', 'Follow-up'], sources: ['Quellen', 'Kaynaklar', 'Sources'],
  openMedical: ['ärztliche Entscheidungen offen', 'hekim kararı bekliyor', 'medical decisions open'], begin: ['Mit den Entscheidungen beginnen', 'Kararlarla başla', 'Start with the decisions'], next: ['Nächster offener Inhalt', 'Sıradaki açık içerik', 'Next open item'],
  reviewed: ['Inhalte geprüft', 'içerik incelendi', 'items reviewed'], expiring: ['Leitlinien laufen ab', 'Süresi dolan kılavuzlar', 'Guidelines expiring'], readiness: ['Stand', 'Durum', 'Readiness'],
  topic: ['Thema', 'Konu', 'Topic'], filter: ['Filter', 'Filtrele', 'Filter'], urgency: ['Dringlichkeit', 'Öncelik', 'Urgency'], kind: ['Art', 'Tür', 'Type'], all: ['alle', 'tümü', 'all'], search: ['Suchen', 'Ara', 'Search'], missing: ['Nur mit fehlenden Angaben', 'Yalnızca bilgisi eksik olanlar', 'Missing information only'], unseen: ['Nur noch offene', 'Yalnızca açık olanlar', 'Open only'], none: ['Keine Treffer', 'Sonuç yok', 'No matches'],
  back: ['Liste', 'Liste', 'List'], prev: ['Zurück', 'Önceki', 'Previous'], forward: ['Weiter', 'Sonraki', 'Next'],
  doubts: ['Unsicher oder offen', 'Belirsiz veya açık', 'Uncertain or open'], changed: ['Was korrigiert wurde', 'Neler düzeltildi', 'What was corrected'], before: ['Vorher', 'Önce', 'Before'], now: ['Jetzt', 'Şimdi', 'Now'], added: ['Neu', 'Yeni', 'New'],
  text: ['Vollständiger Text', 'Metnin tamamı', 'Full text'], three: ['Alle drei Sprachen zeigen', 'Üç dili birlikte göster', 'Show all three languages'], evidence: ['Belege', 'Kanıtlar', 'Evidence'], locators: ['Fundstellen je Quelle', 'Kaynaklara göre yerler', 'Places in each source'],
  facts: ['Angaben der Publikation', 'Yayındaki bilgiler', 'Published facts'], factsLang: ['Die Einzelangaben stehen in der Sprache der Publikation.', 'Ayrıntılar yayının dilinde verilmiştir.', 'Details are given in the language of the publication.'], images: ['Bild und Rechte', 'Görsel ve haklar', 'Image and rights'], check: ['Ihre Prüfung', 'İncelemeniz', 'Your review'],
  firstCheck: ['Zuerst prüfen', 'Önce kontrol edin', 'Check first'], conflict: ['Widerspruch in der Quelle, beide Angaben erhalten', 'Kaynakta çelişki, iki bilgi de korundu', 'Conflict in the source, both versions kept'],
  ok: ['In Ordnung', 'Uygun', 'Fine'], correction: ['Korrektur', 'Düzeltme', 'Correct'], corrections: ['Nötige Korrekturen', 'Gereken düzeltmeler', 'Corrections needed'], notes: ['Notiz', 'Not', 'Note'], verdict: ['Ergebnis festhalten', 'Sonucu kaydet', 'Record the result'], date: ['Prüfdatum', 'İnceleme tarihi', 'Review date'], clear: ['Ergebnis löschen', 'Sonucu sil', 'Clear result'],
  outdated: ['Der Inhalt hat sich seit Ihrer Prüfung geändert. Bitte erneut prüfen.', 'İçerik incelemenizden sonra değişti. Lütfen yeniden inceleyin.', 'The content changed after your review. Please review again.'],
  saved: ['Auf diesem Gerät gespeichert', 'Bu cihaza kaydedildi', 'Saved on this device'], unsaved: ['Speichern ist hier nicht möglich. Bitte vor dem Schließen weitergeben.', 'Burada kaydedilemiyor. Kapatmadan önce paylaşın.', 'Saving is not possible here. Export before closing.'],
  exportTitle: ['Ergebnis weitergeben', 'Sonucu paylaş', 'Share the result'], name: ['Name', 'Ad soyad', 'Name'], role: ['Berufliche Rolle', 'Mesleki unvan', 'Professional role'], download: ['Datei speichern', 'Dosyayı kaydet', 'Save file'], copy: ['Text kopieren', 'Metni kopyala', 'Copy text'], copied: ['Kopiert', 'Kopyalandı', 'Copied'], importTitle: ['Gespeicherten Stand laden', 'Kayıtlı durumu yükle', 'Load a saved state'], load: ['Laden', 'Yükle', 'Load'], replace: ['Der jetzige Stand wird ersetzt. Fortfahren?', 'Şimdiki durumun yerine geçecek. Devam edilsin mi?', 'This replaces the current state. Continue?'], needName: ['Bitte Name und Rolle eintragen.', 'Lütfen ad ve unvan girin.', 'Please enter name and role.'], badFile: ['Diese Datei passt nicht zum Prüfplatz.', 'Bu dosya inceleme ekranıyla uyumlu değil.', 'This file does not match the review page.'],
  licence: ['Lizenz', 'Lisans', 'Licence'], consent: ['Einwilligung', 'Onam', 'Consent'], privacy: ['Privatsphäre', 'Mahremiyet', 'Privacy'], noImage: ['Bild hier nicht verfügbar. Bitte in der Quelle ansehen.', 'Görsel burada açılamıyor. Lütfen kaynakta bakın.', 'Image not available here. Please view it in the source.'], held: ['Bild wird nicht gezeigt, solange die Einwilligung offen ist.', 'Onam netleşene kadar görsel gösterilmez.', 'The image is not shown while consent is open.'], source: ['Quelle öffnen', 'Kaynağı aç', 'Open source'], validTo: ['gültig bis', 'geçerlilik', 'valid until'], noDate: ['ohne Ablaufdatum', 'bitiş tarihi yok', 'no expiry date'], abstract: ['nur Abstract gelesen', 'yalnızca özet okundu', 'abstract only'], textOnly: ['nur Text', 'yalnızca metin', 'text only'], imagesPossible: ['Bilder möglich', 'görsel mümkün', 'images possible'], help: ['Tastatur: J und K blättern, G Start, D Entscheidungen, I Inhalte, L Sprache', 'Klavye: J ve K ile gezin, G başlangıç, D kararlar, I içerik, L dil', 'Keyboard: J and K to move, G start, D decisions, I content, L language'], notCited: ['Geprüft, aber nicht zitiert', 'İncelendi, kaynak gösterilmedi', 'Checked but not cited'], proposal: ['Vorschlag der KI, sortiert nach Häufigkeit in der Praxis, Verlauf und Privatsphäre.', 'Yapay zekâ önerisi. Poliklinikteki sıklık, izlem ve mahremiyete göre sıralandı.', 'AI proposal, ordered by frequency in practice, follow-up and privacy.'], concerns: ['Betrifft', 'İlgili içerik', 'Concerns']
}
const enums = {
  READY_FOR_PHYSICIAN_REVIEW: ['Bereit zur Prüfung', 'İncelemeye hazır', 'Ready for review'], NEEDS_CLINICAL_DECISION: ['Entscheidung nötig', 'Karar gerekli', 'Decision needed'], NEEDS_SOURCE_VERIFICATION: ['Quelle prüfen', 'Kaynak doğrulanmalı', 'Verify source'], BLOCKED_MEDIA: ['Bild gesperrt', 'Görsel kilitli', 'Image blocked'], BLOCKED_SAFETY: ['Sicherheit: gesperrt', 'Güvenlik nedeniyle kilitli', 'Blocked for safety'], AUTOMATED_CHECKS_PASSED: ['Automatisch geprüft', 'Otomatik denetlendi', 'Automated checks passed'],
  high: ['hoch', 'yüksek', 'high'], medium: ['mittel', 'orta', 'medium'], low: ['niedrig', 'düşük', 'low'], simulation: ['Simulation', 'Simülasyon', 'Simulation'], 'real-case': ['Publizierter Fall', 'Yayımlanmış vaka', 'Published case'], 'blocked-case': ['Gesperrter Fall', 'Kilitli vaka', 'Blocked case'],
  clinical: ['Medizinischer Inhalt', 'Tıbbi içerik', 'Clinical content'], 'language-de': ['Deutsch', 'Almanca', 'German'], 'language-tr': ['Türkisch', 'Türkçe', 'Turkish'], 'language-en': ['Englisch', 'İngilizce', 'English'], evidence: ['Belege', 'Kanıtlar', 'Evidence'], image: ['Bild, Rechte, Privatsphäre', 'Görsel, haklar, mahremiyet', 'Image, rights, privacy'],
  approved: ['In Ordnung', 'Uygun', 'Approved'], approved_with_minor_corrections: ['In Ordnung mit kleiner Anmerkung', 'Küçük notla uygun', 'Approved with a minor note'], changes_requested: ['Änderung nötig', 'Değişiklik gerekli', 'Changes requested'],
  established: ['Etablierte Empfehlung', 'Yerleşik öneri', 'Established'], alternative: ['Vertretbare Alternative', 'Makul seçenek', 'Reasonable alternative'], conditional: ['Bedingt', 'Koşullu', 'Conditional'], 'insufficient-evidence': ['Evidenz unzureichend', 'Kanıt yetersiz', 'Insufficient evidence'], unsafe: ['Sicherheitsrisiko', 'Güvenlik riski', 'Unsafe option'], 'insufficient-information': ['Angaben fehlen', 'Bilgi eksik', 'Information missing'],
  rights: ['Rechte', 'Haklar', 'Rights'], teaching: ['Didaktik', 'Eğitim', 'Teaching'], medical: ['Medizinisch', 'Tıbbi', 'Medical'], done: ['geprüft', 'incelendi', 'reviewed'], started: ['begonnen', 'başlandı', 'started'], outdated: ['veraltet', 'güncel değil', 'outdated'], open: ['offen', 'açık', 'open'],
  'images-named': ['nennt Bilder', 'görselleri belirtiyor', 'mentions images'], 'images-not-named': ['nennt keine Bilder', 'görselleri belirtmiyor', 'does not mention images'], 'obtained-or-waived': ['nur „erteilt oder entfallen“', 'yalnızca “alındı veya muaf tutuldu”', 'only “obtained or waived”'], 'photographs-only': ['nur für die Aufnahme', 'yalnızca fotoğraf çekimi için', 'for taking photographs only'], 'study-only': ['nur für die Studie', 'yalnızca çalışma için', 'for the study only'], none: ['kein Satz gefunden', 'cümle bulunamadı', 'no statement found'],
  'partial-face': ['Teilgesicht', 'kısmi yüz', 'partial face'], mouth: ['Mund', 'ağız', 'mouth'], 'sensitive-site': ['sensible Region', 'hassas bölge', 'sensitive site'], minor: ['minderjährig', 'reşit değil', 'minor'], bystander: ['weitere Person', 'başka kişi', 'other person'], 'author-marks': ['eingedruckte Pfeile', 'basılı oklar', 'printed arrows'], 'panel-letters': ['Bildbuchstabe', 'panel harfi', 'panel letter'], background: ['Hintergrund', 'arka plan', 'background'], 'joined-photographs': ['zwei Fotos verbunden', 'iki fotoğraf birleşik', 'two photographs joined'],
  observed: ['Befunde und Angaben', 'Bulgular', 'Findings'], sourceInterpretations: ['Deutung der Autoren', 'Yazarların yorumu', 'Authors’ interpretation'], differentials: ['Differenzialdiagnosen', 'Ayırıcı tanılar', 'Differential diagnoses'], management: ['Vorgehen in der Publikation', 'Yayındaki yaklaşım', 'Published management'], timepoints: ['Verlauf', 'Seyir', 'Course'], limitations: ['Grenzen', 'Kısıtlar', 'Limitations'], educationalPossibilities: ['Lehrideen der KI', 'Yapay zekâ eğitim önerileri', 'AI teaching ideas'],
  'all-checks': ['Erst alle Punkte mit „In Ordnung“ prüfen.', 'Önce tüm maddeleri “Uygun” olarak işaretleyin.', 'Mark every check as fine first.'], 'open-correction': ['Es sind noch Korrekturen eingetragen.', 'Hâlâ yazılı düzeltme var.', 'Corrections are still entered.'], 'correction-text': ['Bitte die Korrektur beschreiben.', 'Lütfen düzeltmeyi yazın.', 'Please describe the correction.'], note: ['Bitte eine Notiz eintragen.', 'Lütfen bir not yazın.', 'Please add a note.'], date: ['Bitte das Prüfdatum eintragen.', 'Lütfen inceleme tarihini girin.', 'Please enter the review date.'], blocked: ['Freigabe gesperrt. Bitte zuerst den Prüfbedarf klären.', 'Onay kilitli. Önce açık inceleme gerekçesini giderin.', 'Approval is locked until the review issue is resolved.'],
  'acne-rosacea': ['Akne und Rosazea', 'Akne ve rozase', 'Acne and rosacea'], 'eczema-contact': ['Ekzem', 'Egzama', 'Eczema'], infections: ['Infektionen', 'Enfeksiyonlar', 'Infections'], 'psoriasis-inflammatory': ['Entzündlich', 'İnflamatuvar', 'Inflammatory'], hair: ['Haare', 'Saç', 'Hair'], nail: ['Nägel', 'Tırnak', 'Nails'], 'urticaria-allergy': ['Urtikaria und Allergie', 'Ürtiker ve alerji', 'Urticaria and allergy'], emergency: ['Notfälle', 'Acil', 'Emergencies'], 'dermato-oncology': ['Onkologie', 'Onkoloji', 'Oncology'], pediatric: ['Kinder', 'Çocuk', 'Paediatric']
}
const parts = { patient: ['Vorstellung', 'Başvuru', 'Presentation'], opening: ['Vorstellung', 'Başvuru', 'Presentation'], history: ['Anamnese', 'Öykü', 'History'], meds: ['Arzneimittel', 'İlaçlar', 'Medicines'], exam: ['Untersuchung', 'Muayene', 'Examination'], tests: ['Diagnostik', 'Tetkik', 'Investigations'],
  steps: ['Entscheidungen', 'Kararlar', 'Decisions'], followup: ['Verlauf', 'İzlem', 'Follow-up'], report: ['Besprechung', 'Değerlendirme', 'Discussion'], gaps: ['Offene Punkte', 'Açık noktalar', 'Open points'],
  who: ['Person', 'Kişi', 'Person'], visit: ['Anlass', 'Başvuru nedeni', 'Reason'], question: ['Frage', 'Soru', 'Question'], answer: ['Antwort', 'Yanıt', 'Answer'], note: ['Akteneintrag', 'Dosya kaydı', 'Record entry'], why: ['Begründung', 'Gerekçe', 'Reasoning'], name: ['Name', 'Ad', 'Name'], rows: ['Angabe', 'Bilgi', 'Detail'],
  label: ['Bezeichnung', 'Ad', 'Label'], findings: ['Befund', 'Bulgu', 'Finding'], result: ['Ergebnis', 'Sonuç', 'Result'], prompt: ['Aufgabe', 'Görev', 'Task'], options: ['Wahl', 'Seçenek', 'Choice'], adjust: ['Unter Bedingung', 'Koşula bağlı', 'Under a condition'], when: ['Zeitpunkt', 'Zaman', 'Time'], scenes: ['Szene', 'Sahne', 'Scene'], text: ['Text', 'Metin', 'Text'],
  objective: ['Lernziel', 'Öğrenme hedefi', 'Objective'], second: ['Zweites Ziel', 'İkinci hedef', 'Second objective'], takeaway: ['Kernaussage', 'Ana mesaj', 'Takeaway'], summary: ['Zusammenfassung', 'Özet', 'Summary'], diagnosis: ['Arbeitsdiagnose', 'Çalışma tanısı', 'Working diagnosis'], differentials: ['Differenzialdiagnose', 'Ayırıcı tanı', 'Differential'], medication: ['Medikation', 'İlaç tedavisi', 'Medication'], safety: ['Sicherheit', 'Güvenlik', 'Safety'], changes: ['Was die Entscheidung ändern würde', 'Kararı ne değiştirirdi', 'What would change the decision'], reconsider: ['Hinweis zum Denken', 'Düşünme notu', 'Note on reasoning'], detail: ['Facharztniveau', 'Uzmanlık düzeyi', 'Specialist level'] }
const marks = { supported: ['gut begründet', 'iyi gerekçeli', 'well supported'], alternative: ['vertretbare Alternative', 'makul seçenek', 'reasonable alternative'], conditional: ['nur mit weiteren Angaben', 'ek bilgiyle', 'with more information'], incomplete: ['unvollständig', 'eksik', 'incomplete'], unnecessary: ['nicht erforderlich', 'gereksiz', 'unnecessary'], unsafe: ['potenziell unsicher', 'güvenli olmayabilir', 'potentially unsafe'],
  guideline: ['laut Quelle', 'kaynağa göre', 'stated by source'], consensus: ['Expertenkonsens', 'uzman görüş birliği', 'expert consensus'], interpretation: ['didaktische Einordnung', 'eğitsel yorum', 'teaching interpretation'], open: ['offen', 'açık', 'open'], condition: ['bedingte Aussage', 'koşullu ifade', 'conditional statement'] }
const langs = ['de', 'tr', 'en'], storageKey = 'docutis.sprechstunde.review', viewKey = 'docutis.sprechstunde.view'
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } }
const view = { lang: 'tr', page: 'start', id: null, filters: {}, three: false, ...read(viewKey, {}) }
let state = { ...empty(), ...read(storageKey, {}) }, writable = true, message = ''

const pick = row => row?.[langs.indexOf(view.lang)] ?? ''
const w = key => pick(words[key]), name = key => pick(enums[key]) || key, L = value => value?.[view.lang] ?? ''
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag)
  for (const [k, v] of Object.entries(attrs ?? {})) {
    if (v === null || v === undefined || v === false) continue
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v)
    else if (k === 'value' || k === 'checked') el[k] = v
    else el.setAttribute(k, v === true ? '' : v)
  }
  el.append(...kids.flat(3).filter(k => k !== null && k !== undefined && k !== false && k !== ''))
  return el
}
const link = (url, label) => h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, label)
const partName = path => path.split('.').slice(1).map((x, i, all) => /\d$/.test(x) ? String(Number(x.match(/\d+$/)[0])) : x === 'text' && i ? '' : pick(parts[x])).filter(Boolean).join(' ') || pick(parts[path])
function save(next) {
  state = next
  try { localStorage.setItem(storageKey, JSON.stringify(state)); writable = true } catch { writable = false }
  message = w(writable ? 'saved' : 'unsaved')
  const live = document.getElementById('live'); if (live) live.textContent = message
}
function go(page, id = null, focus = true) {
  view.page = page; view.id = id
  try { localStorage.setItem(viewKey, JSON.stringify(view)) } catch { /* optional */ }
  draw(); if (focus) { scrollTo(0, 0); document.getElementById('main').focus({ preventScroll: true }) }
}
const listed = () => select(data.items, state, view.filters)
const chip = (key, cls) => h('span', { class: 'chip ' + cls }, name(key))
const stateChip = item => chip(item.state, 's-' + item.state)
const sourceOf = id => data.sources.find(s => s.id === id)
const area = (label, value, save) => h('label', { class: 'field' }, label, h('textarea', { rows: 2, value, oninput: e => save(e.target.value) }))
const fold = (title, open, ...kids) => h('details', { open }, h('summary', {}, title), ...kids)

function start() {
  const p = progress(state, data.items.filter(i => i.kind !== 'blocked-case'), data.decisions), tally = {}
  for (const i of data.items) tally[i.state] = (tally[i.state] ?? 0) + 1
  const next = data.items.find(i => i.state === 'READY_FOR_PHYSICIAN_REVIEW' && status(state, i) !== 'done')
  return [
    h('p', { class: 'lead' }, h('strong', {}, String(p.medical - p.medicalAnswered)), ' ', w('openMedical')),
    h('p', { class: 'row' }, h('button', { class: 'primary', onclick: () => go('decide') }, w('begin')), next && h('button', { onclick: () => go('item', next.id) }, w('next'))),
    h('p', { class: 'muted' }, `${p.done} / ${p.items} ${w('reviewed')}`, p.outdated ? ` · ${p.outdated} ${name('outdated')}` : ''),
    h('ul', { class: 'tiles' }, data.states.filter(s => tally[s]).map(s => h('li', {}, h('button', { onclick: () => { view.filters = { readiness: s }; go('content') } }, h('strong', {}, String(tally[s])), h('span', {}, name(s)))))),
    h('h2', {}, w('expiring')),
    h('ul', { class: 'plain' }, data.expiry.map(x => h('li', {}, link(sourceOf(x.id).url, x.title), ` · ${w(x.status === 'expired' ? 'expired' : 'validTo')} ${x.validTo}`))),
    h('p', { class: 'muted small keys' }, w('help'))
  ]
}

function decisions() {
  return data.decisions.map(d => {
    const saved = answered(state, d), old = state.decisions[d.id] && state.decisions[d.id].version !== d.version
    return h('section', { class: 'card', 'aria-labelledby': d.id },
      h('p', { class: 'meta' }, chip(d.kind === 'clinical' ? 'medical' : d.kind, 'k-' + d.kind), chip(d.urgency, 'u-' + d.urgency), saved && h('span', { class: 'chip ok' }, name('done'))),
      h('h2', { id: d.id }, L(d.title)), old && h('p', { class: 'warn' }, w('outdated')),
      h('p', { class: 'question' }, L(d.question)), h('p', {}, L(d.why)),
      h('fieldset', {}, h('legend', { class: 'sr' }, L(d.question)), d.options.map(o => h('label', { class: 'option' },
        h('input', { type: 'radio', name: d.id, checked: saved?.option === o.id, onchange: () => { save(decide(state, d, o.id)); draw(false, `input[name="${d.id}"]:checked`) } }), h('span', {}, L(o.label))))),
      area(w('notes'), state.decisions[d.id]?.note ?? '', v => save(decide(state, d, saved?.option ?? null, v))),
      saved && h('button', { class: 'quiet', onclick: () => { save(decide(state, d, null, '')); draw(false) } }, w('clear')),
      (d.items.length > 0 || d.sources.length > 0) && h('p', { class: 'small' }, d.items.length > 0 && [w('concerns'), ': ', d.items.map((i, n) => [n ? ', ' : '', h('button', { class: 'linkish', onclick: () => go('item', i) }, i.replace('case-', ''))])],
        d.sources.map(s => [' · ', link(sourceOf(s).url, sourceOf(s).title)])))
  })
}

function content() {
  const f = view.filters, set = (k, v) => { view.filters = { ...f, [k]: v }; draw(false, `[data-filter="${k}"]`) }
  const options = (k, values) => h('label', {}, w(k), h('select', { 'data-filter': k, onchange: e => set(k, e.target.value) }, h('option', { value: '' }, w('all')), values.map(v => h('option', { value: v, selected: f[k] === v }, name(v)))))
  const rows = listed()
  const used = Object.entries(f).filter(([k, v]) => v && k !== 'query').length
  return [
    h('label', { class: 'field' }, w('search'), h('input', { type: 'search', 'data-filter': 'query', value: f.query ?? '', oninput: e => { view.filters = { ...view.filters, query: e.target.value }; listNode.replaceChildren(...items(listed())) } })),
    fold(w('filter') + (used ? ` (${used})` : ''), used > 0, h('div', { class: 'filters' }, options('readiness', data.states.filter(s => data.items.some(i => i.state === s))), options('topic', [...new Set(data.items.map(i => i.topic))].sort()), options('urgency', ['high', 'medium', 'low']), options('kind', ['simulation', 'real-case', 'blocked-case']),
      ['missing', 'open'].map(k => h('label', { class: 'tick' }, h('input', { type: 'checkbox', 'data-filter': k, checked: Boolean(f[k]), onchange: e => set(k, e.target.checked) }), h('span', {}, w(k === 'open' ? 'unseen' : k)))))),
    listNode = h('ul', { class: 'list' }, items(rows))
  ]
}
let listNode
const items = rows => rows.length ? rows.map(i => h('li', {}, h('button', { onclick: () => go('item', i.id) },
  h('span', { class: 'name' }, L(i.title)), h('span', { class: 'meta' }, stateChip(i), i.urgency !== 'low' && chip(i.urgency, 'u-' + i.urgency), h('span', { class: 'muted small' }, i.id.replace('case-', '') + (status(state, i) === 'open' ? '' : ' · ' + name(status(state, i)))))))) : [h('li', { class: 'muted' }, w('none'))]

const changes = item => item.changes && Object.keys(item.changes.fields).length > 0 && fold(`${w('changed')} (${Object.keys(item.changes.fields).length})`, true, h('p', {}, L(item.changes.reason)),
  Object.entries(item.changes.fields).map(([path, old]) => {
    const now = item.content.find(([p]) => p === path)[1], d = wordDiff(L(old), L(now))
    if (L(old) === L(now)) return null
    const side = (title, rows, tag) => h('div', {}, h('b', {}, title), h('p', { lang: view.lang }, rows.map(r => r.changed ? h(tag, {}, r.text) : r.text)))
    return h('div', { class: 'compare' }, h('h3', {}, partName(path), !L(old) && [' ', h('span', { class: 'chip ok' }, w('added'))]), L(old) && side(w('before'), d.left, 'del'), side(L(old) ? w('now') : '', d.right, 'ins'))
  }))

const claims = item => fold(w('evidence'), false, h('ul', { class: 'claims' }, item.claims.map(c => h('li', { class: 'c-' + c.class }, h('span', { class: 'chip c-' + c.class }, name(c.class)), ' ', L(c.text), h('span', { class: 'small block' }, c.strength && h('i', { lang: 'de' }, c.strength, ' · '), c.sources.map((s, n) => [n ? ' · ' : '', link(sourceOf(s.id).url, sourceOf(s.id).title), ', ', s.locator]))))),
  h('h3', {}, w('locators')), h('ul', { class: 'plain small' }, item.places.map(p => h('li', {}, link(sourceOf(p.id).url, sourceOf(p.id).title), ` · ${sourceOf(p.id).version} · ${p.locator}`))))

function doubts(item) {
  const open = item.kind === 'simulation' ? item.claims.filter(c => c.class !== 'established') : []
  const linked = data.decisions.filter(d => item.decisions.includes(d.id))
  return h('section', { class: 'doubts' }, h('h2', {}, w('doubts')), h('ul', {},
    item.check && h('li', {}, h('b', {}, w('firstCheck'), ': '), L(item.check)), item.contradiction && h('li', {}, h('b', {}, w('conflict'), ': '), L(item.contradiction)),
    open.map(c => h('li', {}, h('b', {}, name(c.class), ': '), L(c.text))), item.kind === 'blocked-case' && h('li', {}, h('b', {}, w('consent'), ': '), name(item.consent)),
    linked.map(d => h('li', {}, h('button', { class: 'linkish', onclick: () => { go('decide'); document.getElementById(d.id)?.scrollIntoView() } }, d.id + ' · ' + L(d.title)), answered(state, d) ? ' · ' + name('done') : ''))))
}

const full = item => fold(w('text'), !item.changes, h('label', { class: 'tick' }, h('input', { type: 'checkbox', checked: view.three, onchange: e => { view.three = e.target.checked; draw(false) } }), h('span', {}, w('three'))),
  [...new Set(item.content.map(([path]) => pick(parts[path.split('.')[0]])))].map((group, i) => fold(group, i === 0, h('dl', {}, item.content.filter(([path]) => pick(parts[path.split('.')[0]]) === group).map(([path, value, meta]) => [
    h('dt', {}, partName(path), meta?.grade && [' ', h('span', { class: 'chip g-' + meta.grade }, pick(marks[meta.grade]))]), (view.three ? langs : [view.lang]).map(l => h('dd', { lang: l }, view.three && h('b', { class: 'small' }, l.toUpperCase() + ' '), value[l])),
    meta?.basis && h('dd', { class: 'small muted' }, pick(marks[meta.basis === 'conditional' ? 'condition' : meta.basis]), meta.refs.map(([id, place]) => [' · ', link(sourceOf(id).url, sourceOf(id).title), ', ', place]))])))))

const facts = item => fold(w('facts'), true, h('p', { class: 'small muted' }, w('factsLang')), h('p', {}, link(item.source.url, item.source.title), ` · ${item.source.licence}`),
  Object.entries(item.facts).filter(([, rows]) => rows.length).map(([k, rows]) => [h('h3', {}, name(k)), h('ul', { class: 'plain', lang: 'en' }, rows.map(r => h('li', {}, typeof r === 'string' ? r : [r.when && h('b', {}, r.when, ': '), r.text, r.locator && h('span', { class: 'small muted block' }, r.locator)])))]))

const media = item => item.media && fold(w('images'), true, item.media.map(i => h('figure', {},
  !i.src || item.state.startsWith('BLOCKED_') ? h('p', { class: 'warn' }, w('held')) : h('img', { src: i.src, alt: i.alt, loading: 'lazy', onerror: e => e.target.replaceWith(h('p', { class: 'warn' }, w('noImage'))) }),
  h('figcaption', { class: 'small' }, h('dl', { class: 'rights' }, h('dt', {}, w('licence')), h('dd', {}, i.licence), h('dt', {}, w('consent')), h('dd', {}, name(item.consent)), h('dt', {}, w('privacy')), h('dd', {}, i.flags.length ? i.flags.map(name).join(', ') : '–')), h('p', { lang: 'en' }, i.attribution, ' ', link(item.source.url, w('source')))))))

function form(item) {
  const r = current(state, item) ?? blank(item), put = (change, focus) => { save(edit(state, item, change)); draw(false, focus) }
  const type = (key, value) => {
    save(edit(state, item, { [key]: value }))
    if (!current(state, item).verdict) for (const b of document.querySelectorAll('[data-verdict]')) b.setAttribute('aria-pressed', 'false')
  }
  return h('section', { class: 'card', id: 'form' }, h('h2', {}, w('check')), status(state, item) === 'outdated' && h('p', { class: 'warn' }, w('outdated')),
    checksFor(item).map(c => h('div', { class: 'check', role: 'group', 'aria-label': name(c) }, h('span', {}, name(c)), answers.map(a => h('button', { class: 'toggle ' + a, 'data-check': c + a, 'aria-pressed': String(r.checks[c] === a), onclick: () => put({ checks: { [c]: r.checks[c] === a ? null : a } }, `[data-check="${c + a}"]`) }, w(a))))),
    area(w('corrections'), r.corrections, v => type('corrections', v)), area(w('notes'), r.notes, v => type('notes', v)),
    h('label', { class: 'field' }, w('date'), h('input', { id: 'date', type: 'date', value: r.reviewDate ?? view.date ?? '', oninput: e => { view.date = e.target.value } })),
    h('h3', {}, w('verdict')), h('div', { class: 'verdicts' }, verdicts.map(v => h('button', { class: 'toggle', 'data-verdict': v, 'aria-pressed': String(r.verdict === v), onclick: () => {
      const reviewDate = document.getElementById('date').value, why = blockers(item, { ...(current(state, item) ?? blank(item)), reviewDate }, v)
      if (why.length) { document.getElementById('why').textContent = why.map(name).join(' '); return }
      put({ verdict: v, reviewDate }, `[data-verdict="${v}"]`)
    } }, name(v)))), h('p', { id: 'why', class: 'warn', role: 'alert' }), r.verdict && h('button', { class: 'quiet', onclick: () => put({ verdict: null }) }, w('clear')))
}

function detail() {
  const item = data.items.find(i => i.id === view.id) ?? data.items[0], rows = around(item)
  return [
    h('p', { class: 'meta' }, h('button', { class: 'quiet', onclick: () => go('content') }, '‹ ' + w('back')), h('span', { class: 'muted small' }, item.id)),
    h('h1', {}, L(item.title)), h('p', { class: 'meta' }, chip(item.kind, ''), stateChip(item), chip(item.topic, '')),
    doubts(item), changes(item), media(item), item.facts && facts(item), item.content && full(item), item.claims && claims(item),
    item.kind === 'blocked-case' && h('p', {}, link(item.source.url, w('source'))), form(item),
    h('nav', { class: 'pager' }, rows.prev && h('button', { onclick: () => go('item', rows.prev.id) }, '‹ ' + w('prev')), rows.next && h('button', { class: 'primary', onclick: () => go('item', rows.next.id) }, w('forward') + ' ›'))
  ]
}
function around(item) {
  const rows = listed().some(i => i.id === item.id) ? listed() : data.items, n = rows.findIndex(i => i.id === item.id)
  return { prev: rows[n - 1], next: rows[n + 1] }
}

const course = () => [h('p', { class: 'muted' }, w('proposal')), h('ol', { class: 'cards' }, data.shortlist.map(s => h('li', { class: 'card' }, h('h2', {}, `${s.rank}. ${L(s.condition)}`), h('p', { class: 'meta' }, h('span', { class: 'chip' }, w(s.use === 'text-only' ? 'textOnly' : 'imagesPossible')), link(s.url, s.id)), h('p', {}, L(s.course)), h('p', {}, L(s.why)), h('p', { class: 'doubt' }, L(s.risk)))))]
const sources = () => [h('ul', { class: 'cards' }, data.sources.map(s => h('li', { class: 'card' }, h('p', {}, link(s.url, s.title)), h('p', { class: 'small' }, s.version, ' · ', s.validTo ? `${w(s.validTo < today() ? 'expired' : 'validTo')} ${s.validTo}` : w('noDate'), s.access !== 'full text' && h('b', {}, ' · ', w('abstract'))), s.limits && h('p', { class: 'small muted', lang: 'en' }, s.limits)))),
  h('h2', {}, w('notCited')), h('ul', { class: 'plain small', lang: 'en' }, data.notCited.map(s => h('li', {}, h('b', {}, s.title), ` · ${s.version}. ${s.note}`)))]

function share() {
  const say = text => { document.getElementById('shared').textContent = text }
  const packet = () => { try { return JSON.stringify(exportPacket(state, data, today()), null, 1) } catch { say(w('needName')); return null } }
  const box = h('textarea', { rows: 4, 'aria-label': w('importTitle') })
  const load = text => {
    try {
      const next = restore(JSON.parse(text), data), filled = Object.keys(state.items).length + Object.keys(state.decisions).length > 0
      const apply = () => { save(next); go('start') }
      if (!filled) return apply()
      document.getElementById('shared').replaceChildren(w('replace'), ' ', h('button', { id: 'apply', onclick: apply }, w('load')))
      document.getElementById('apply').focus()
    } catch { say(w('badFile')) }
  }
  const field = k => h('label', { class: 'field' }, w(k), h('input', { value: state.reviewer[k], autocomplete: 'off', oninput: e => save({ ...state, reviewer: { ...state.reviewer, [k]: e.target.value } }) }))
  return [h('h1', {}, w('exportTitle')), field('name'), field('role'), h('p', { class: 'row' },
    h('button', { class: 'primary', onclick: () => { const text = packet(); if (!text) return; box.value = text; const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'application/json' })), download: `sprechstunde-review-${today()}.json` }); document.body.append(a); a.click(); a.remove() } }, w('download')),
    h('button', { onclick: async () => { const text = packet(); if (!text) return; box.value = text; try { await navigator.clipboard.writeText(text); say(w('copied')) } catch { box.focus(); box.select() } } }, w('copy'))), h('p', { id: 'shared', role: 'status' }),
    h('h2', {}, w('importTitle')), h('input', { type: 'file', accept: 'application/json,.json', 'aria-label': w('importTitle'), onchange: async e => { const file = e.target.files[0]; if (file) load(await file.text()) } }), box, h('button', { onclick: () => load(box.value) }, w('load'))]
}

const pages = { start, decide: decisions, content, item: detail, course, sources, share }
function draw(top = true, focus = null) {
  const y = scrollY, folds = top ? null : [...document.querySelectorAll('main details')].map(d => d.open)
  document.documentElement.lang = view.lang; document.title = 'Docutis · ' + w('title')
  const tab = (page, label) => h('button', { 'aria-current': view.page === page || (page === 'content' && view.page === 'item') ? 'page' : null, onclick: () => go(page) }, w(label))
  document.body.replaceChildren(
    h('header', {}, h('div', { class: 'bar' }, h('span', { class: 'brand' }, 'Docutis'), h('span', { class: 'sub' }, w('title')),
      h('div', { class: 'langs', role: 'group', 'aria-label': 'Sprache / Dil / Language' }, langs.map(l => h('button', { 'aria-pressed': String(view.lang === l), lang: l, onclick: () => { view.lang = l; draw(false) } }, l.toUpperCase()))), h('button', { class: 'icon', 'aria-label': w('exportTitle'), title: w('exportTitle'), onclick: () => go('share') }, '⇪')),
    h('p', { class: 'notice', role: 'note' }, w('notice'))),
    h('nav', { class: 'tabs', 'aria-label': w('title') }, tab('start', 'start'), tab('decide', 'decide'), tab('content', 'content'), tab('course', 'course'), tab('sources', 'sources')),
    h('main', { id: 'main', tabindex: '-1' }, pages[view.page]?.() ?? start()), h('p', { id: 'live', role: 'status', class: 'live' }, message))
  if (!top) {
    const now = document.querySelectorAll('main details'); if (now.length === folds.length) now.forEach((d, i) => { d.open = folds[i] })
    scrollTo(0, y); if (focus) document.querySelector(focus)?.focus({ preventScroll: true })
  }
}
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input, textarea, select')) return
  const key = e.key.toLowerCase(), item = view.page === 'item' && data.items.find(i => i.id === view.id)
  if ((key === 'j' || key === 'k') && item) { const to = around(item)[key === 'j' ? 'next' : 'prev']; if (to) go('item', to.id) }
  else if (key === 'g') go('start'); else if (key === 'd') go('decide'); else if (key === 'i') go('content')
  else if (key === 'l') { view.lang = langs[(langs.indexOf(view.lang) + 1) % 3]; draw(false) }
})
draw()
