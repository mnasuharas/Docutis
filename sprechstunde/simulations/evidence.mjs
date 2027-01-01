import { review } from '../shared/contract.mjs'
import { statements } from './checks.mjs'
import { simulations } from './index.mjs'

// Every clinical statement in a visit names its own sources, see st() in format.mjs. This file holds the publications
// and derives the field map from the visits, so the two can never drift apart.
// Patient statements, findings, results and review scenes are invented and carry no source.
export const publications = {
  eye: { title: 'NHS · Eye pain', version: 'accessed 2026-12-30', url: 'https://www.nhs.uk/symptoms/eye-pain/' },
  ac: {
    title: 'DDG S2k · Therapie der Akne · AWMF 013-017', version: '3.0, 2026-08-01, valid to 2031-07-31',
    url: 'https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Leitlinien/013-017l_S2k_Therapie-Akne_2026-08_compressed.pdf'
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
  fipred: {
    title: 'Fachinformation · Prednicarbate 2.5 mg/g cream', version: '2024-05',
    url: 'https://www.fachinfo.de/fi/pdf/008313'
  },
  ro: {
    title: 'DDG S2k · Rosazea · AWMF 013-065', version: '3.0, 2022-01-28, valid to 2026-12-31',
    url: 'https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Leitlinien/013-065l_S2k_Rosazea_2022-02.pdf'
  },
  ger: {
    title: 'DDG S1 · Onychomykose · AWMF 013-003, short version', version: '5.1, 2022-05-12, valid to 2027-04-30',
    url: 'https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-003k_S1_Onychomykose_2022-09_1.pdf'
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
  },
  fiab: {
    title: 'Fachinformation · Adapalen 1 mg/g + Benzoylperoxid 25 mg/g Gel', version: '2026-06',
    url: 'https://www.fachinfo.de/fi/pdf/025943'
  },
  fitet: {
    title: 'Fachinformation · Terbinafin 250 mg Tabletten', version: '2026-09',
    url: 'https://www.fachinfo.de/fi/pdf/009155'
  },
  fitec: {
    title: 'Fachinformation · Terbinafinhydrochlorid 10 mg/g Creme', version: '2025-04',
    url: 'https://www.fachinfo.de/fi/pdf/013626'
  },
  fimom: {
    title: 'Fachinformation · Mometasonfuroat 1 mg/g Fettcreme', version: '2020-09',
    url: 'https://www.fachinfo.de/fi/pdf/020057'
  },
  fiamo: {
    title: 'Fachinformation · Amorolfin 5 % wirkstoffhaltiger Nagellack', version: '2023-08',
    url: 'https://www.fachinfo.de/fi/pdf/020303'
  },
  fiitr: {
    title: 'Fachinformation · Itraconazol 100 mg Hartkapseln', version: '2026-06',
    url: 'https://www.fachinfo.de/fi/pdf/022426'
  },
  fiket: {
    title: 'Fachinformation · Ketoconazol 20 mg/g Shampoo', version: '2022-12',
    url: 'https://www.fachinfo.de/fi/pdf/023408'
  },
  tcr: {
    title: 'Leung et al. · Tinea corporis, an updated review · PMID 32742295', version: '2020',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7375854/'
  },
  indo: {
    title: 'Trichophyton mentagrophytes ITS-Genotyp VIII / T. indotineae in Deutschland · PMID 40796670', version: '2025',
    url: 'https://pubmed.ncbi.nlm.nih.gov/40796670/'
  },
  tons: {
    title: 'Trichophyton tonsurans im Ringkampfsport in Deutschland · PMID 33835190', version: '2021',
    url: 'https://pubmed.ncbi.nlm.nih.gov/33835190/'
  },
  onysc: {
    title: 'Piraccini et al. · Dermoscopy in the diagnosis of onychomycosis · PMID 22040510', version: '2013',
    url: 'https://pubmed.ncbi.nlm.nih.gov/22040510/'
  },
  submel: {
    title: 'Mun et al. · Dermoscopy of subungual haemorrhage and nail-unit melanoma · PMID 23302009', version: '2013',
    url: 'https://pubmed.ncbi.nlm.nih.gov/23302009/'
  },
  escd: {
    title: 'ESCD · Guideline for diagnostic patch testing, update 2026 · PMID 42324086', version: '2026',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13441402/'
  },
  hdres: {
    title: 'Uter et al. · Diagnostics and prevention of occupational allergy in hairdressers · PMID 37043158', version: '2023',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10209293/'
  },
  ivdk: {
    title: 'IVDK · Contact allergy to ingredients of hair cosmetics, 1995 to 2020 · PMID 41472370', version: '2026',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12956424/'
  },
  fimos: {
    title: 'Fachinformation · Mometasone furoate 1 mg/g ointment', version: '2020-09',
    url: 'https://www.fachinfo.de/fi/pdf/020060'
  },
  fialit: {
    title: 'Fachinformation · Alitretinoin 30 mg soft capsules', version: '2025-10',
    url: 'https://www.fachinfo.de/fi/pdf/022651'
  },
  fidelgo: {
    title: 'Fachinformation · Delgocitinib 20 mg/g cream', version: '2026-10',
    url: 'https://www.fachinfo.de/fi/pdf/025090'
  },
  ficalbet: {
    title: 'Fachinformation · Calcipotriol 50 µg/g and betamethasone 0.5 mg/g ointment', version: '2019-12',
    url: 'https://www.fachinfo.de/fi/pdf/022919'
  },
  fiprop: {
    title: 'Fachinformation · Propranolol 10, 40 and 80 mg film-coated tablets', version: '2019-08',
    url: 'https://www.fachinfo.de/fi/pdf/000629'
  },
  fimtx: {
    title: 'Fachinformation · Methotrexate 2.5 mg tablets', version: '2026-08',
    url: 'https://www.fachinfo.de/fi/pdf/008780'
  },
  fimetro: {
    title: 'Fachinformation · Metronidazole 7.5 mg/g cream', version: '2026-06',
    url: 'https://www.fachinfo.de/fi/pdf/005237'
  },
  fiiver: {
    title: 'Fachinformation · Ivermectin 10 mg/g cream', version: '2025-03',
    url: 'https://www.fachinfo.de/fi/pdf/020649'
  },
  fibrimo: {
    title: 'Fachinformation · Brimonidine 3 mg/g gel', version: '2026-09',
    url: 'https://www.fachinfo.de/fi/pdf/020119'
  },
  fiaze: {
    title: 'Fachinformation · Azelaic acid 150 mg/g gel', version: '2021-03',
    url: 'https://www.fachinfo.de/fi/pdf/002902'
  },
  fidoxy: {
    title: 'Fachinformation · Doxycycline 40 mg modified-release capsules', version: '2026-10',
    url: 'https://www.fachinfo.de/fi/pdf/011791'
  },
  te: {
    title: 'Malkud · Telogen effluvium: a review · PMC4606321', version: '2015-09',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4606321/'
  },
  fimw5: {
    title: 'Fachinformation · Minoxidil 5 % Schaum für Frauen', version: '2026-06',
    url: 'https://www.fachinfo.de/fi/pdf/025626'
  },
  fimw2: {
    title: 'Fachinformation · Minoxidil 2 % Lösung für Frauen', version: '2024-06',
    url: 'https://www.fachinfo.de/fi/pdf/021523'
  },
  fibio: {
    title: 'Fachinformation · Biotin 5 mg Tabletten', version: '2023-03',
    url: 'https://www.fachinfo.de/fi/pdf/014641'
  },
  ficoc: {
    title: 'Fachinformation · Ethinylestradiol 0,03 mg / Dienogest 2 mg Tabletten', version: '2025-10',
    url: 'https://www.fachinfo.de/fi/pdf/009733'
  },
  sda: {
    title: 'Sunderkötter et al. · Scabies: epidemiology, diagnosis, and treatment · Dtsch Arztebl Int · PMC8743988', version: '2021-10',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8743988/'
  },
  sdr: {
    title: 'Review · Therapieresistente Skabies · PMC8858656', version: '2022',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8858656/'
  },
  fihc: {
    title: 'Fachinformation · Hydrocortison 0,5 % Creme', version: '2021-03',
    url: 'https://www.fachinfo.de/fi/pdf/014306'
  },
  fiiv: {
    title: 'Fachinformation · Ivermectin 3 mg Tabletten', version: '2026-07',
    url: 'https://www.fachinfo.de/fi/pdf/023856'
  },
  fibb: {
    title: 'Fachinformation · Benzylbenzoat 10 % Emulsion', version: '2024-10',
    url: 'https://www.fachinfo.de/fi/pdf/001503'
  },
  ficet: {
    title: 'Fachinformation · Cetirizin 10 mg Filmtabletten', version: '2024-03',
    url: 'https://www.fachinfo.de/fi/pdf/011621'
  },
  fidim: {
    title: 'Fachinformation · Dimetinden 1 mg überzogene Tabletten', version: '2024-01',
    url: 'https://www.fachinfo.de/fi/pdf/022130'
  },
  fiibu: {
    title: 'Fachinformation · Ibuprofen 400 mg Filmtabletten', version: '2025-08',
    url: 'https://www.fachinfo.de/fi/pdf/021868'
  },
  fiomz: {
    title: 'Fachinformation · Omalizumab 150/300 mg Injektionslösung', version: '2026-06',
    url: 'https://www.fachinfo.de/fi/pdf/011781'
  },
  firem: {
    title: 'Fachinformation · Remibrutinib 25 mg Filmtabletten', version: '2026-04',
    url: 'https://www.fachinfo.de/fi/pdf/025761'
  },
  fidup: {
    title: 'Fachinformation · Dupilumab 300 mg Injektionslösung', version: '2026-07',
    url: 'https://www.fachinfo.de/fi/pdf/021745'
  },
  fiallo: {
    title: 'Fachinformation · Allopurinol 100 mg/300 mg Tabletten', version: '2026-05',
    url: 'https://www.fachinfo.de/fi/pdf/000073'
  },
  fiamox: {
    title: 'Fachinformation · Amoxicillin 500 mg/750 mg/1000 mg Filmtabletten', version: '2026-05',
    url: 'https://www.fachinfo.de/fi/pdf/000113'
  },
  fiapix: {
    title: 'Fachinformation · Apixaban 5 mg Filmtabletten', version: '2026-05',
    url: 'https://www.fachinfo.de/fi/pdf/026101'
  },
  esmo: {
    title: 'ESMO · Cutaneous melanoma, clinical practice guideline · PMID 39550033', version: '2024',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7618628/'
  },
  melde: {
    title: 'S3 · Diagnostik, Therapie und Nachsorge des Melanoms · AWMF 032-024OL', version: '3.2, 2019-10, valid to 2024-10-31',
    url: 'https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Aerzte/Leitlinien/LL_Melanom_Langversion_3.2.pdf'
  },
  meltx: {
    title: 'EADO/EDF/EORTC European melanoma guideline · Part 2, treatment · PMID 39709737', version: '2024 update, published 2025, valid to 2026-12-31',
    url: 'https://pubmed.ncbi.nlm.nih.gov/39709737/'
  },
  tiny: {
    title: 'Melanomas up to 5 mm in diameter, retrospective single-centre series · PMID 34997617', version: '2022',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9546163/'
  },
  akag: {
    title: 'S3 · Umgang mit Antikoagulantien und Thrombozytenaggregationshemmern bei Operationen an der Haut · AWMF 013-085', version: '2021-01-01, valid to 2025-12-31',
    url: 'https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Aerzte/Leitlinien/013-085l_S3_Umgang-mit-Antikoagulantien-Thrombozytenaggreg.pdf'
  }
}

const checkedOn = '2026-12-31'
const cite = ([id, locator]) => { if (!publications[id]) throw Error('Unknown source ' + id); return { ...publications[id], locator } }
export const evidence = Object.fromEntries(simulations.map(d => [d.id, {
  status: review, checkedOn, gaps: d.gaps,
  fields: Object.fromEntries(Object.entries(statements(d)).map(([path, s]) => [path, s.refs.map(cite)]))
}]))

// Source list for the discussion page. The end of validity is part of the registered version.
export function sourcesFor(id, today) {
  const rows = new Map()
  for (const { refs } of Object.values(statements(simulations.find(d => d.id === id)))) for (const [key, place] of refs) {
    const row = rows.get(key) ?? { id: key, ...publications[key], places: [] }
    for (const part of place.split(/;\s*/)) if (!row.places.includes(part)) row.places.push(part)
    rows.set(key, row)
  }
  return [...rows.values()].map(row => {
    const until = row.version.match(/valid to (\S+)/)?.[1]
    row.places.sort((a, b) => a.localeCompare(b, 'de', { numeric: true }))
    return { ...row, version: row.version.replace(/, valid to .*/, ''), validity: until ? { until, expired: until < today } : null }
  })
}
