// Sources for sim-801 to sim-818 and sim-829 to sim-834, and the lookup the catalogue needs. Same row shape as
// references() in sprechstunde/pilot/catalogue.mjs. Keys start with "u" and do not occur in any other package.
// "abstract only" means that nothing beyond the abstract was read. A mapped source is not a clinical approval.
import { statements } from '../simulations/checks.mjs'
import { v2Visits } from './index.mjs'

const pmc = n => `https://pmc.ncbi.nlm.nih.gov/articles/PMC${n}/`
const dermnet = s => 'https://dermnetnz.org/topics/' + s
const awmf = f => 'https://register.awmf.org/assets/guidelines/' + f
export const publications = {
  upkd: { title: 'DermNet · Pitted keratolysis', version: '2024-05-23', url: dermnet('pitted-keratolysis') },
  upkg: { title: 'Chronic-relapsing pitted keratolysis and glycopyrronium cream, 2 cases · Case Rep Dermatol · PMID 39980870', version: '2024', url: pmc(11666262) },
  uhyp: { title: 'AWMF 013-059 · S1 Primäre Hyperhidrose', version: '2023-07, valid to 2028-02-18', url: awmf('013-059l_S1_Definition-Therapie-primaeren-Hyperhidrose_2023-07.pdf') },
  uclm: { title: 'S1-Leitlinie · Kutane Larva migrans · GMS Infect Dis', version: '2014, no newer German version found', url: 'https://books.publisso.de/en/journals/id/volume2/id000011' },
  uprc: { title: 'Fachinformation · Prednicarbat 2,5 mg/g Creme', version: '2024-05', url: 'https://www.fachinfo.de/fi/pdf/008313' },
  uhyc: { title: 'Fachinformation · Hydrocortison 1 % Salbe', version: '2026-02', url: 'https://www.fachinfo.de/fi/detail/006443/hydrocutan-salbe-1' },
  uedf: { title: 'European Dermatology Forum · S3 guideline on topical corticosteroids in pregnancy', version: '2016, valid to 2019-06-30', url: 'https://guidelines.edf.one//uploads/attachments/cl263qnki00mflajn1mt64gok-topical-corticosteroids-in-pregnancy-2016-gl.pdf' },
  ufiv: { title: 'Fachinformation · Ivermectin 3 mg Tabletten', version: '2026-07', url: 'https://www.fachinfo.de/fi/pdf/023856' },
  ulym: { title: 'AWMF 013-044 · S2k Cutaneous Lyme borreliosis · Ger Med Sci · PMID 41195426', version: '2025', url: pmc(12584192) },
  udox: { title: 'Fachinformation · Doxycyclin 100 mg und 200 mg Tabletten', version: '2015-11, the version that could be opened', url: 'https://fachinfo.de/fi/pdf/003084/doxy-ct-100-mg-200-mg-tabletten' },
  uery: { title: 'DermNet · Erythrasma', version: '2024-06-17', url: dermnet('erythrasma') },
  uerc: { title: 'Erythrasma, pathogenesis and diagnostic challenges · Cureus · PMID 39350848', version: '2024', url: pmc(11441456) },
  uclo: { title: 'Fachinformation · Clotrimazol 10 mg/g Creme', version: '2023-08', url: 'https://www.fachinfo.de/fi/pdf/021237/antimykal-10-mg-g-creme' },
  uter: { title: 'Fachinformation · Terbinafinhydrochlorid 10 mg/g Creme', version: '2025-04', url: 'https://www.fachinfo.de/fi/pdf/013626' },
  usjw: { title: 'Fachinformation · Johanniskraut-Trockenextrakt 900 mg Filmtabletten', version: '2026-07', url: 'https://www.fachinfo.de/fi/pdf/022338/laif-r-900-balance' },
  usim: { title: 'Fachinformation · Simvastatin Filmtabletten', version: '2026-04', url: 'https://www.fachinfo.de/fi/pdf/024425/simvastatin-dura-filmtabletten' },
  uchl: { title: 'DermNet · Chilblains', version: '2026-05-26', url: dermnet('chilblains') },
  uche: { title: 'Acrocyanosis and erythema pernio, case and work-up · J Prim Care Community Health · PMID 37335086', version: '2023', url: pmc(10286157) },
  uray: { title: 'Raynaud’s phenomenon, update on pathogenesis, work-up and treatment · Vasc Specialist Int · PMID 39040029', version: '2024', url: pmc(11266082) },
  ussc: { title: 'AWMF 060-014 · S2k Systemische Sklerose', version: '2025-07-15, valid to 2030-07-14', url: awmf('060-014l_S2k_Diagnostik_Therapie_systemische_Sklerose_2025-07_1.pdf') },
  uple: { title: 'Polymorphic light eruption, pathogenesis and management · Front Med · PMID 30250845', version: '2018', url: pmc(6139322) },
  usol: { title: 'Therapies for solar urticaria, systematic review · J Clin Med · PMID 40869562', version: '2025', url: pmc(12386910) },
  ucle: { title: 'Cutaneous lupus erythematosus, update · Am J Clin Dermatol · PMID 37140884', version: '2023', url: pmc(10157137) },
  uehr: { title: 'Eczema coxsackium versus eczema herpeticum, initial assessment · Clin Cosmet Investig Dermatol · PMID 43261309', version: '2026', url: pmc(13926215) },
  uehn: { title: 'NICE QS44 · Statement 7, treatment of eczema herpeticum (children)', version: '2013', url: 'https://www.nice.org.uk/guidance/QS44/chapter/quality-statement-7-treatment-of-eczema-herpeticum' },
  uinf: { title: 'The infectious complications of atopic dermatitis, review · Ann Allergy Asthma Immunol · PMID 32771354, Table 2 only', version: '2021', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7411503/table/tbl2' },
  uads: { title: 'S3-Leitlinie Atopische Dermatitis, Teil 1 · JDDG', version: '2024, replaced by the edition of 2026-08', url: 'https://boris.unibe.ch/191600/1/J_Deutsche_Derma_Gesell_-_2024_-_Werfel_-_S3_Leitlinie_Atopische_Dermatitis_Teil_1__Allgemeine_Aspekte_topische_und.pdf' },
  uacv: { title: 'Fachinformation · Aciclovir 250 mg Pulver zur Herstellung einer Infusionslösung', version: '2023-01', url: 'https://www.everpharma.com/ger/wp-content/uploads/sites/4/2023/12/FI_Aciclovir-Noridem-250-mg-Pulver-zur-Herstellung-einer-Infusionsloesung.pdf' },
  umyc: { title: 'ECMM and ISHAM · Global guideline for the endemic mycoses · Lancet Infect Dis · PMID 34364529', version: '2021', url: pmc(9450022) },
  umar: { title: 'Mycobacterium marinum, case-based review of diagnosis and management · Microorganisms · PMID 37512971', version: '2023', url: pmc(10384600) },
  uitr: { title: 'Fachinformation · Itraconazol 100 mg Hartkapseln', version: '2026-06', url: 'https://fachinfo.de/pdf/022426' },
  upyo: { title: 'Pyogenic granuloma, diagnosis and management · Plast Reconstr Surg Glob Open · PMID 39281092', version: '2024', url: pmc(11398770) },
  uame: { title: 'Amelanotic melanoma, review · Int J Mol Sci · PMID 39519055', version: '2024', url: pmc(11546312) },
  ung: { title: 'NICE NG12 · Suspected cancer, recommendations by site', version: '2015, updated 2026-04-15', url: 'https://www.nice.org.uk/guidance/ng12/chapter/recommendations-organised-by-site-of-cancer' },
  upag: { title: 'Mammary Paget’s disease, an update · Cancers · PMID 35626023', version: '2022', url: pmc(9139704) },
  upam: { title: 'Dermatologic mimickers of Paget’s disease of the breast, systematic review · J Cutan Med Surg · PMID 40814164', version: '2025', url: pmc(13076957) },
  umam: { title: 'AWMF 032-045OL · S3 Mammakarzinom, Kurzversion 5.1', version: '2026-06, valid to 2030-12-18', url: awmf('032-045OLk_S3_Frueherkennung-Diagnostik-Therapie-Nachsorge-Mammakarzinom_2026-06.pdf') },
  umcc: { title: 'ESMO and EURACAN · Merkel-cell carcinoma guideline · ESMO Open · PMID 38796285', version: '2024', url: pmc(11145756) },
  umcd: { title: 'AWMF 032-023 · S2k Merkelzellkarzinom', version: '2023-04', url: awmf('032-023l_S2k_Merkelzellkarziom-MZK-MCC-neuroendokrines-Karzinom-der-Haut_2023-04.pdf') },
  ufde: { title: 'EADV task force · Management of folliculitis decalvans · JEADV · PMID 40230058, abstract only', version: '2025', url: 'https://pubmed.ncbi.nlm.nih.gov/40230058/' },
  ufdn: { title: 'DermNet · Folliculitis decalvans', version: '2025-12-16', url: dermnet('folliculitis-decalvans') },
  uttm: { title: 'Trichotillomania · Am J Psychiatry · PMID 27581696', version: '2016', url: pmc(5328413) },
  uttr: { title: 'Accuracy of trichoscopy in trichotillomania, systematic review · Acta Derm Venereol · PMID 34184065', version: '2021', url: pmc(9425589) },
  uglo: { title: 'Glomus tumor of the fingertips, 37 patients · J Family Med Prim Care · PMID 31041222', version: '2019', url: pmc(6482761) },
  uglm: { title: 'Glomus tumor, differential diagnosis of subungual lesions · Radiol Case Rep · PMID 39345850', version: '2024', url: pmc(11437606) },
  ucal: { title: 'European Renal Association · Calciphylaxis, diagnosis and management · Clin Kidney J · PMID 41367922', version: '2025', url: pmc(12683247) },
  uten: { title: 'Ten tips on how to deal with calciphylaxis patients · Clin Kidney J · PMID 40600068', version: '2025', url: pmc(12209780) },
  uhea: { title: 'NICE NG232 · Head injury, assessment and early management', version: '2023-05', url: 'https://www.nice.org.uk/guidance/ng232/chapter/recommendations' },
  uaus: { title: 'Austrian consensus · Traumatic brain injury on oral anticoagulants · Crit Care · PMID 30795779', version: '2019', url: pmc(6387521) },
  ufen: { title: 'Fachinformation · Fentanyl 0,1 mg und 0,5 mg Injektionslösung', version: '2025-02', url: 'https://www.fachinfo.de/pdf/023189' },
  uhym: { title: 'Fachinformation · Hydromorphon 2 mg/ml Injektionslösung', version: '2025-09', url: 'https://fachinfo.de/fi/pdf/020459/hydromorphon-hameln-2-mg-ml-injektions-infusionsloesung' },
  uopd: { title: 'Opioids in dialysis-dependent kidney failure, review · Nat Rev Nephrol · PMID 34621058', version: '2022', url: pmc(8792317) },
  uopk: { title: 'Safe use of opioids in chronic kidney disease and haemodialysis, review · Ther Clin Risk Manag · PMID 32982255', version: '2020', url: pmc(7490082) },
  uopg: { title: 'Praxiswerkzeug zur S3-Leitlinie LONTS · Opioidhaltige Analgetika bei Niereninsuffizienz', version: '2019-08-19', url: 'https://www.schmerzgesellschaft.de/fileadmin/2019/lonts/Praxiswerkzeug_-_Opioidhaltige__Analgetika_bei_Niereninsuffizienz.pdf' },
  ugab: { title: 'Gabapentin and pregabalin in 140,899 haemodialysis patients · J Am Soc Nephrol · PMID 29871945, abstract only', version: '2018', url: 'https://pubmed.ncbi.nlm.nih.gov/29871945/' },
  uids: { title: 'IDSA · Skin and soft tissue infections · Clin Infect Dis', version: '2014', url: 'https://academic.oup.com/cid/article/59/2/e10/2895845' },
  ugro: { title: 'DermNet · Transient acantholytic dermatosis', version: '2025-05-12', url: dermnet('transient-acantholytic-dermatosis') },
  ugrr: { title: 'Grover’s disease, case report and review · Cureus · PMID 35573509', version: '2022', url: pmc(9098187) },
  urki: { title: 'RKI-Ratgeber · Skabies', version: '2025-05-27', url: 'https://www.rki.de/DE/Aktuelles/Publikationen/RKI-Ratgeber/Ratgeber/Ratgeber_Skabies.html' },
  ukpd: { title: 'DermNet · Keratosis pilaris', version: '2024-08-19', url: dermnet('keratosis-pilaris') },
  upgb: { title: 'Fachinformation · Pregabalin Hartkapseln, EMA-Produktinformation', version: '2026, copy of 2026-12-04', url: 'https://www.ema.europa.eu/de/documents/product-information/lyrica-epar-product-information_de.pdf' },
  utac: { title: 'Fachinformation · Tacrolimus 0,03 % und 0,1 % Salbe, EMA-Produktinformation', version: '2026, copy of 2026-10-28', url: 'https://www.ema.europa.eu/de/documents/product-information/protopic-epar-product-information_de.pdf' },
  uvia: { title: 'EFSA · Tolerable upper intake level for preformed vitamin A and β-carotene · EFSA Journal', version: '2024', url: pmc(11154838) },
  umel: { title: 'AWMF 032-024OL · S3 Melanom, version 3.3', version: '2020-07, valid to 2025-07-31', url: 'https://www.leitlinienprogramm-onkologie.de/fileadmin/user_upload/Downloads/Leitlinien/Melanom/Melanom_Version_3/LL_Melanom_Langversion_3.3.pdf' },
  uead: { title: 'EADO, EDF and EORTC · Melanoma guideline, part 2, treatment, update 2024 · Eur J Cancer · PMID 39709737', version: '2025, valid to 2026-12-31', url: 'https://iris.unimo.it/retrieve/d526b181-179a-4eb9-b80a-00a8add8f9dc/1-s2.0-S095980492401760X-main%20%281%29.pdf' },
  uesm: { title: 'ESMO · Cutaneous melanoma guideline · Ann Oncol · PMID 39550033', version: '2025', url: pmc(7618628) },
  ukpr: { title: 'Keratosis pilaris, origin and management · Indian J Dermatol · PMID 40918705', version: '2025', url: pmc(12413161) },
  uwar: { title: 'DermNet · Viral wart', version: '2025-12-16', url: dermnet('viral-wart') },
  uwag: { title: 'Clinical guideline for cutaneous warts · J Evid Based Med · PMID 36117295', version: '2022', url: pmc(9825897) },
  ualb: { title: 'DermNet · Pityriasis alba', version: '2024-05-23', url: dermnet('pityriasis-alba') },
  uvit: { title: 'Vitiligo and its mimics in childhood · Ann Dermatol', version: '2026', url: pmc(13655464) },
  uaad: { title: 'American Academy of Dermatology · Sports equipment and acne', version: '2026, accessed 2027-01-01', url: 'https://www.aad.org/public/diseases/acne/causes/sports-equipment' },
  umsk: { title: 'Mask-related mechanical acne, diagnosis and therapy · J Clin Med · PMID 35160071', version: '2022', url: pmc(8836723) },
  uacn: { title: 'AWMF 013-017 · S2k Therapie der Akne', version: '2026-08-01, valid to 2031-07-31', url: 'https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Leitlinien/013-017l_S2k_Therapie-Akne_2026-08_compressed.pdf' },
  umal: { title: 'Malassezia folliculitis, mimicker of acneiform eruptions · J Fungi · PMID 41003208', version: '2025', url: pmc(12471122) },
  upre: { title: 'Fachinformation · Prednisolon 5 mg Tabletten', version: '2026-01', url: 'https://www.fachinfo.de/fi/pdf/013291' },
  udfn: { title: 'DermNet · Dermatofibroma', version: '2024-05-23', url: dermnet('dermatofibroma') },
  udfh: { title: 'Hemosiderotic dermatofibroma mimicking melanoma, case and review · Clin Case Rep · PMID 33768851', version: '2021', url: pmc(7981605) },
  ucys: { title: 'DermNet · Epidermoid cyst', version: '2024-06-10', url: dermnet('epidermoid-cyst') },
  ucyr: { title: 'Epidermoid cyst, analysis of 217 cases · J Cutan Aesthet Surg · PMID 37554672', version: '2023', url: pmc(10405554) }
}

export function references(id, today) {
  const visit = v2Visits.find(v => v.id === id), rows = new Map()
  if (!visit) return []
  for (const s of Object.values(statements(visit))) for (const [key, place] of s.refs) {
    const pub = publications[key], until = pub.version.match(/valid to (\S+)/)?.[1]
    const row = rows.get(key) ?? { ...pub, id: key, version: pub.version.replace(/, valid to .*/, ''), places: [], validity: until ? { until, expired: until < today } : null }
    if (!row.places.includes(place)) row.places.push(place)
    rows.set(key, row)
  }
  return [...rows.values()]
}
