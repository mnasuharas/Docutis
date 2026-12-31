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
  },
  fiab: {
    title: 'Fachinformation · Adapalen 1 mg/g + Benzoylperoxid 25 mg/g Gel', version: '2026-06',
    url: 'https://www.fachinfo.de/fi/pdf/025943'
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
