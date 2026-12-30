import { review } from '../shared/contract.mjs'

// Editorial references only. All patient statements, findings, examples of
// documentation and hypothetical changes were written for these simulations.
// References support clinical concepts, never an individual history, a decision
// key or the junior colleague’s deliberately flawed statement.
const publications = {
  eye: { title: 'NHS · Eye pain', version: 'accessed 2026-12-30', url: 'https://www.nhs.uk/symptoms/eye-pain/' },
  ac: {
    title: 'DDG S2k · Therapie der Akne · AWMF 013-017', version: '3.0, 2026-08-01, valid to 2031-07-31',
    url: 'https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Leitlinien/013-017l_S2k_Therapie-Akne_2026-08_compressed.pdf'
  },
  acn: {
    title: 'NICE NG198 · Acne vulgaris management', version: '2021, updated 2026-08-03',
    url: 'https://www.nice.org.uk/guidance/ng198/chapter/Recommendations'
  },
  ha: {
    title: 'DDG S2k · Handekzem · AWMF 013-053', version: '2.0, 2023-02-23, valid to 2028-02-22',
    url: 'https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-053l_S2k_Diagnostik-Praevention-Therapie-Handekzem_2023-05.pdf'
  },
  ti: {
    title: 'CDC · Clinical Overview of Ringworm', version: '2026-10-20',
    url: 'https://www.cdc.gov/ringworm/hcp/clinical-overview/index.html'
  },
  na: {
    title: 'CDC · Treatment of Ringworm', version: '2026-10-21',
    url: 'https://www.cdc.gov/ringworm/treatment/index.html'
  },
  ts: {
    title: 'Tinea incognito · Clinical perspectives of a new imitator · PMID 32655844', version: '2020',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7341072/'
  },
  psde: {
    title: 'S3 · Psoriasis vulgaris, adapted from EuroGuiDerm · AWMF 013-001, part 1', version: '2025 update, JDDG 2026',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12800869/'
  },
  psl: {
    title: 'DDG S3 · Therapie der Psoriasis vulgaris · AWMF 013-001, full version', version: '8.1, 2026-01-27, valid to 2030-07-22',
    url: 'https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-001l_S3_Therapie-Psoriasis-vulgaris_2025-08-komprimiert.pdf'
  },
  ps: {
    title: 'NICE CG153 · Psoriasis assessment and management', version: '2012, updated 2017-09-01',
    url: 'https://www.nice.org.uk/guidance/cg153/chapter/recommendations'
  },
  hair: {
    title: 'BAD · Telogen effluvium (supplementary patient information)', version: '2025-10',
    url: 'https://cdn.bad.org.uk/uploads/2021/12/14161411/Telogen-effluvium-PIL-Oct-2025.pdf'
  },
  hair2: {
    title: 'Hospital study of diffuse hair loss in women · PMID 26436027', version: '2015',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4576621/'
  },
  tricho: {
    title: 'Rakowska et al. · Trichoscopy in female androgenic alopecia · PMID 20927234', version: '2009',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2938574/'
  },
  scar: {
    title: 'S3 · Alopecia areata, part 1, diagnostics · JDDG', version: '2026',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13340995/'
  },
  sc: {
    title: 'RKI-Ratgeber · Skabies', version: '2025-05-27',
    url: 'https://www.rki.de/DE/Aktuelles/Publikationen/RKI-Ratgeber/Ratgeber/Ratgeber_Skabies.html'
  },
  sc2: {
    title: 'IACS consensus criteria for the diagnosis of scabies', version: '2020',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7687112/'
  },
  ro: {
    title: 'DDG S2k · Rosazea · AWMF 013-065', version: '3.0, 2022-01-28, valid to 2026-12-31',
    url: 'https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Leitlinien/013-065l_S2k_Rosazea_2022-02.pdf'
  },
  ger: {
    title: 'DDG S1 · Onychomykose · AWMF 013-003, short version', version: '5.1, 2022-05-12, valid to 2027-04-30',
    url: 'https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-003k_S1_Onychomykose_2022-09_1.pdf'
  },
  ns: {
    title: 'Diagnostic methods for onychomycosis · PMID 26667504', version: '2015',
    url: 'https://pubmed.ncbi.nlm.nih.gov/26667504/'
  },
  ur: {
    title: 'International urticaria guideline · Allergy · doi 10.1111/all.70210', version: '2026',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13466004/'
  },
  uv: {
    title: 'UCARE prospective study of urticarial vasculitis and chronic spontaneous urticaria · PMID 37364667', version: '2023',
    url: 'https://pubmed.ncbi.nlm.nih.gov/37364667/'
  },
  en: {
    title: 'DDG S3 · Epidermale Nekrolyse · AWMF 013-103, full text in the G-BA report', version: '1.1, 2024-09-16, valid to 2027-12-31',
    url: 'https://innovationsfonds.g-ba.de/downloads/beschluss-dokumente/739/2024-11-21_SJS-TEN_Ergebnisbericht.pdf'
  },
  dr: {
    title: 'NICE CG183 · Drug allergy diagnosis and management', version: '2014-09-03',
    url: 'https://www.nice.org.uk/guidance/cg183/chapter/Recommendations'
  },
  pv: {
    title: 'S3 · Prävention von Hautkrebs · AWMF 032-052OL', version: '3.0, 2026-11-01, valid to 2031-10-31',
    url: 'https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Leitlinien/032-052OLl_S3_Praevention-Hautkrebs_2026-11_kl.pdf'
  },
  mel: {
    title: 'EADO/EDF/EORTC European melanoma guideline · Part 1, diagnostics · PMID 39700658', version: '2024 update, published 2025',
    url: 'https://pubmed.ncbi.nlm.nih.gov/39700658/'
  },
  me: {
    title: 'NICE NG12 · Suspected cancer recognition and referral', version: '2015, updated 2026-04-15',
    url: 'https://www.nice.org.uk/guidance/ng12/chapter/recommendations-organised-by-site-of-cancer'
  },
  cap: {
    title: 'DDG S1 · Tinea capitis · AWMF 013-033', version: '4.0, 2025-12-16, valid to 2030-12-15',
    url: 'https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-033l_S1_Tinea_capitis_2026-01-komprimiert.pdf'
  }
}

// A row id covers both the active question and its hypothetical answer, or
// the choice label. Routing, language and educational delays are editorial.
function map(gaps, ...entries) {
  const fields = {}
  for (const [key, locator, paths] of entries) {
    for (const path of paths.split(' ')) {
      fields[path] ??= []
      fields[path].push({ ...publications[key], locator })
    }
  }
  return { status: review, checkedOn: '2026-12-30', gaps, fields }
}

export const evidence = {
  'sim-001': map(
    ['The gel ingredient is unknown, so pregnancy and irritation precautions stay conditional. Scarring and distress were not recorded and need asking.'],
    ['ac', '§1.4 Therapieziele, p. 13, response judged after 12 weeks and prevention of scars as a goal of its own',
      'history.q01 actions.a02 reasons.r03 feedback result oberarzt teachBack.prompt teachBack.flawedInference whatIf.hypothetical whatIf.discussion therapy'],
    ['ac', '§2, pp. 15–16, topical treatment of the whole acne-prone area',
      'history.q01 actions.a01 reasons.r01 feedback result teachBack.prompt teachBack.flawedInference befund'],
    ['ac', '§1.6 Differentialdiagnosen, Table 2, p. 15', 'exam oberarzt'],
    ['ac', '§3.12.1, p. 37, and §3.14.1, p. 42, topical retinoids, pregnancy and breastfeeding', 'therapy'],
    ['acn', '1.4.3 and 1.4.4, referral for scarring and distress, and 1.5, time to benefit and review at 12 weeks',
      'complaint history.q02 history.q03 exam actions.a01 actions.a03 reasons.r02 reasons.r03 whatIf.hypothetical whatIf.discussion therapy']
  ),
  'sim-002': map(
    ['Exposure and glove materials need matching to the real workplace. A positive patch test shows sensitisation, not relevance or cause.'],
    ['ha', '§3.2 Anamnese, körperliche Untersuchung und Diagnostik, pp. 14–19, exposure history and patch testing beyond three months',
      'complaint history.q01 history.q02 history.q03 exam actions.a01 actions.a02 reasons.r01 reasons.r03 feedback result teachBack.prompt teachBack.flawedInference befund'],
    ['ha', '§3.3 Expositionsbewertung, pp. 20–24, product information and safety data sheets',
      'history.q01 history.q03 actions.a03 reasons.r02 oberarzt'],
    ['ha', '§3.4 Prävention, pp. 27–32, glove materials, cotton liners and Hautarztverfahren with report F6050',
      'actions.a03 oberarzt therapy'],
    ['ha', '§3.2, pp. 16–19, examination of the feet and exclusion of fungal disease, especially with one affected hand',
      'whatIf.hypothetical whatIf.discussion']
  ),
  'sim-003': map(
    ['No current German guideline on tinea corporis was found. The observational series illustrates mimicry and does not estimate this patient’s probability of infection.'],
    ['ti', 'Clinical features, skin infections · How it spreads · Testing and diagnosis',
      'complaint history.q01 history.q03 exam actions.a01 actions.a02 actions.a03 reasons.r02 reasons.r03 result oberarzt teachBack.prompt teachBack.flawedInference befund therapy'],
    ['ts', 'Introduction and Results, tinea after topical steroids resembling eczema and other dermatoses',
      'history.q02 reasons.r01 reasons.r02 feedback result oberarzt teachBack.prompt teachBack.flawedInference'],
    ['na', 'Treatment types, ringworm on the scalp, and warning about steroid creams',
      'history.q02 whatIf.hypothetical whatIf.discussion therapy'],
    ['cap', '§3.2 Therapie, p. 17, systemic plus topical treatment of scalp infection',
      'whatIf.hypothetical whatIf.discussion']
  ),
  'sim-004': map(
    ['Joint symptoms, overall extent and DLQI are not documented. No severity category has been assigned and the fissures need separate assessment.'],
    ['psde', 'Schweregrad and Upgrade-Kriterien, visible sites, palms and nail changes of at least two fingernails',
      'complaint history.q01 actions.a01 reasons.r01 feedback result oberarzt teachBack.prompt teachBack.flawedInference befund'],
    ['psl', '§3.12 Psoriasisarthritis, p. 196, nail disease as a risk factor and screening questionnaires',
      'history.q02 actions.a02 reasons.r02 result oberarzt whatIf.hypothetical whatIf.discussion'],
    ['ps', '1.2.1.1–8, extent, affected sites and impact on daily life',
      'history.q01 history.q03 exam actions.a01 actions.a03 reasons.r01 result oberarzt'],
    ['ps', '1.2.2.1–3, assessment for psoriatic arthritis and referral on suspicion',
      'history.q02 actions.a02 reasons.r02 whatIf.hypothetical whatIf.discussion'],
    ['ha', '§3.2, pp. 14–19, examination of the hands and differential diagnosis including psoriasis',
      'exam reasons.r03 result oberarzt'],
    ['ps', '1.3.1, topical treatment selection, practical support and review', 'therapy']
  ),
  'sim-005': map(
    ['Trichoscopy evidence concerns women with patterned loss versus chronic shedding, not this acute course. No deficiency is inferred from diet.'],
    ['hair', 'pp. 1–2, What causes telogen effluvium? and How is telogen effluvium diagnosed?',
      'complaint history.q01 history.q02 actions.a01 actions.a03 reasons.r03 feedback result oberarzt teachBack.prompt teachBack.flawedInference whatIf.hypothetical whatIf.discussion therapy'],
    ['tricho', 'Abstract, Methods and Results, regional trichoscopy in patterned loss versus chronic telogen effluvium',
      'history.q03 exam actions.a02 reasons.r02 result befund'],
    ['hair2', 'Materials and Methods and Results, fever, stress, childbirth, crash diet, surgery and drugs as triggers',
      'history.q01 history.q02 history.q03 actions.a01 actions.a03 reasons.r01 feedback result oberarzt teachBack.prompt teachBack.flawedInference whatIf.discussion therapy'],
    ['scar', 'Dermatoskopie, distinction between scarring and non-scarring hair loss',
      'exam actions.a02 result oberarzt befund']
  ),
  'sim-006': map(
    ['No mite, burrow or confirmed infestation is documented. Local permethrin response, age limits and outbreak rules need a physician decision.'],
    ['sc2', 'Table 1, A3 direct visualisation, B3 clinical scabies, C1 suspected scabies and history features H1 and H2',
      'complaint history.q01 history.q02 exam actions.a01 actions.a03 reasons.r01 reasons.r03 feedback result oberarzt teachBack.prompt teachBack.flawedInference befund'],
    ['sc', 'Klinische Symptomatik and Diagnostik, 1. Differenzialdiagnostik, childhood eczema and clinical signs',
      'history.q01 history.q03 exam reasons.r03 result oberarzt befund'],
    ['sc', 'Inkubationszeit, Therapie, and Infektionsschutz und Hygienemaßnahmen, 3. Umgang mit Kontaktpersonen',
      'history.q02 actions.a02 reasons.r02 oberarzt whatIf.hypothetical whatIf.discussion therapy']
  ),
  'sim-007': map(
    ['The German guideline is valid only until 2026-12-31 and no successor was found on 2026-12-30. Keep the dated teaching scenario per editorial decision D01. Recheck current guidance before clinical use. The lids and eyes were not examined.'],
    ['ro', '§4.2 Einteilung nach Phänotypen, p. 17, persistent centrofacial erythema, and §17 skin care, pp. 57–58',
      'complaint history.q01 history.q02 exam actions.a01 actions.a03 reasons.r01 feedback result oberarzt teachBack.prompt teachBack.flawedInference befund therapy'],
    ['eye', 'Urgent advice and immediate action. Same-day timing is the local teaching rule.', 'whatIf.discussion'],
    ['ro', '§16 Differentialdiagnosen, p. 55', 'reasons.r02 oberarzt'],
    ['ro', '§12 Okuläre Rosazea Klinik, pp. 46–47, time of day, corneal infiltrates, blurred vision and light sensitivity',
      'history.q03 actions.a02 reasons.r03 result oberarzt whatIf.hypothetical whatIf.discussion befund therapy']
  ),
  'sim-008': map(
    ['Previous antifungal use, liver and kidney disease and the other nails are not documented. Check comedication before any systemic option.'],
    ['ger', '§2.4 Differenzialdiagnose, p. 13, pressure, nail psoriasis and subungual tumours',
      'complaint history.q01 exam reasons.r01 reasons.r02 result oberarzt teachBack.prompt teachBack.flawedInference whatIf.discussion befund'],
    ['ger', '§3.1 Diagnostik and §3.2 Materialgewinnung, pp. 14–15, sampling site, laboratory confirmation and interval after antifungals',
      'history.q02 actions.a02 feedback result oberarzt teachBack.prompt teachBack.flawedInference befund'],
    ['ti', 'Clinical features, nail infections and athlete’s foot · Testing and diagnosis',
      'history.q03 exam actions.a03 reasons.r03 result teachBack.prompt teachBack.flawedInference'],
    ['na', 'Treatment types, fungal nail infections, injury as a mimic and nail regrowth',
      'history.q01 actions.a01 reasons.r01 whatIf.hypothetical whatIf.discussion therapy'],
    ['ns', 'Abstract, Results, comparison of nail diagnostic methods', 'actions.a02 oberarzt'],
    ['ger', '§3.8.1 Laborkontrollen, p. 24, liver and kidney disease before systemic treatment', 'therapy']
  ),
  'sim-009': map(
    ['The German S3 guideline 013-028 expired on 2025-01-31, so the 2026 international guideline is used. NSAID and ACE inhibitor use were not asked.'],
    ['ur', '§3 Definition and Table 6, wheal duration and classification of chronic disease',
      'complaint history.q01 history.q02 exam reasons.r02 feedback result befund whatIf.hypothetical whatIf.discussion'],
    ['ur', '§4 Diagnosis, Table 8, limited routine tests and tests guided by history',
      'history.q03 actions.a01 actions.a03 reasons.r01 result oberarzt teachBack.prompt teachBack.flawedInference'],
    ['ur', 'Table 11, UAS7, and treatment section on aggravating NSAIDs and sedating first-generation H1 antihistamines',
      'actions.a02 reasons.r03 oberarzt therapy'],
    ['uv', 'Abstract, Results and Conclusions, wheal duration, skin pain and residual discolouration',
      'whatIf.hypothetical whatIf.discussion']
  ),
  'sim-010': map(
    ['Nikolsky sign, affected body surface and genital mucosa are not documented. The emergency handover needs checking against the local protocol. No culprit is recorded.'],
    ['en', 'Recommendation 3.3 and Chapter 3, Hinweise zur Identifikation/Eingrenzung des auslösenden Agens, p. 29, stop every potential culprit at once, latency 4–28 days',
      'history.q02 actions.a03 reasons.r01 result teachBack.prompt teachBack.flawedInference whatIf.hypothetical whatIf.discussion befund'],
    ['en', 'Recommendation 3.4, p. 32, dermatology and ophthalmology review within 24 hours',
      'history.q03 exam reasons.r02 oberarzt result'],
    ['dr', '1.1.1, tables 2 and 3, uncomplicated exanthem versus painful eruption with mucosal erosions',
      'complaint history.q01 history.q03 exam reasons.r02 result oberarzt befund'],
    ['dr', '1.2.3, structured documentation of suspected drug allergy',
      'actions.a03 reasons.r03 oberarzt teachBack.prompt'],
    ['dr', '1.4.1–2, immediate hospital care and specialist allergy referral, and 1.3, patient information',
      'actions.a01 actions.a02 feedback result therapy']
  ),
  'sim-011': map(
    ['Growth is reported, not measured, and dermoscopy is outstanding. No histology or malignancy is assumed. A local referral timeframe needs a physician decision.'],
    ['pv', '§8.3.1.1, recommendation 8.21, dermoscopy for pigmented lesions', 'actions.a01 reasons.r01 result whatIf.discussion'],
    ['pv', '§8.3.3.2, recommendations 8.33–8.35, complete excision with a small margin on suspicion of melanoma',
      'actions.a02 result oberarzt therapy'],
    ['me', '1.7.1, weighted seven-point checklist, change in size, irregular colour and shape, and diameter',
      'complaint history.q01 history.q02 history.q03 exam actions.a02 actions.a03 reasons.r01 reasons.r02 reasons.r03 feedback result oberarzt teachBack.prompt teachBack.flawedInference whatIf.hypothetical whatIf.discussion befund'],
    ['mel', 'Abstract, diagnostic recommendations on dermoscopy and histopathological confirmation of suspected melanoma',
      'actions.a01 result oberarzt whatIf.discussion therapy']
  ),
  'sim-012': map(
    ['In Germany only griseofulvin is licensed for children and has been off the market since 2018, so systemic treatment is an off-label decision for a physician. Lymph nodes were not recorded.'],
    ['cap', '§2.3 Befallsmuster und Klinik, pp. 6–8, and §2.4 Differenzialdiagnose, p. 10, scaling, hair breakage, kerion and mimics',
      'complaint history.q01 history.q02 exam reasons.r01 feedback result befund whatIf.hypothetical whatIf.discussion'],
    ['ti', 'How it spreads and Clinical features, scalp infection and animal exposure',
      'history.q03 actions.a02 reasons.r02 result teachBack.prompt teachBack.flawedInference'],
    ['cap', '§3.1 Diagnostik, p. 11, Wood light, trichoscopy, microscopy, culture and molecular detection',
      'actions.a01 actions.a03 reasons.r03 result oberarzt teachBack.prompt teachBack.flawedInference'],
    ['cap', 'First-line Therapie, pp. 1–2, and §3.2 Therapie, p. 17, start before culture in kerion, no surgery before mycology, and §3.2.3, p. 20, off-label use in children',
      'reasons.r03 whatIf.hypothetical whatIf.discussion therapy'],
    ['cap', '§3.3.1 and §3.3.3, pp. 33–34, school attendance and family screening', 'actions.a02 oberarzt']
  )
}
