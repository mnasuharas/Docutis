// sim-851 to sim-890: every visit is played to the end in several ways, and the clinical corrections of 2027-01 stay in place.
'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const root = join(__dirname, '../sprechstunde')
const languages = ['de', 'tr', 'en']
const loaded = Promise.all(['oncology20/index.mjs', 'oncology20/publications.mjs', 'systemic20/index.mjs', 'systemic20/publications.mjs', 'simulations/checks.mjs', 'engine/index.mjs', 'shared/contract.mjs'].map(f => import('../sprechstunde/' + f)))
const pack = loaded.then(([o, op, s, sp, checks, engine, contract]) => ({
  visits: [...o.oncologyVisits, ...s.systemicVisits], publications: { ...op.publications, ...sp.publications }, ...checks, replay: engine.replay, ...contract,
}))
const visit = async n => (await pack).visits.find(d => d.id === 'sim-' + n)
const option = (d, step, id) => d.steps.find(s => s.id === step).options.find(o => o.id === id)
const cites = (s, key) => s.refs.some(([k]) => k === key)
const every = (statement, patterns) => languages.forEach(l => assert.match(statement.text?.[l] ?? statement[l], patterns[l] ?? patterns, l))

test('the forty visits are present and none claims a review', async () => {
  const { visits, review } = await pack
  assert.deepEqual(visits.map(d => d.id), Array.from({ length: 40 }, (_, i) => 'sim-' + (851 + i)))
  for (const d of visits) { assert.equal(d.status, review, d.id); assert.ok(d.gaps.length, d.id + ' names open points') }
})

const order = { supported: 0, alternative: 1, conditional: 2, incomplete: 3, unnecessary: 4, unsafe: 5 }
const routes = {
  careful: { rank: o => order[o.grade] },
  'bare history': { rank: o => order[o.grade], bare: true },
  unsafe: { rank: o => -order[o.grade] },
  alternative: { rank: o => (['alternative', 'conditional'].includes(o.grade) ? -1 : order[o.grade]) },
}
for (const [name, { rank, bare }] of Object.entries(routes)) test('every visit reaches its discussion on the route: ' + name, async () => {
  const { visits, course, replay, viewFor } = await pack
  for (const d of visits) {
    const choose = (step, open) => [...open].sort((a, b) => rank(a) - rank(b)).slice(0, step.pick[0]).map(o => o.id)
    const state = replay(d, course(replay, d, { choose, ...(bare && { wanted: id => id === d.exam[0].id }) }), 0)
    const views = languages.map(l => viewFor(d, state, l))
    for (const v of views) { assert.equal(v.stage, 'done', d.id); assert.ok(v.report && v.scene.text, d.id) }
    const grades = views.map(v => v.steps.flatMap(s => s.options.map(o => o.id + o.grade)).join())
    assert.equal(new Set(grades).size, 1, d.id + ' grades alike in all languages')
    if (name === 'unsafe') assert.ok(d.steps.some(s => s.options.some(o => o.grade === 'unsafe' && state.decisions[s.id].picks.includes(o.id))) || !d.steps.some(s => s.options.some(o => o.grade === 'unsafe')), d.id)
    if (bare) assert.ok(views[0].report.history.missed.length, d.id + ' names what was not asked')
  }
})

test('sources past their date keep it in the register', async () => {
  const { publications: p } = await pack
  assert.match(p.mlo.version, /valid to 2025-07-31/)
  assert.match(p.aso.version, /valid to 2025-12-31/)
  for (const k of ['mea', 'meb', 'scb', 'sle23', 'beu']) assert.equal(p[k], undefined, k + ' was read only as an abstract and is replaced')
  assert.match(p.mhk.version, /valid to 2026-03-31/)
  assert.match(p.cleg.version, /valid to 2025-03-24/)
  for (const k of ['pgl', 'fab']) assert.match(p[k].version, /2025/)
})

test('852 shows both sentinel node thresholds instead of picking one', async () => {
  const d = await visit(852), s = d.report.detail.find(x => cites(x, 'esm') && cites(x, 'mlo'))
  every(s, { de: /0,8.*0,75|0,75.*0,8/, tr: /0,8.*0,75|0,75.*0,8/, en: /0\.8.*0\.75|0\.75.*0\.8/ })
})

test('854 respects a patient who declines the second operation', async () => {
  const d = await visit(854), s = d.steps.find(x => x.id === 'd05')
  assert.equal(s.kind, 'counselling')
  assert.ok(s.options.some(o => o.grade === 'supported') && s.options.filter(o => o.grade !== 'supported').length >= 3)
  assert.equal(option(d, 'd04', 'a05').grade, 'conditional')
})

test('860 does not offer imiquimod as an equal choice under azathioprine', async () => {
  const d = await visit(860), o = d.steps.find(x => x.id === 'd03').options.find(x => /Imiquimod/.test(x.label.de))
  assert.equal(o.grade, 'incomplete')
  every(o.why, { de: /nur für Menschen mit intakter Abwehr.*zugelassen ist es dafür nicht/, tr: /yalnız bağışıklığı sağlam.*ruhsatı da yoktur/, en: /only in people with intact immunity.*not licensed/ })
})

test('863 quotes the two horn series as they were published', async () => {
  const d = await visit(863)
  every(d.report.exam, { de: /statistisch nicht gesichert/, tr: /istatistiksel olarak anlamlı değildi/, en: /not statistically significant/ })
  every(d.report.detail.find(s => cites(s, 'hob')), { de: /Harmlos war dort keine/, tr: /hiçbir taban zararsız değildi/, en: /None of the bases there was harmless/ })
})

test('870 keeps dual antiplatelet therapy for 12 months after a heart attack', async () => {
  const d = await visit(870)
  every(d.report.medication, /12/)
  assert.ok(cites(d.report.medication, 'dap'))
  every(d.tests.find(x => x.id === 'i02').findings?.[0]?.text ?? d.tests.find(x => x.id === 'i02').result, /12/)
  assert.ok(!languages.some(l => /im ersten halben Jahr|ilk altı ayda|first six months/.test(JSON.stringify(d))))
  // operating now and waiting are both defensible (order below), stopping the tablets is not
  assert.equal(option(d, 'd03', 'a04').grade, 'unsafe')
})

test('863 and 870 say which version of the German guideline was read', async () => {
  for (const n of [863, 870]) assert.ok((await visit(n)).gaps.some(g => languages.every(l => /2021/.test(g[l]) && /31.12.2025|31 December 2025/.test(g[l]))), String(n))
})

test('860 counts surgery as correct beside the other two routes', async () => {
  const d = await visit(860)
  for (const id of ['a01', 'a02']) assert.equal(option(d, 'd03', id).grade, 'supported')
  assert.ok(cites(option(d, 'd03', 'a02').why, 'bma'))
})

test('853 and 854 keep licence and recommendation apart', async () => {
  every((await visit(853)).report.detail.find(s => cites(s, 'ndm')), { de: /nicht zugelassen|außerhalb der Zulassung|keine Zulassung/, tr: /ruhsat/, en: /not licensed|off label|no licence/ })
  every(option(await visit(854), 'd04', 'a05').why, { de: /Zulassung ist noch keine Empfehlung/, tr: /[Rr]uhsat/, en: /licen[cs]e/ })
})

test('drugs used outside their licence say so, with the product information as source', async () => {
  const words = { de: /zugelassen|Zulassung/i, tr: /ruhsat|endikasyon dışı/i, en: /licen[cs]e|off label/i }
  for (const [n, step, id, key] of [[861, 'd02', 'a02', 'mtx'], [871, 'd03', 'a03', 'fiMtx'], [874, 'd04', 'a01', 'fiIvig'], [875, 'd02', 'a03', 'fiCol'], [875, 'd04', 'a03', 'fidap'], [878, 'd03', 'a01', 'fiTac'], [878, 'd04', 'a02', 'fiCic'], [886, 'd04', 'a04', 'fiOma']]) {
    const { why } = option(await visit(n), step, id)
    every(why, words); assert.ok(cites(why, key), `${n} ${step}.${id}`)
  }
})

test('879 separates what is licensed in Germany from what is recommended', async () => {
  const s = (await visit(879)).report.detail.find(x => cites(x, 'fiAda'))
  assert.ok(cites(s, 'fiCic') && cites(s, 'fiCol'))
  every(s, { de: /Adalimumab ist .*zugelassen.*Colchicin.*nicht/, tr: /Adalimumab .*ruhsatlı.*Kolşisin.*değildir/, en: /adalimumab is licensed.*Colchicine.*not/ })
})

test('872 starts three drugs together and names the disagreement between guidelines', async () => {
  const d = await visit(872), o = d.steps.find(x => x.id === 'd03').options[0]
  assert.equal(o.grade, 'supported')
  assert.ok(cites(o.why, 'bsri') && cites(o.why, 'acil'))
  every(o.why, { de: /Cyclophosphamid.*Rituximab/, tr: /siklofosfamid.*rituksimab/, en: /cyclophosphamide.*rituximab/ })
})

test('873 raises the ACE inhibitor although creatinine rises', async () => {
  const d = await visit(873)
  assert.equal(option(d, 'd04', 'a01').grade, 'supported')
  assert.equal(option(d, 'd04', 'a02').grade, 'unsafe')
  assert.ok(cites(option(d, 'd04', 'a01').why, 'sscg'))
})

test('886 repeats adrenaline after 5 to 10 minutes and has two injectors', async () => {
  const d = await visit(886)
  every(d.report.safety[0], { de: /bei Atemnot den Oberkörper anheben/, tr: /nefes darlığında .*gövdeyi yükseltin/, en: /if breathing is difficult, raise the upper body/ })
  every(d.report.safety[0], /5 (bis|ile|to) 10/)
  assert.ok(!/15 (Minuten|dakika|minutes)/.test(JSON.stringify(d.report.safety)))
  assert.ok(cites(d.steps.flatMap(s => s.options).find(o => /Zwei Adrenalin/.test(o.label.de)).why, 'anag'))
})

test('888 names the limits of rivaroxaban', async () => {
  const d = await visit(888)
  every(d.report.detail.find(s => cites(s, 'fiRiva')), { de: /15 ml\/min.*Antiphospholipid.*Schwangerschaft und Stillzeit.*kontraindiziert/, tr: /15 ml\/dk.*antifosfolipid.*Gebelik ve emzirmede kontrendike/, en: /15 ml\/min.*antiphospholipid.*pregnancy and breastfeeding.*contraindicated/ })
})

test('889 keeps rivaroxaban unsafe with three positive antibodies', async () => {
  const d = await visit(889), o = option(d, 'd04', 'a02')
  assert.match(o.label.de, /Rivaroxaban/)
  assert.equal(o.grade, 'unsafe')
  assert.ok(cites(o.why, 'sleg'))
})

test('both evidence records list access date, links and what stayed expired', () => {
  for (const f of ['oncology20', 'systemic20']) {
    const text = readFileSync(join(root, f, 'EVIDENCE-UPDATE.md'), 'utf8')
    assert.match(text, /opened on 2027-01-01/); assert.match(text, /## Still expired/); assert.match(text, /not a clinical approval/)
  }
})

test('the physician decision sheet names existing visits and approves none', async () => {
  const text = readFileSync(join(root, 'oncology20', 'physician-decision-sheet.md'), 'utf8'), { visits } = await pack
  const items = text.split(/^## (?=\d+\. )/m).slice(1)
  assert.equal(items.length, 12)
  for (const item of items) {
    assert.ok(visits.some(d => d.id === item.match(/sim-\d+/)[0]), item.slice(0, 40))
    for (const part of ['Hasta', 'Karar', 'Şimdiki hâl', 'Önerilen metin', 'Sizden istenen', 'Kaynak']) assert.ok(item.includes(`**${part}:**`), item.slice(0, 40) + part)
  }
  assert.match(text, /Hiçbir olgu onaylı değildir/)
})

const anyVisit = async n => (await import('../sprechstunde/pilot/catalogue.mjs')).pack.find(d => d.id === 'sim-' + n)

test('safety fields carry no absolute rule or fixed margin that the sources do not give', async () => {
  const safety = async n => (await anyVisit(n)).report.safety
  // 718: signs lead to the biopsy, not every streak
  every((await safety(718))[0], { de: /dermatoskopisch beurteilt.*Warnzeichen.*Matrixbiopsie/, tr: /dermoskopiyle değerlendirilir.*uyarı bulguları.*matriks biyopsisi/, en: /assessed promptly with dermoscopy.*Warning signs.*matrix biopsy/ })
  // 718: without warning signs a fixed review comes first, and no other line asks for a biopsy of every new streak
  every((await safety(718))[1], { de: /ohne Warnzeichen.*fester Kontrolltermin/, tr: /uyarı bulgusuzsa.*kontrol tarihi/, en: /without warning signs.*fixed review date/ })
  assert.doesNotMatch(JSON.stringify(await anyVisit(718)), /Neu oder wachsend beim Erwachsenen trotzdem biopsieren/)
  // 864: a small margin on suspicion, no number
  for (const s of [(await safety(864))[1], option(await anyVisit(864), 'd01', 'a04').why]) {
    assert.ok(cites(s, 'esm')); languages.forEach(l => assert.doesNotMatch(s.text[l], /\d\s?mm/))
  }
  // 870: measures help to lower the risk of bleeding, they do not make it low
  every((await safety(870))[2], { de: /kann das Blutungsrisiko erhöhen.*helfen, dieses Risiko zu senken/, tr: /kanama riskini artırabilir.*azaltmaya yardımcı olur/, en: /can raise the risk of bleeding.*help to lower/ })
})

test('871 dates the eye check like the guideline of 2025 and sends chest symptoms the same day', async () => {
  const { safety } = (await anyVisit(871)).report
  every(safety[0], { de: /Atemnot.*selben Tag/, tr: /Nefes darlığı.*aynı gün/, en: /breathlessness.*same day/ })
  every(safety[1], { de: /ersten 6 Monaten/, tr: /ilk 6 ay/, en: /first 6 months/ })
  assert.ok(cites(safety[1], 'sleg'))
})

test('hospital treatment stays with the specialties that give it', async () => {
  every(option(await anyVisit(872), 'd03', 'a01').label, { de: /legen Rheumatologie und Pneumologie fest/, tr: /romatoloji ile göğüs hastalıkları belirler/, en: /rheumatology and pulmonology setting/ })
  every(option(await anyVisit(873), 'd04', 'a01').why, { de: /entscheidet die Nephrologie/, tr: /nefrolojinindir/, en: /Nephrology decides/ })
  every(option(await anyVisit(808), 'd03', 'a01').why, { de: /Dosis legt die Klinik/, tr: /Dozu .*hastane belirler/, en: /hospital sets the dose/ })
  every((await anyVisit(889)).steps.find(s => s.id === 'd04').prompt ?? (await anyVisit(889)).steps.find(s => s.id === 'd04').question, { de: /Brief an die Neurologie/, tr: /mektup/, en: /letter to neurology/ })
})

test('802 and 914 grade by this patient and not by a blanket ban', async () => {
  const larva = await anyVisit(802), warts = await anyVisit(914)
  assert.equal(option(larva, 'd03', 'a03').grade, 'conditional')
  // for itch alone the balance is unfavourable, but the exception of the product information stays and no human teratogenicity is claimed
  const tablet = option(larva, 'd04', 'a02')
  assert.equal(tablet.grade, 'unsafe')
  every(tablet.why, { de: /Nutzen und Risiko.*eindeutig erforderlich/, tr: /yarar risk dengesi olumsuz.*açıkça gerekliyse/, en: /benefit and risk.*clearly necessary/ })
  for (const x of [tablet.why, larva.report.medication, larva.report.safety[0]]) assert.doesNotMatch(JSON.stringify(x.text), /kontraindiziert|kontrendike|contraindicated|teratogen/i)
  every(option(larva, 'd03', 'a01').why, { de: /außerhalb der Zulassung.*begrenzten Belegen/, tr: /endikasyon dışı.*kanıtı sınırlı/, en: /off-label.*evidence is limited/ })
  assert.equal(option(larva, 'd02', 'a02').grade, 'unsafe')
  assert.equal(option(warts, 'd04', 'a04').grade, 'incomplete')
  every(option(warts, 'd04', 'a04').why, { de: /gereizter Haut.*Kondom.*Partnerin/, tr: /tahriş olmuş deriye.*kondom.*partner/, en: /irritated by the acid.*condoms.*partner/ })
  assert.equal(option(warts, 'd02', 'a02').grade, 'unnecessary')
  every(option(warts, 'd02', 'a02').why, { de: /keinen Anlass/, tr: /endikasyon yoktur/, en: /no indication/ })
  assert.equal(option(warts, 'd02', 'a03').grade, 'unsafe')
  every(option(warts, 'd02', 'a03').why, { de: /verätzt.*heute abgesetzt/, tr: /kimyasal yanık.*bugün kesilir/, en: /burned the skin.*stopped today/ })
  // contraindicated on open or bleeding wounds (4.3), not because his partner is pregnant
  assert.equal(option(warts, 'd05', 'a05').grade, 'unsafe')
  every(option(warts, 'd05', 'a05').why, { de: /4\.3.*kontraindiziert/, tr: /4\.3.*kontrendike/, en: /4\.3.*contraindicated/ })
  every(warts.history.find(q => q.id === 'q06').why, { de: /allein nicht/, tr: /engel değildir/, en: /no reason against/ })
  every(warts.report.safety.at(-1), { de: /eine Frau.*nicht empfohlen/, tr: /kadınsa.*önerilmez/, en: /a woman.*not recommended/ })
  every(warts.report.medication, { de: /abgesetzt.*nach Abheilung/, tr: /kesilir.*iyileşince/, en: /stopped.*healed/ })
})

test('870 puts deferral under close checks first and never sets month 3 as a date for surgery', async () => {
  const d = await anyVisit(870), wait = option(d, 'd03', 'a02')
  assert.equal(wait.grade, 'supported')
  assert.equal(option(d, 'd03', 'a01').grade, 'alternative')
  every(wait.why, { de: /kein Operationsdatum/, tr: /ameliyat tarihi değildir/, en: /not a date for surgery/ })
  every(d.report.detail[0], { de: /persönliche Risiko.*nicht ablesen/, tr: /kişisel riski bundan çıkarılamaz/, en: /personal risk.*cannot be read/ })
  assert.doesNotMatch(JSON.stringify(d), /8 Wochen|8 haftalık|8 weeks/)
})

// 2027-01-01: each field keeps one current source that was read in full or by page. Losing it must fail here.
test('the formerly weak safety fields rest on a current source and old sources stay flagged', async () => {
  const { references } = await import('../sprechstunde/pilot/catalogue.mjs')
  const { statements } = await import('../sprechstunde/simulations/checks.mjs')
  const fields = ['007 safety.3', '011 safety.3', '706 medication', '717 medication', '762 safety.1', '840 safety.2', '851 safety.2', '852 safety.1', '853 safety.2', '854 safety.2', '855 safety.2', '856 safety.2', '860 safety.1', '864 safety.1', '865 safety.1', '866 safety.1', '866 safety.2', '868 safety.2', '870 safety.3', '871 safety.1', '871 safety.3', '896 safety.1', '901 safety.1', '905 medication', '914 safety.1', '944 medication', '944 safety.1', '944 safety.2']
  const open = []
  for (const field of fields) {
    const [n, path] = field.split(' '), d = await anyVisit(n)
    const source = Object.fromEntries(references(d.id, '2027-01-01').map(x => [x.id, x]))
    const current = statements(d)[`report.${path}`].refs.filter(([k]) => source[k] && !source[k].validity?.expired && source[k].read !== 'abstract')
    if (!current.length) open.push(field)
  }
  assert.deepEqual(open, [])
})

test('drug statements follow the German product information', async () => {
  every((await anyVisit(868)).report.safety[1], { de: /kleinerer Dosis.*letzten Drittel kontraindiziert/, tr: /düşük dozda.*son üç ayda kontrendike/, en: /lower dose.*contraindicated in the last trimester/ })
  every((await anyVisit(706)).report.medication, { de: /nicht als Nebenwirkung.*keinen Unterschied/, tr: /yan etki olarak saymaz.*fark bulmadı/, en: /does not list.*no difference/ })
})

test('944 keeps the 48-hour check, decolonisation and PVL within what the sources say', async () => {
  const d = await anyVisit(944), { medication, safety, detail } = d.report
  assert.equal(d.followup.delayDays, 2)
  // the reference work is never presented as a guideline, and warning signs do not wait for the appointment
  assert.equal(safety[0].basis, 'conditional')
  every(safety[0], { de: /48 Stunden.*Nachschlagewerk, keine Leitlinie/, tr: /48 saat.*kılavuz değildir/, en: /48 hours.*not a guideline/ })
  every(safety[1], { de: /Fieber, zunehmenden Schmerzen, sich ausbreitender Rötung.*Allgemeinzustand nicht 48 Stunden warten/, tr: /Ateş, artan ağrı, yayılan kızarıklık.*genel durum.*48 saat beklenmez/, en: /fever, increasing pain, spreading redness.*general condition do not wait 48 hours/ })
  every(medication, { de: /keine Routine und keine Pflicht/, tr: /rutin de zorunlu da değildir/, en: /neither routine nor mandatory/ })
  // American recommendation and German label stay apart, each with its own source
  assert.deepEqual(detail.slice(1, 3).map(x => x.refs.map(r => r[0])), [['id'], ['fimup']])
  every(detail[1], { de: /schwache Empfehlung, niedrige Evidenz/, tr: /zayıf öneri, düşük kanıt/, en: /weak recommendation, low evidence/ })
  every(detail[2], { de: /2- bis 3-mal täglich über 5 bis 7 Tage/, tr: /5 ila 7 gün, günde 2 ila 3 kez/, en: /2 to 3 times daily for 5 to 7 days/ })
  every(detail[3], { de: /PVL ist ein Toxin, kommt bei beiden vor.*nicht untersucht/, tr: /PVL ise bir toksindir, ikisinde de.*bakılmadı/, en: /PVL is a toxin, occurs in both.*not tested/ })
  every(d.gaps[0], { de: /Sanierungsschema prüfen/, tr: /dekolonizasyon şemasını doğrulayın/, en: /decolonisation policy/ })
})
