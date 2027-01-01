import { statements } from '../simulations/checks.mjs'
import { v2Visits } from './index.mjs'

export const publications = {
  khk: { title: 'Fachinformation Trigoa', version: 'accessed 2027-01-01', url: 'https://www.fachinfo.de/fi/pdf/007298/trigoa-r', section: '4.3–4.4' },
  metro: { title: "FI Metronidazol Creme 0,75 %", version: "06/2026", url: "https://www.fachinfo.de/fi/pdf/005237", section: "4.1–4.4" },
  cl: {"title": "FI Clotrimazol Creme 1 %", "version": "02/2025", "section": "4.1–4.5", "url": "https://www.fachinfo.de/fi/detail/020518"},
  iv: {"title": "FI Ivermectin Creme 10 mg/g", "version": "03/2025", "section": "4.1–4.6", "url": "https://www.fachinfo.de/fi/pdf/020649"},
  mo: {"title": "FI Mometasonfuroat Salbe 1 mg/g", "version": "09/2020", "section": "4.1–4.4", "url": "https://www.fachinfo.de/fi/pdf/020060"},
  acr: {"title": "DermNet Acrylate allergy", "version": "2012", "section": "Exposure, diagnosis and prevention", "url": "https://dermnetnz.org/topics/allergy-to-acrylate"},
  dg: {"title": "DGUV Honorare in der Berufsdermatologie", "version": "11/2026", "section": "§2.1–2.3 and §202 SGB VII", "url": "https://publikationen.dguv.de/widgets/pdf/download/article/3207"},
  fa: {"title": "DermNet Tinea faciei", "version": "07/2024", "section": "Causes and treatment", "url": "https://dermnetnz.org/topics/tinea-faciei"},
  pp: {"title": "DermNet Palmoplantar psoriasis", "version": "01/2015", "section": "Clinical features and diagnosis", "url": "https://dermnetnz.org/topics/psoriasis-of-the-palms-and-soles"},
  del: {"title": "EMA Delgocitinib 20 mg/g Creme", "version": "DE, accessed 2027-01-01", "section": "Anhang I §§4.1–4.6", "url": "https://www.ema.europa.eu/de/documents/product-information/anzupgo-epar-product-information_de.pdf"},
  dup: {"title": "FI Dupilumab 300 mg", "version": "07/2026", "section": "4.1–4.5, AD adults", "url": "https://www.fachinfo.de/fi/pdf/021745"},
  atro: {"title": "DermNet Topical steroids", "version": "2016", "section": "Cutaneous side effects", "url": "https://dermnetnz.org/topics/topical-steroid"},
  eye: {"title": "DermNet Eyelid contact dermatitis", "version": "2014", "section": "Allergens, patch testing, avoidance", "url": "https://dermnetnz.org/topics/eyelid-contact-dermatitis"},
  tr: {"title": "DermNet Traction alopecia", "version": "2014", "section": "Features, management", "url": "https://dermnetnz.org/topics/traction-alopecia"},
  ter: {"title": "FI Terbinafin Tabletten 250 mg", "version": "08/2026", "section": "4.1–4.5", "url": "https://www.fachinfo.de/fi/pdf/009188/terbiderm-r-250-mg"},
  ram: {"title": "FI Ramipril Tabletten", "version": "09/2023 v5", "section": "4.3–4.4", "url": "https://www.fachinfo.de/fi/pdf/008227/ramipril-ratiopharm-r-2-5-mg-5-mg-10-mg-tabletten"},
  nail: {"title": "DermNet Nail psoriasis", "version": "08/2021", "section": "Features, diagnosis, management", "url": "https://dermnetnz.org/topics/nail-psoriasis"},
  akn: {"title": "DermNet Folliculitis keloidalis", "version": "08/2024", "section": "Features, cultures, treatment", "url": "https://dermnetnz.org/topics/folliculitis-keloidalis"},
  inv: {"title": "DermNet Flexural psoriasis", "version": "2004", "section": "Clinical features and topical treatment", "url": "https://dermnetnz.org/topics/flexural-psoriasis"},
  fimup: { title: 'FI Mupirocin Nasensalbe 2 % (Turixin)', version: '08/2025', section: '4.1–4.3', url: 'https://www.fachinfo.de/fi/pdf/005238' },
  msd: { title: 'MSD Manual, Ausgabe für medizinische Fachkreise, Inzision und Drainage eines Abszesses', version: 'reviewed 05/2025, updated 09/2025, clinical reference work, not a guideline', section: 'Nachsorge', url: 'https://www.msdmanuals.com/de/profi/verletzungen-vergiftungen/durchf%C3%BChrung-von-kleineren-chirurgischen-sowie-haut-und-weichteileingriffen/inzision-und-drainage-eines-abszesses' },
  dek: { title: 'Outpatient decolonisation after recurrent PVL S. aureus skin infection, Berlin cohort, PLoS One', version: '2020', section: 'Methods and Discussion', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7173765/' },
  id: {"title": "IDSA Skin and soft tissue infections", "version": "2014, historical US guidance", "section": "II–III, recommendations 3–4, recurrent abscess 1–4", "url": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"},
  cal: {"title": "FI Calcipotriol/Betamethason Salbe", "version": "09/2025", "section": "4.1–4.4", "url": "https://www.fachinfo.de/fi/pdf/006889"},
  hc: {"title": "FI Hydrocortison Creme 0.5%", "version": "04/2020", "section": "4.1–4.4", "url": "https://www.fachinfo.de/fi/detail/10309/Ebenol-R-0-5-Creme"},
  sec: {"title": "FI Secukinumab Injektionslösung", "version": "10/2026", "section": "4.1–4.5", "url": "https://www.fachinfo.de/fi/detail/020597"},
  post: {"title": "ACD to topical products in orthopaedic surgery, Arch Bone Jt Surg 11", "version": "2023", "section": "pp 604–616, diagnosis and treatment", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10590484/"},
  photo: {"title": "DermNet Drug-induced photosensitivity", "version": "04/2023", "section": "Features, management and prevention", "url": "https://dermnetnz.org/topics/drug-induced-photosensitivity"},

  ac: { title: 'DDG S2k Therapie der Akne AWMF 013-017', version: '3.0, 2026-08-01, valid to 2031-07-31', url: 'https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Leitlinien/013-017l_S2k_Therapie-Akne_2026-08_compressed.pdf', section: '12 week response, isotretinoin, spironolactone, acne tarda' },
  fiiso: { title: 'Fachinformation Isotretinoin Weichkapseln', version: 'accessed 2027-01-01', url: 'https://www.ratiopharm.de/assets/products/de/label/Isotretinoin-ratiopharm%20Weichkapseln%20-%209.pdf?pzn=4478655', section: '4.1–4.5 indication, dose, pregnancy prevention, liver, lipids and interactions' },
  fidoxy: {"title": "Fachinformation Doxycyclin 100 mg Tabletten", "version": "06/2025 v12", "url": "https://www.fachinfo.de/fi/pdf/000659/doxy-m-ratiopharm-r-100-mg-200-mg-tabletten", "section": "§§4.4–4.5 pp. 3–4"},
  ro: {"title": "DDG S2k Rosazea AWMF 013-065", "version": "2022-01-28, valid to 2026-12-31, expired", "url": "https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Leitlinien/013-065l_S2k_Rosazea_2022-02.pdf", "section": "pp. 24, 29, 35 (expired)"},
  ha: {"title": "DDG S2k Handekzem AWMF 013-053", "version": "2023-02-23, valid to 2028-02-22", "url": "https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-053l_S2k_Diagnostik-Praevention-Therapie-Handekzem_2023-05.pdf", "section": "pp. 7–8, 15–17, 42"},
  ad: {"title": "S3 Atopische Dermatitis AWMF 013-027", "version": "2026-06-29, valid to 2028-06-15", "url": "https://dgaki.de/storage/38/013-027l_S3_Atopische-Dermatitis-AD-Neurodermitis-atopisches-Ekzem_2026-08_1.pdf", "section": "§4.1 p. 56"},
  psl: {"title": "DDG S3 Therapie der Psoriasis vulgaris AWMF 013-001", "version": "8.1, 2026-01-27, valid to 2030-07-22", "url": "https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-001l_S3_Therapie-Psoriasis-vulgaris_2025-08-komprimiert.pdf", "section": "pp. 22–23, 174–176"},
  onych: {"title": "S1 Onychomykose AWMF 013-003", "version": "2022-05-12, valid to 2027-04-30", "url": "https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-003k_S1_Onychomykose_2022-09_1.pdf", "section": "p. 7, sampling and susceptibility"},
  aa: {"title": "S3 Alopecia areata AWMF 013-104", "version": "1.0, 2025-09-18, valid to 2030-09-17", "url": "https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Leitlinien/013-104l_S3_Alopecia_areata_2026_lang.pdf", "section": "E1, E3–E5, pp. 8, 74–77"},
  ls: {"title": "S3 Lichen sclerosus AWMF 013-105", "version": "2025-06-16, valid to 2030-06-14 (p. 8, cover says 15 June)", "url": "https://www.lichensclerosus.de/custom/data/ckeditorfiles/Fachliteratur/Behandlungsleitlinie/013105lS3Lichensclerosus202506.pdf", "section": "pp. 24, 26, 30, 36, 39"},
  pru: {"title": "S2k chronischer Pruritus AWMF 013-048", "version": "7.0, 2026-06-24, valid to 2031-06-23", "url": "https://derma.de/fileadmin/PDF-Dateien/013-048l_S2k_Diagnostik-Therapie-chronischer-Pruritus_2026-09_01.pdf", "section": "pp. 32, 70"},
  ak: {"title": "S3 Aktinische Keratose und Plattenepithelkarzinom AWMF 032-022OL", "version": "2.0, 12/2022, five years after update, recheck register", "url": "https://www.leitlinienprogramm-onkologie.de/fileadmin/user_upload/Downloads/Leitlinien/Aktinische_Keratosen_und_PEK/Version_2/LL_Aktinische_Keratose_und_PEK_Langversion_2.0.pdf", "section": "rec. 6.2 pp. 166–167"},
  ucv: {"title": "S2k Ulcus cruris venosum AWMF 037-009", "version": "4.0, 2024-01-22, valid to 2029-01-22", "url": "https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Leitlinien/037-009l_S2k_Diagnostik-Therapie-Ulcus-cruris-venosum__2024-01.pdf", "section": "pp. 30, 34, 37–38, 70"},
  komp: {"title": "S2k Kompressionstherapie der Extremitaeten AWMF 037-005", "version": "5.0, 2026-05-28", "url": "https://www.diewundzentrale.com/fileadmin/files/pdf/S2k_Kompressionstherapie-der-Extremitaeten_2026.pdf", "section": "p. 29, multicomponent systems"},
  ur: { title: 'International urticaria guideline Allergy 2026', version: '2026', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13466004/', section: 'chronic after 6 weeks, second generation antihistamine, updosing, omalizumab' },
  hair: {"title": "BAD Telogen effluvium patient information", "version": "2025-10", "url": "https://cdn.bad.org.uk/uploads/2021/12/14161411/Telogen-effluvium-PIL-Oct-2025.pdf", "section": "trigger timing and expected recovery"},
  tricho: { title: 'Rakowska trichoscopy in female androgenic alopecia', version: '2009', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2938574/', section: 'diameter diversity and miniaturisation' },
  tinea: {"title": "DermNet Tinea faciei and tinea incognito", "version": "11/2017", "url": "https://dermnetnz.org/topics/tinea-incognito", "section": "Features, diagnosis and treatment"},
  mel: {"title": "DermNet Melasma", "version": "updated 2025-12, accessed 2027-01-01", "url": "https://dermnetnz.org/topics/melasma", "section": "Clinical features, photoprotection and treatment"},
  ace: {"title": "DermNet ACE inhibitor induced angioedema", "version": "11/2020", "url": "https://dermnetnz.org/topics/ace-inhibitor-induced-angioedema", "section": "Clinical features and emergency management"},
  ke: { title: 'S1 Kontaktekzem AWMF 013-055', version: '2021-09-10, valid to 2026-08-31, expired, S2k revision registered 2026-07-24', url: 'https://www.verwaltung.awmf.org/leitlinien/detail/ll/013-055.html', section: 'register entry, diagnosis and patch testing' },
  epi: { title: 'S3 Epikutantest AWMF 013-018', version: '2019-03-20, valid to 2024-03-19, expired, revision planned to 2028-12-31', url: 'https://www.verwaltung.awmf.org/leitlinien/detail/ll/013-018.html', section: 'register entry, indication and standardised patch testing' },
  hs: { title: 'S2k Hidradenitis suppurativa AWMF 013-012', version: '6.0, 2024-05-01, valid to 2029-04-30', url: 'https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-012l_S2k_Therapie-Hidradenitis-suppurativa-Acne-inversa_2024-08-F.pdf', section: 'used only as differential for recurrent nodules' }
}

export const matrix = Object.fromEntries(
  Array.from({ length: 30 }, (_, i) => {
    const id = 'sim-' + (921 + i)
    const map = {
      'sim-921': ['ac', 'fiiso', 'fidoxy'], 'sim-922': ['ac', 'fiiso'], 'sim-923': ['ac', 'fiiso', 'fidoxy'],
      'sim-924': ['ac', 'khk'], 'sim-925': ["tinea", "fa", "cl"], 'sim-926': ["ro", "iv", "mo", "metro"],
      'sim-927': ["pp", "psl", "ha", "mo"], 'sim-928': ["acr", "ha", "dg", "mo"], 'sim-929': ["ha", "dg", "del", "mo"],
      'sim-930': ["ad", "dup", "mo"], 'sim-931': ["mo", "atro"], 'sim-932': ["eye", "ha", "mo"],
      'sim-933': ["hair"], 'sim-934': ["tr"], 'sim-935': ["aa"],
      'sim-936': ["akn", "mo"], 'sim-937': ["onych", "ter"], 'sim-938': ["nail", "onych", "psl"],
      'sim-939': ["ace", "ram"], 'sim-940': ["pru"], 'sim-941': ["inv", "psl", "hc", "cl"],
      'sim-942': ["psl", "cal", "sec"], 'sim-943': ["psl", "sec"], 'sim-944': ["id", "fimup", "dek", "msd"],
      'sim-945': ["ls"], 'sim-946': ["mel"], 'sim-947': ["fidoxy", "photo"],
      'sim-948': ["post", "hc", "id"], 'sim-949': ["ak"], 'sim-950': ["ucv", "komp"]
    }
    return [id, map[id]]
  })
)

const untilOf = version => version.match(/valid to (\d{4}-\d{2}-\d{2})/)?.[1] ?? null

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
