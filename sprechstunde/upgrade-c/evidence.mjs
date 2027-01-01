import { statements } from '../simulations/checks.mjs'
import { v2Visits } from './index.mjs'
// Clinical reading only. No image licence or physician decision follows from a reference.
// accessed dates record when the page was opened for this draft, not a clinical review.

export const publications = {
  mil: {
    title: 'DermNet · Milium',
    version: 'clinical reading, accessed 2027-01-01',
    url: 'https://dermnetnz.org/topics/milium',
    section: 'Neonatal milia, clinical features and treatment'
  },
  nhsnew: {
    title: 'NHS · When to get urgent medical help for babies and children under 5',
    version: 'accessed 2027-01-01',
    url: 'https://www.nhs.uk/baby/health/when-to-get-urgent-medical-help-for-babies-and-children-under-5/',
    section: 'Fever, feeding and responsiveness'
  },
  syr: {
    title: 'DermNet · Syringoma',
    version: 'clinical reading, accessed 2027-01-01',
    url: 'https://dermnetnz.org/topics/syringoma',
    section: 'Clinical features and treatment'
  },
  sebh: {
    title: 'DermNet · Sebaceous hyperplasia',
    version: 'clinical reading, accessed 2027-01-01',
    url: 'https://dermnetnz.org/topics/sebaceous-hyperplasia',
    section: 'Clinical features, dermoscopy and differential diagnosis'
  },
  bcc: {
    title: 'DermNet · Basal cell carcinoma dermoscopy',
    version: 'clinical reading, accessed 2027-01-01',
    url: 'https://dermnetnz.org/topics/basal-cell-carcinoma-dermoscopy',
    section: 'Arborising vessels and ulceration'
  },
  tag: {
    title: 'DermNet · Skin tag',
    version: 'clinical reading, accessed 2027-01-01',
    url: 'https://dermnetnz.org/topics/skin-tag',
    section: 'Clinical features and treatment'
  },
  wart: {
    title: 'DermNet · Viral wart',
    version: 'clinical reading, accessed 2027-01-01',
    url: 'https://dermnetnz.org/topics/viral-wart',
    section: 'Filiform warts'
  },
  cnh: {
    title: 'DermNet · Chondrodermatitis nodularis',
    version: 'clinical reading, accessed 2027-01-01',
    url: 'https://dermnetnz.org/topics/chondrodermatitis-nodularis',
    section: 'Clinical features, pressure relief and biopsy'
  },
  scc: {
    title: 'DermNet · Squamous cell carcinoma',
    version: 'clinical reading, accessed 2027-01-01',
    url: 'https://dermnetnz.org/topics/squamous-cell-carcinoma',
    section: 'Ear lesions and biopsy'
  },
  jpd: {
    title: 'DermNet · Juvenile plantar dermatosis',
    version: 'clinical reading, accessed 2027-01-01',
    url: 'https://dermnetnz.org/topics/juvenile-plantar-dermatosis',
    section: 'Distribution, footwear and treatment'
  },
  tinea: {
    title: 'S1 Tinea der freien Haut · AWMF 013-002',
    version: 'last revision 2008-10, expired 2013-12, revision registered 2025-09-15, planned completion 2026-12-31 not met, full text still not replaced, rechecked 2027-01-01',
    url: 'https://www.oegstd.at/net/images/doc/leitlinien/013-002.pdf',
    section: 'Microscopy, culture, deep infection and systemic treatment'
  },
  tped: {
    title: 'Tinea pedis, updated review · Drugs Context · PMC10321471',
    version: '2023',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10321471/',
    section: 'Diagnosis and systemic antifungal therapy'
  },
  tinc: {
    title: 'Tinea incognito, challenges in diagnosis and management, review · J Clin Med · PMC11172699',
    version: '2024',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11172699/',
    section: 'Pathogenesis and clinical features'
  },
  lst: {
    title: 'DermNet · Lichen striatus',
    version: 'clinical reading, accessed 2027-01-01',
    url: 'https://dermnetnz.org/topics/lichen-striatus',
    section: 'Clinical features, course and differential diagnosis'
  },
  morph: {
    title: 'DermNet · Morphoea',
    version: 'clinical reading, accessed 2027-01-01',
    url: 'https://dermnetnz.org/topics/morphoea',
    section: 'Linear morphoea and complications'
  },
  pilo: {
    title: 'DermNet · Pilomatricoma',
    version: 'clinical reading, accessed 2027-01-01',
    url: 'https://dermnetnz.org/topics/pilomatricoma',
    section: 'Clinical features, tent sign and excision'
  },
  cyst: {
    title: 'DermNet · Epidermoid cyst',
    version: 'clinical reading, accessed 2027-01-01',
    url: 'https://dermnetnz.org/topics/epidermoid-cyst',
    section: 'Punctum and fluctuance'
  },
  gc: {
    title: 'DermNet · Papular acrodermatitis of childhood',
    version: 'clinical reading, accessed 2027-01-01',
    url: 'https://dermnetnz.org/topics/papular-acrodermatitis-of-childhood',
    section: 'Distribution, course and investigations'
  },
  scab: {
    title: 'RKI-Ratgeber · Skabies',
    version: '2025-05-27',
    url: 'https://www.rki.de/DE/Aktuelles/Publikationen/RKI-Ratgeber/Ratgeber/Ratgeber_Skabies.html',
    section: 'Klinik, Juckreiz und Übertragung'
  },
  mast: {
    title: 'DermNet · Mastocytoma',
    version: 'clinical reading, accessed 2027-01-01',
    url: 'https://dermnetnz.org/topics/mastocytoma',
    section: 'Darier sign, triggers and course'
  },
  mastc: {
    title: 'ECNM/AAAAI/EAACI consensus · Cutaneous manifestations in patients with mastocytosis',
    version: '2016',
    url: 'https://www.jacionline.org/article/S0091-6749(15)01258-0/fulltext',
    section: 'Mastocytoma and Darier testing in young children'
  },
  anaph: {
    title: 'NHS · Anaphylaxis',
    version: 'accessed 2027-01-01',
    url: 'https://www.nhs.uk/conditions/anaphylaxis/',
    section: 'Breathing and circulatory warning signs'
  },
  sau: {
    title: 'S2k Staphylococcus aureus Infektionen der Haut · AWMF 013-038',
    version: '2011-09, historical, later guidance preferred where they differ',
    url: 'https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Aerzte/Leitlinien/013-038l_S2k_Staphyococcus_aureus_2011-09.pdf',
    section: 'Deep infection, culture and systemic treatment'
  },
  idsa: {
    title: 'IDSA · Skin and soft tissue infections guideline',
    version: '2014, United States practice, not a German licence text',
    url: 'https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/',
    section: 'Impetigo and ecthyma, erysipeloid'
  },
  yb: {
    title: 'CDC Yellow Book · Post-travel dermatologic conditions',
    version: '2025-04-23',
    url: 'https://www.cdc.gov/yellow-book/hcp/post-travel-evaluation/post-travel-dermatologic-conditions.html',
    section: 'Pyoderma and ecthyma'
  },
  ficef: {
    title: 'Fachinformation · Cefalexin 500 mg/1000 mg Filmtabletten',
    version: 'accessed 2027-01-01',
    url: 'https://www.fachinfo.de/fi/pdf/003175',
    section: '4.1–4.3 skin and soft tissue, adult dose, penicillin cross-allergy'
  },
  fiamox: {
    title: 'Fachinformation · Amoxicillin 500/750/1000 mg Filmtabletten',
    version: '2026-05',
    url: 'https://www.fachinfo.de/fi/pdf/000113',
    section: '4.1–4.4 indications, official guidelines, hypersensitivity'
  },
  rkiwz: {
    title: 'RKI · Wiederzulassung zu Gemeinschaftseinrichtungen',
    version: '2026-10-23',
    url: 'https://www.rki.de/DE/Aktuelles/Publikationen/RKI-Ratgeber/Wiederzulassung/Wiederzulassung_Tabelle.pdf?__blob=publicationFile&v=9',
    section: 'Impetigo contagiosa, § 34 IfSG'
  },
  ifsg34: {
    title: 'IfSG § 34 · Gemeinschaftseinrichtungen',
    version: 'current consolidated text, accessed 2027-01-01',
    url: 'https://www.gesetze-im-internet.de/ifsg/__34.html',
    section: 'Abs. 1 und Abs. 6'
  },
  cdcswim: {
    title: 'CDC · Preventing hot tub rash',
    version: 'page dated 2025-05-30',
    url: 'https://www.cdc.gov/healthy-swimming/prevention/preventing-hot-tub-rash.html',
    section: 'Symptoms, course and prevention'
  },
  pf: {
    title: 'Dermoscopy assisting diagnosis of Pseudomonas folliculitis · PMC5193203',
    version: '2016',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5193203/',
    section: 'Clinical description'
  },
  gnf: {
    title: 'Acne-like Eruptions: Disease Features and Differential Diagnosis',
    version: '2023, Cosmetics 10:89, CC BY 4.0',
    url: 'https://www.mdpi.com/2079-9284/10/3/89',
    section: '3.2 Gram-negative folliculitis'
  },
  ac: {
    title: 'DDG S2k · Therapie der Akne · AWMF 013-017',
    version: '3.0, 2026-08-01, valid to 2031-07-31',
    url: 'https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Leitlinien/013-017l_S2k_Therapie-Akne_2026-08_compressed.pdf',
    section: 'Antibiotic duration and combination therapy'
  },
  cap: {
    title: 'S1 Tinea capitis · AWMF 013-033',
    version: '4.0, 2025-12-16, valid to 2030-12-15',
    url: 'https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-033l_S1_Tinea_capitis_2026-01-komprimiert.pdf',
    section: 'Zoophilic species, sampling and species-directed systemic treatment'
  },
  fiterb: {
    title: 'Fachinformation · Terbinafin 250 mg Tabletten',
    version: '2026-09',
    url: 'https://www.fachinfo.de/fi/pdf/009156',
    section: '4.1–4.4 adult dose, liver disease, children not recommended'
  },
  onych: {
    title: 'S1 Onychomykose · AWMF 013-003',
    version: '5.1, 2022-05-12, valid to 2027-04-30',
    url: 'https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-003k_S1_Onychomykose_2022-09_1.pdf',
    section: 'Culture before systemic treatment'
  },
  mf: {
    title: 'Malassezia folliculitis, pathogenesis and diagnostic challenges · PMC11633069',
    version: '2024',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11633069/',
    section: 'Case and diagnosis'
  },
  yeast: {
    title: 'DermNet · Malassezia folliculitis',
    version: 'clinical reading, accessed 2027-01-01',
    url: 'https://dermnetnz.org/topics/malassezia-folliculitis',
    section: 'Diagnosis and microscopy'
  },
  mfr: {
    title: 'Malassezia Folliculitis: An Underdiagnosed Mimicker of Acneiform Eruptions · PMC12471122',
    version: '2025, review, reports the 2023 EADV position statement',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12471122/',
    section: '6. Management'
  },
  gnfiso: {
    title: 'Böni, Treatment of gram-negative folliculitis in patients with acne · Am J Clin Dermatol',
    version: '2003, abstract only',
    url: 'https://doi.org/10.2165/00128071-200304040-00005',
    section: 'Abstract'
  },
  cox: {
    title: 'Eczema coxsackium and unusual cutaneous findings in an enterovirus outbreak · PMC4074616',
    version: '2013',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4074616/',
    section: 'Eczema coxsackium morphology'
  },
  hfmd: {
    title: 'RKI-Ratgeber · Hand-Fuß-Mund-Krankheit',
    version: '2025-03-13, updated text published in Epidemiologisches Bulletin 11/2025',
    url: 'https://www.rki.de/DE/Aktuelles/Publikationen/RKI-Ratgeber/Ratgeber/Ratgeber_HFMK.html',
    section: 'Klinik, Hygiene, Kita und fehlende bundesweite Meldepflicht'
  },
  ecrev: {
    title: 'Eczema coxsackium versus eczema herpeticum in children with atopic dermatitis, narrative review · PMC13926215',
    version: '2026, reports the NICE guideline CG57 and the 2025 expert algorithm',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13926215/',
    section: 'Management When the Diagnosis Remains Uncertain'
  },
  msdcmc: {
    title: 'MSD Manual Professional · Chronic mucocutaneous candidiasis',
    version: 'modified 2026-11, clinical reference work, not a guideline',
    url: 'https://www.msdmanuals.com/professional/immunology-allergic-disorders/immunodeficiency-disorders/chronic-mucocutaneous-candidiasis',
    section: 'Diagnosis and treatment'
  },
  eh: {
    title: 'NHS · Eczema herpeticum',
    version: 'accessed 2027-01-01',
    url: 'https://www.nhs.uk/conditions/eczema-herpeticum/',
    section: 'Urgent assessment'
  },
  orfcdc: {
    title: 'CDC · About orf virus',
    version: 'page dated 2024-05-13',
    url: 'https://www.cdc.gov/orf-virus/about/',
    section: 'Signs, testing and wound care'
  },
  orf: {
    title: 'Human orf after lamb exposure · PMC10908620',
    version: '2024, case report, not a guideline',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10908620/',
    section: 'Clinical course'
  },
  cmc: {
    title: 'Progress in molecular diagnosis and treatment of chronic mucocutaneous candidiasis · PMC10847319',
    version: '2024, CC BY',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10847319/',
    section: 'Diagnostic approach to CMC'
  },
  ntm: {
    title: 'Cutaneous nontuberculous mycobacteria infections following cosmetic procedures · PMC12065458',
    version: '2025',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12065458/',
    section: 'Culture, incubation and delayed diagnosis'
  },
  ntmcdc: {
    title: 'CDC MMWR · Nontuberculous mycobacteria infections after cosmetic surgery procedures · PMC10824548',
    version: '2024',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10824548/',
    section: 'Case definition by culture'
  },
  tb: {
    title: 'RKI-Ratgeber · Tuberkulose',
    version: '2026-08-21',
    url: 'https://www.rki.de/DE/Aktuelles/Publikationen/RKI-Ratgeber/Ratgeber/Ratgeber_Tuberkulose.html',
    section: 'Meldepflicht'
  },
  tbfd: {
    title: 'RKI Falldefinition Tuberkulose 2026',
    version: '2025-03-01',
    url: 'https://www.rki.de/DE/Themen/Infektionskrankheiten/Meldewesen/Falldefinitionen/Downloads/Tuberkulose.pdf?__blob=publicationFile&v=3',
    section: 'NTM excluded from TB notification'
  },
  hsv: {
    title: '2024 European guidelines for the management of genital herpes',
    version: '2024',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11934026/',
    section: 'Laboratory confirmation, recurrent disease, counselling'
  },
  fiaci: {
    title: 'Fachinformation · Aciclovir 200 mg Tabletten',
    version: 'accessed 2027-01-01',
    url: 'https://www.fachinfo.de/fi/pdf/011761',
    section: '4.1–4.2 genital herpes treatment and prophylaxis'
  },
  syph: {
    title: '2020 European guideline on the management of syphilis · IUSTI',
    version: '2020',
    url: 'https://iusti.org/wp-content/uploads/2026/03/2020-Syphilis-guideline.pdf',
    section: 'Primary syphilis and ulcer work-up'
  },
  fipodo: {
    title: 'Fachinformation · Podophyllotoxin 1.5 mg/g cream (Wartec)',
    version: '2018-11',
    url: 'https://www.fachinfo.de/fi/pdf/012384',
    section: '4.3 open or bleeding wounds, 4.4 warnings, 4.6 pregnancy'
  },
  kst: {
    title: 'Korean sexually transmitted infection guideline, viral infections, 2023 revision · Investig Clin Urol · PMC10789539',
    version: '2024, Korean practice',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10789539/',
    section: 'Anogenital warts, diagnosis'
  },
  agw: {
    title: 'Position statement for the diagnosis and management of anogenital warts · JEADV · PMC6593709',
    version: '2019, expert position statement',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6593709/',
    section: 'Guidance for the diagnosis of anogenital warts'
  },
  nicec: {
    title: 'NICE NG141 · Cellulitis and erysipelas, antimicrobial prescribing',
    version: '2019, United Kingdom practice, accessed 2027-01-01',
    url: 'https://www.nice.org.uk/guidance/ng141/chapter/Recommendations',
    section: 'Reassessment and referral'
  },
  hpv: {
    title: '2019 IUSTI-Europe guideline for the management of anogenital warts',
    version: '2019, listed as under review, rechecked 2027-01-01, no replacement published',
    url: 'https://iusti.org/wp-content/uploads/2026/03/IUSTIHPVGuidelines2020.pdf',
    section: 'Diagnosis, atypical lesions and partner assessment'
  }
}

export const matrix = {
  'sim-835': ['mil', 'nhsnew'],
  'sim-836': ['syr', 'mil'],
  'sim-837': ['sebh', 'bcc'],
  'sim-838': ['tag', 'wart'],
  'sim-839': ['cnh', 'scc'],
  'sim-840': ['jpd', 'tinea', 'tped', 'fiterb'],
  'sim-841': ['lst', 'morph'],
  'sim-842': ['pilo', 'cyst'],
  'sim-843': ['gc', 'scab', 'nhsnew'],
  'sim-844': ['mast', 'mastc', 'anaph'],
  'sim-901': ['sau', 'nicec', 'idsa', 'yb', 'ficef', 'rkiwz', 'ifsg34'],
  'sim-902': ['idsa', 'fiamox'],
  'sim-903': ['cdcswim', 'pf'],
  'sim-904': ['gnf', 'sau', 'ac', 'gnfiso'],
  'sim-905': ['tinea', 'tinc', 'fiterb'],
  'sim-906': ['cap', 'tinea', 'fiterb'],
  'sim-907': ['tinea', 'tinc', 'onych', 'fiterb'],
  'sim-908': ['mf', 'yeast', 'ac', 'mfr'],
  'sim-909': ['cox', 'ecrev', 'hfmd', 'eh', 'nhsnew', 'rkiwz'],
  'sim-910': ['orfcdc', 'orf'],
  'sim-911': ['cmc', 'msdcmc'],
  'sim-912': ['ntm', 'ntmcdc', 'tb', 'tbfd'],
  'sim-913': ['hsv', 'fiaci', 'syph'],
  'sim-914': ['hpv', 'kst', 'agw', 'fipodo', 'syph']
}

const untilOf = version => version.match(/valid to (\S+)/)?.[1] ?? version.match(/gültig bis[: ]+(\S+)/i)?.[1] ?? null

export function references(id, today = '2027-01-01') {
  const keys = matrix[id]
  if (!keys) throw Error('Unknown visit ' + id)
  const visit = v2Visits.find(v => v.id === id)
  const citations = Object.values(statements(visit)).flatMap(s => s.refs)
  return keys.map(key => {
    const pub = publications[key]
    if (!pub) throw Error('Unknown source ' + key)
    const until = untilOf(pub.version)
    const expired = /expired|historical|under review|not yet replaced/i.test(pub.version) || (until ? until < today : false)
    return {
      id: key, key, title: pub.title, version: pub.version, url: pub.url, section: pub.section,
      places: [...new Set([pub.section, ...citations.filter(([k]) => k === key).map(([, place]) => place)])],
      validity: until || expired ? { until: until ?? null, expired } : null
    }
  })
}
