import { review } from '../shared/contract.mjs'

// Editorial references only. All patient statements, findings, examples of
// documentation and hypothetical changes were written for these simulations.
// References support clinical concepts, never an individual history, a decision
// key or the junior colleague’s deliberately flawed statement.
const publications = {
  ac: {
    title: 'NICE NG198 · Acne vulgaris management', version: '2021, updated 2026-08-03',
    url: 'https://www.nice.org.uk/guidance/ng198/chapter/Recommendations'
  },
  ha: {
    title: 'DDG S2k · Handekzem · AWMF 013-053', version: '2023-02-23, valid to 2028-02-22',
    url: 'https://register.awmf.org/assets/guidelines/013-053l_S2k_Diagnostik-Praevention-Therapie-Handekzem_2023-05.pdf'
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
    url: 'https://pubmed.ncbi.nlm.nih.gov/32655844/'
  },
  psde: {
    title: 'S3 · Psoriasis vulgaris, adapted from EuroGuiDerm · AWMF 013-001, part 1', version: '2025 update, JDDG 2026',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12800869/'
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
    url: 'https://pubmed.ncbi.nlm.nih.gov/20927234/'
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
    title: 'DDG S2k · Rosazea · AWMF 013-065', version: '2022-01-28, valid to 2026-12-31',
    url: 'https://register.awmf.org/assets/guidelines/013-065l_S2k_Rosazea_2022-02.pdf'
  },
  eye: {
    title: 'British Association of Dermatologists · Management of rosacea', version: '2021',
    url: 'https://academic.oup.com/bjd/article/185/4/725/6599936'
  },
  ger: {
    title: 'DDG S1 · Onychomykose · AWMF 013-003', version: '5.1, 2022-05-12, extended to 2027-04-30',
    url: 'https://register.awmf.org/assets/guidelines/013-003l_S1_Onychomykose_2022-09_1.pdf'
  },
  ns: {
    title: 'Diagnostic methods for onychomycosis · PMID 26667504', version: '2015',
    url: 'https://pubmed.ncbi.nlm.nih.gov/26667504/'
  },
  ur: {
    title: 'International urticaria guideline · Allergy · doi 10.1111/all.70210', version: '2026',
    url: 'https://onlinelibrary.wiley.com/doi/10.1111/all.70210'
  },
  uv: {
    title: 'UCARE prospective study of urticarial vasculitis and chronic spontaneous urticaria · PMID 37364667', version: '2023',
    url: 'https://pubmed.ncbi.nlm.nih.gov/37364667/'
  },
  enS3: {
    title: 'DDG S3 · Epidermale Nekrolyse · AWMF 013-103, part 1', version: '1.0, 2024-09-16, valid to 2027-12-31',
    url: 'https://onlinelibrary.wiley.com/doi/full/10.1111/ddg.15515_g'
  },
  dr: {
    title: 'NICE CG183 · Drug allergy diagnosis and management', version: '2014-09-03',
    url: 'https://www.nice.org.uk/guidance/cg183/chapter/1-Recommendations'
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
    title: 'DDG S1 · Tinea capitis · AWMF 013-033', version: '4, 2025-12-16, published 2026, valid to 2030-12-15',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13636113/'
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
    ['Check local referral guidance and pregnancy precautions once the product is known. Review distress and scarring independently of lesion count.'],
    ['ac', '1.5.1 and 1.5.4–8, first-line options, time to benefit, irritation and pregnancy precautions',
      'complaint history.q01 history.q02 exam actions.a01 reasons.r01 reasons.r02 feedback result oberarzt teachBack.prompt teachBack.flawedInference befund therapy'],
    ['ac', '1.4, referral for scarring and distress, and 1.5.12, review at 12 weeks',
      'history.q03 actions.a02 actions.a03 reasons.r03 oberarzt whatIf.hypothetical whatIf.discussion befund therapy']
  ),
  'sim-002': map(
    ['Check wet work exposure and glove materials against actual occupational practice. Distinguish patch test indication, sensitisation and occupational relevance.'],
    ['ha', '§3.2 Anamnese, körperliche Untersuchung und Diagnostik, exposure history and patch testing, pp. 14–18',
      'complaint history.q01 history.q02 history.q03 exam actions.a01 actions.a02 reasons.r01 reasons.r03 feedback result oberarzt teachBack.prompt teachBack.flawedInference befund'],
    ['ha', 'Table 2, occupational risks, and section Berufsbedingtes HE, workplace prevention',
      'history.q01 history.q03 actions.a03 reasons.r02 result therapy'],
    ['ha', '§3.2, examination of the feet and differential diagnosis of fungal disease',
      'whatIf.hypothetical whatIf.discussion']
  ),
  'sim-003': map(
    ['Confirm local sampling technique after steroid exposure. The observational series illustrates mimicry without estimating this patient’s probability of infection.'],
    ['ti', 'Clinical features, skin infections · How it spreads · Testing and diagnosis',
      'complaint history.q01 history.q03 exam actions.a01 actions.a02 actions.a03 reasons.r02 reasons.r03 result oberarzt teachBack.prompt teachBack.flawedInference befund therapy'],
    ['ts', 'Abstract, Results, prior corticosteroids and initial attribution to eczema',
      'history.q02 reasons.r01 reasons.r02 feedback result oberarzt teachBack.prompt teachBack.flawedInference'],
    ['na', 'Treatment types, ringworm on the scalp, and warning about steroid creams',
      'history.q02 whatIf.hypothetical whatIf.discussion therapy'],
    ['cap', 'Klinik and Diagnostik, hair breakage and examination of scalp and hair',
      'whatIf.hypothetical whatIf.discussion']
  ),
  'sim-004': map(
    ['Assess the fissures independently. Confirm local rheumatology pathway. No DLQI value or severity category has been assigned.'],
    ['psde', 'Schweregrad, Upgrade-Kriterien, involvement of hands and functional impairment',
      'complaint history.q01 actions.a01 reasons.r01 feedback result oberarzt teachBack.prompt teachBack.flawedInference befund'],
    ['ps', '1.2.1.1–8, extent, affected sites and impact on daily life',
      'history.q01 history.q03 exam actions.a01 actions.a03 reasons.r01 result oberarzt'],
    ['ps', '1.2.2.1–3, assessment for psoriatic arthritis and referral on suspicion',
      'history.q02 actions.a02 reasons.r02 whatIf.hypothetical whatIf.discussion'],
    ['ha', '§3.2, examination of the hands and differential diagnosis including psoriasis',
      'exam reasons.r03 result oberarzt'],
    ['ps', '1.3.1, topical treatment selection, practical support and review', 'therapy']
  ),
  'sim-005': map(
    ['Trichoscopy evidence concerns women with patterned loss versus chronic shedding. Review applicability to acute shedding and avoid inferring deficiency from diet.'],
    ['hair', 'pp. 1–2, What causes telogen effluvium? and How is telogen effluvium diagnosed?',
      'complaint history.q01 history.q02 actions.a01 actions.a03 reasons.r03 feedback result oberarzt teachBack.prompt teachBack.flawedInference whatIf.hypothetical whatIf.discussion therapy'],
    ['tricho', 'Abstract, Methods and Results, regional trichoscopy in patterned loss versus chronic telogen effluvium',
      'history.q03 exam actions.a02 reasons.r02 result befund'],
    ['hair2', 'Materials and Methods, Results and Table/Fig-2, febrile illness, crash diet and concomitant causes',
      'history.q01 history.q02 history.q03 actions.a01 actions.a03 reasons.r01 feedback result oberarzt teachBack.prompt teachBack.flawedInference whatIf.discussion therapy']
  ),
  'sim-006': map(
    ['Review age limits, consent for examination, contact definitions and local outbreak rules. No mite, burrow or confirmed infestation is asserted.'],
    ['sc2', 'Table 1, A3 direct visualisation, B3 and C1 distribution and history features H1 and H2, differential caveat',
      'complaint history.q01 history.q02 exam actions.a01 actions.a03 reasons.r01 reasons.r03 feedback result oberarzt teachBack.prompt teachBack.flawedInference befund'],
    ['sc', 'Klinische Symptomatik and Diagnostik, 1. Differenzialdiagnostik, childhood eczema and clinical signs',
      'history.q01 history.q03 exam reasons.r03 result befund'],
    ['sc', 'Inkubationszeit, Therapie and Infektionsschutz und Hygienemaßnahmen, 3. Umgang mit Kontaktpersonen',
      'history.q02 actions.a02 reasons.r02 oberarzt whatIf.hypothetical whatIf.discussion therapy']
  ),
  'sim-007': map(
    ['German guideline validity ends 2026-12-31. Check for a successor before release and confirm the local acute visual loss pathway.'],
    ['ro', '§4 Klinik, Einteilung nach Phänotypen, and §7 Allgemeine Maßnahmen, triggers and skin care',
      'complaint history.q01 history.q02 exam actions.a01 actions.a03 reasons.r01 reasons.r02 feedback result oberarzt teachBack.prompt teachBack.flawedInference befund therapy'],
    ['ro', 'Okuläre Rosazea Klinik, symptoms and eyelid findings',
      'history.q03 actions.a02 reasons.r03 result oberarzt befund therapy'],
    ['eye', 'R19–23, ocular rosacea, especially R23 on reduced vision and referral',
      'history.q03 reasons.r03 whatIf.hypothetical whatIf.discussion therapy']
  ),
  'sim-008': map(
    ['Check the specimen site and testing sequence locally. Review comedication and contraindications before discussing systemic options.'],
    ['ger', '§2.4 Differenzialdiagnose and §3.1 Diagnostik, nail sampling and laboratory confirmation',
      'complaint history.q01 history.q02 exam actions.a01 actions.a02 reasons.r01 reasons.r02 feedback result oberarzt teachBack.prompt teachBack.flawedInference whatIf.discussion befund'],
    ['ti', 'Clinical features, nail infections and athlete’s foot · Testing and diagnosis',
      'history.q03 exam actions.a03 reasons.r03 result teachBack.prompt teachBack.flawedInference'],
    ['na', 'Treatment types, fungal nail infections, injury as a mimic and nail regrowth',
      'history.q01 reasons.r01 whatIf.hypothetical whatIf.discussion therapy'],
    ['ns', 'Abstract, Results, comparison of nail diagnostic methods', 'actions.a02 oberarzt'],
    ['ger', '§3.8 Systemische Therapie, interaction tables 7 and 8', 'therapy']
  ),
  'sim-009': map(
    ['Check inducible triggers, angioedema history and work safety. Persistent painful lesions need differential assessment before assigning a subtype.'],
    ['ur', '§3 Definition and Table 6, wheal duration and classification of chronic disease',
      'complaint history.q01 history.q02 exam reasons.r02 feedback result befund whatIf.hypothetical whatIf.discussion'],
    ['ur', '§4 Diagnosis, Table 8, subtype-specific routine and extended diagnostic tests',
      'history.q03 actions.a01 actions.a03 reasons.r01 result oberarzt teachBack.prompt teachBack.flawedInference'],
    ['ur', 'Table 11, UAS7, and treatment section on sedating first-generation H1 antihistamines',
      'actions.a02 reasons.r03 oberarzt therapy'],
    ['uv', 'Abstract, Results and Conclusions, wheal duration, skin pain and residual discolouration',
      'whatIf.hypothetical whatIf.discussion']
  ),
  'sim-010': map(
    ['Review emergency handover against local protocol. No choice should delay transfer for drug reconciliation. Recheck timing before recording any culprit.'],
    ['enS3', 'Diagnostik und initiales Management, Basisdiagnostik bei Verdacht auf EN and Identifikation/Eingrenzung des auslösenden Agens',
      'history.q01 history.q02 history.q03 exam actions.a03 reasons.r01 reasons.r02 result oberarzt teachBack.prompt teachBack.flawedInference whatIf.discussion'],
    ['dr', '1.1.1, tables 2 and 3, uncomplicated exanthem versus painful eruption with mucosal erosions',
      'complaint history.q01 history.q03 exam reasons.r02 result oberarzt befund'],
    ['dr', '1.1.1–3, interval from exposure and competing causes, and 1.2.3, structured documentation',
      'history.q02 actions.a03 reasons.r01 reasons.r03 result oberarzt teachBack.prompt teachBack.flawedInference whatIf.hypothetical whatIf.discussion befund'],
    ['dr', '1.4.1–2, immediate hospital care and specialist allergy referral, and 1.3, patient information',
      'actions.a01 actions.a02 actions.a03 feedback result whatIf.discussion therapy']
  ),
  'sim-011': map(
    ['Verify the German urgent referral and sampling pathway. UK checklist features inform reasoning only. No measured growth, histology or malignancy is assumed.'],
    ['me', '1.7.1, weighted seven-point checklist, change in size, irregular colour and shape, and diameter',
      'complaint history.q01 history.q02 history.q03 exam actions.a02 actions.a03 reasons.r01 reasons.r02 reasons.r03 feedback result oberarzt teachBack.prompt teachBack.flawedInference whatIf.hypothetical whatIf.discussion befund'],
    ['mel', 'Abstract, diagnostic recommendations on dermoscopy and histopathological confirmation of suspected melanoma',
      'actions.a01 result oberarzt whatIf.discussion therapy'],
    ['me', '1.7.1–2, suspected cancer referral for melanoma and suspicious dermoscopy',
      'actions.a01 actions.a02 actions.a03 result therapy']
  ),
  'sim-012': map(
    ['Check local access to mycology, paediatric licences and interactions. Review urgency for suspected kerion without awaiting species confirmation.'],
    ['cap', 'Klinik and Differenzialdiagnose, scaling, focal hair loss and inflammatory mimics',
      'complaint history.q01 history.q02 exam reasons.r01 feedback result befund whatIf.hypothetical'],
    ['ti', 'How it spreads and Clinical features, scalp infection and animal exposure',
      'history.q03 actions.a02 reasons.r02 result oberarzt teachBack.prompt teachBack.flawedInference'],
    ['cap', 'Diagnostik, trichoscopy and specimen selection for direct microscopy, culture and molecular detection',
      'actions.a01 actions.a03 reasons.r03 result oberarzt teachBack.prompt teachBack.flawedInference'],
    ['cap', 'Behandlungsbeginn, severe inflammatory presentations, and Therapie, systemic treatment and follow-up',
      'reasons.r03 whatIf.hypothetical whatIf.discussion therapy']
  )
}
