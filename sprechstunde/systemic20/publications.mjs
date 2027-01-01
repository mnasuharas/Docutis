// Publications cited by sim-871 to sim-890. Same shape as `publications` in sprechstunde/rare/publications.mjs.
// "abstract only" means that the full text could not be opened and nothing beyond the abstract is cited.
// `pmc` names the article whose section headings are checked in source-sections.json.
const pmc = n => `https://pmc.ncbi.nlm.nih.gov/articles/PMC${n}/`, pm = n => `https://pubmed.ncbi.nlm.nih.gov/${n}/`
const awmf = f => 'https://register.awmf.org/assets/' + f
export const publications = {
  cleg: { title: 'S2k · Kutaner Lupus erythematodes · AWMF 013-060', version: '2020-03-25, extended, valid to 2025-03-24', url: awmf('guideline_bkp/013-060l_S2k_Kutaner_Lupus_erythematodes_2020-06-verlaengert.pdf') },
  cler: { title: 'Cutaneous lupus erythematosus, update on pathogenesis and therapy · Am J Clin Dermatol · PMID 37140884', version: '2023', url: pmc(10157137) },
  sle23: { title: 'EULAR recommendations for the management of systemic lupus erythematosus, 2023 update · PMID 37827694, abstract only', version: '2024', url: pm(37827694) },
  mda: { title: 'Dermatomyositis with anti-MDA5 antibodies, clinical features, pathogenesis and therapies · Front Immunol · PMID 34745149', version: '2021', url: pmc(8564476) },
  bsrm: { title: 'British Society for Rheumatology guideline on idiopathic inflammatory myopathy · Rheumatology · PMID 35355064', version: '2022', url: pmc(9398208) },
  imacs: { title: 'IMACS · International guideline for myopathy-associated cancer screening · Nat Rev Rheumatol · PMID 37945774', version: '2023', url: 'https://www.nature.com/articles/s41584-023-01045-w' },
  bsrs: { title: 'British Society for Rheumatology guideline for management of systemic sclerosis · Rheumatology · PMID 39255973', version: '2024', url: pmc(11534099) },
  srcr: { title: 'Renal disease and systemic sclerosis, update on scleroderma renal crisis · Clin Rev Allergy Immunol · PMID 35648373', version: '2022', url: pmc(10167155) },
  scl: { title: 'Sclerosing diseases of the skin · JDDG · PMID 41030177', version: '2025', url: pmc(12548314) },
  rpu: { title: 'Relapsing polychondritis, an updated review · Biomedicines · PMID 30072598', version: '2018', url: pmc(6164217) },
  rpa: { title: 'Airway involvement in relapsing polychondritis, diagnosis and treatment strategies · Front Immunol · PMID 42327756', version: '2026', url: pmc(13275720) },
  rpv: { title: 'Relapsing polychondritis and VEXAS syndrome · Int J Mol Sci · PMID 38396936', version: '2024', url: pmc(10889424) },
  lad: { title: 'Vancomycin-associated linear IgA disease mimicking toxic epidermal necrolysis, case and review · An Bras Dermatol · PMID 28300888', version: '2016', url: pmc(5324987) },
  ladr: { title: 'Linear IgA disease, diagnosis and management, systematic review · Medicina · PMID 34441024', version: '2021', url: pmc(8400507) },
  ladt: { title: 'Linear IgA bullous dermatosis, clinical characteristics and treatment outcomes, systematic review · JDDG · PMID 40018881', version: '2025', url: pmc(12087753) },
  fidap: { title: 'Fachinformation · Dapson 50 mg Tabletten', version: '2023-12', url: 'https://www.fachinfo.de/fi/pdf/000505' },
  mmg: { title: 'European S3 guideline on mucous membrane pemphigoid, part I · JEADV · PMID 34245180', version: '2021', url: pmc(8457055) },
  mma: { title: 'European S3 guideline on mucous membrane pemphigoid, part II · JEADV · PMID 34309078', version: '2021', url: pmc(8518905) },
  pgl: { title: 'AWMF 013-091 · S1-Leitlinie Pyoderma gangraenosum', version: '2020-09, abgelaufen 2025-08', url: 'https://register.awmf.org/assets/guidelines/013-091l_S1_Pyoderma-gangrenosum_2020-10_1.pdf' },
  pgi: { title: 'Pyoderma gangrenosum and inflammatory bowel disease, review · PMID 41255587', version: '2025', url: pmc(12620507) },
  beu: { title: 'EULAR recommendations for the management of Behçet’s syndrome, 2025 update (abstract only) · Ann Rheum Dis · PMID 41876291', version: '2026', url: pm(41876291) },
  bes: { title: 'Mucocutaneous and joint involvement in Behçet’s syndrome, systematic review for the 2025 EULAR update · PMID 42540112', version: '2026', url: pmc(13425163) },
  beo: { title: 'Major organ involvement in Behçet’s syndrome, systematic review for the 2025 EULAR update · PMID 42540035', version: '2026', url: pmc(13425003) },
  beb: { title: 'Behçet’s disease, accuracy of the 2014 international criteria in a UK cohort · PMID 28283043', version: '2017', url: pmc(5346254) },
  gpg: { title: 'German S1 guideline, diagnosis and treatment of generalized pustular psoriasis · JDDG · PMID 42290078', version: '2026', url: pmc(13749572) },
  gpa: { title: 'Generalized pustular psoriasis, Asia-Pacific Delphi consensus · PMID 39390737', version: '2024', url: pmc(11624156) },
  hsv: { title: 'European guidelines for the management of genital herpes · JEADV · PMID 39620271', version: '2024', url: pmc(11934026) },
  nmg: { title: 'Glucagonoma syndrome, comparison of published case series · review · PMID 40613421', version: '2025', url: pmc(12413680) },
  nmr: { title: 'Glucagonoma, a comprehensive review · PMID 41868867', version: '2025', url: pmc(13004814) },
  nmz: { title: 'Necrolytic migratory erythema with zinc deficiency, case report after gastric surgery · PMID 34061321', version: '2022', url: pmc(8964611) },
  aer: { title: 'Acrodermatitis enteropathica, systematic review of 231 cases · PMID 40584104', version: '2025', url: pmc(12202354) },
  aei: { title: 'Acrodermatitis enteropathica, case report with review · An Bras Dermatol · PMID 29412435', version: '2018', url: pmc(6038791) }
}
