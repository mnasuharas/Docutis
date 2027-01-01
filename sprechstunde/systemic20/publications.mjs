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
}
