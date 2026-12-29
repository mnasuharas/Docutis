# Physician review: content pack cc

All 80 questions are **drafts**. None has been approved by a clinician. Every item carries `reviewStatus: 'clinician review required'`, and the engine keeps `review: 'draft'`. AI-assisted authoring and self-checking do not replace medical review.

Learning content only. It is not a treatment protocol, and it contains no exam statistics.

Access date for every source: **2026-12-29**. Source names in the locator column omit the prefix `cc352`.

## How to review

1. Start with P1 (drug safety, contraindications, emergencies, missed serious diagnosis).
2. Open the locator and compare the claim, the certainty and the limits of the recommendation.
3. Check that the answer is the only defensible one, then compare German, Turkish and English.
4. Record approval outside this file. Approval has to follow the repository review workflow.

## Known limits of source checking

- Reviews and guidelines from PubMed Central were searched in full text for the cited passages. They were not read from start to finish.
- Only the abstract was read for: cc352DleScc, cc352UvFrench, cc352UsVoit, cc352UsUlrich, cc352Ceap.
- Long German PDFs (cc352En, cc352Ulcus, cc352Vte, cc352Uv) were read in extracted sections. Recommendation and page numbers need a check against the original.
- The 2026 AWMF compression guideline 037-005 blocked automated access. Compression questions rely on the international consensus and the 2024 S2k leg ulcer guideline.
- Individual German product information was not opened for each drug. JAK inhibitor, methotrexate, hydroxychloroquine and thalidomide items need that comparison.
- Several items rest on one review article. They are listed with "none" under additional sources.
- No image was created or interpreted. No patient case is real.

## P1: critical drug safety, contraindications and emergencies (46)

| Question | Topic / competency | Learning objective | Primary source | Additional sources | Locator | Review concern |
| --- | --- | --- | --- | --- | --- | --- |
| sjs-check-cc-stop-culprit | sjs / tx | Withdraw possible culprits at once in suspected epidermal necrolysis | cc352En | none | En: rec. section 3.3 | Abrupt withdrawal of an antiseizure drug needs a parallel neurological plan. The guideline's exceptions for drug-exposure timing are not spelled out. |
| sjs-check-cc-eye-exam | sjs / tx | Time the first ophthalmological assessment | cc352En | cc352SjsUpdate | En: rec. section 3.4; SjsUpdate: Clinical Presentation, Clinical Assessment | 24-hour target is specific to the German guideline. Confirm wording against the original PDF. |
| drug-check-cc-myocarditis | drug / red | Recognise possible cardiac involvement in DRESS | cc352Dress | none | Dress: 7 Histopathologic Findings, 4.1 Viral Reactivation | Other emergencies (pulmonary embolism, acute coronary syndrome) also need exclusion. |
| drug-check-cc-skin-pain | drug / red | Identify skin pain as an early warning sign | cc352SjsUpdate | cc352En | SjsUpdate: Clinical Assessment; En: diagnosis section | Skin pain raises suspicion and does not establish the diagnosis. Overlaps in subject, not in objective, with drug-check-warning. |
| mtx-check-cc-daily-error | mtx / red | Act on suspected methotrexate overdose | cc352S3Pso1 | cc352Mtx | S3Pso1: Methotrexate, Adverse drug reactions; Mtx: whole notice | Folinic acid rescue is deliberately not dosed. Decide whether to name it in the rationale. |
| mtx-check-cc-dry-cough | mtx / red | Recognise suspected methotrexate pneumonitis | cc352S3Pso1 | none | S3Pso1: Methotrexate, Adverse drug reactions | Stopping the drug pending assessment is clinical judgement around the guideline's advice for immediate contact. |
| jak-check-cc-age-smoking | jak / contra | Apply EMA restrictions for age and smoking | cc352Jak | none | Jak: section on measures | Class-wide statement. Check the current German product information of each substance. |
| jak-check-cc-vte-history | jak / contra | Separate caution from absolute contraindication | cc352Jak | none | Jak: section on measures | Some clinicians avoid the class after thrombosis. The stem asks only for the regulatory classification. |
| angio-check-cc-laryngeal-attack | angio / tx | Choose bradykinin-directed treatment in a laryngeal attack | cc352Hae | none | Hae: On-demand treatment, recs 5 and 8 | Applies to confirmed C1-inhibitor deficiency. Undifferentiated angioedema with anaphylaxis is a different scenario. |
| angio-check-cc-dental-prophylaxis | angio / tx | Choose short-term prophylaxis before dental surgery | cc352Hae | none | Hae: Short-term prophylactic treatment, recs 10 and 11 | Evidence is rated weak in the guideline. Dose is omitted on purpose. |
| drug-check-cc-aromatic-switch | drug / contra | Avoid cross-reactive aromatic antiseizure drugs | cc352Dress | cc352DressEaaci | Dress: 10 Treatment; DressEaaci: 6.2 | The second source is a paediatric position paper. Drug choice remains neurological. |
| drug-check-cc-pregnancy-provocation | drug / contra | Recognise pregnancy as contraindication to provocation testing | cc352DrugAllergy | none | DrugAllergy: Contraindications; Pregnant women | The guideline allows individual exceptions for urgently needed drugs, as the rationale says. |
| drug-check-cc-viral-flare | drug / monitor | Consider viral reactivation during steroid taper | cc352Dress | cc352DressEaaci | Dress: 4.1 Viral Reactivation, 10 Treatment; DressEaaci: section on course and relapse | Causality is uncertain. Routine viral monitoring schedules differ between centres. |
| drug-check-cc-late-autoimmunity | drug / monitor | Screen for late endocrine sequelae | cc352Dress | cc352DressEaaci | Dress: 9 Prognosis and Long-Term Outcomes; DressEaaci: Prognosis | No fixed interval is stated because sources differ. |
| drug-check-cc-hla-carbamazepine | drug / path | Link HLA-B*15:02 with carbamazepine-induced SJS/TEN | cc352SjsUpdate | cc352DrugAllergy | SjsUpdate: Introduction, Pathogenesis; DrugAllergy: genetic section | The translated DGAKI text contains an apparent allele error for carbamazepine in Europeans. That statement was not used. |
| drug-check-cc-ten-necrosis | drug / histo | Separate TEN from staphylococcal scalded skin syndrome | cc352SjsReview | none | SjsReview: 4 Differential Diagnosis, histology paragraph | Early lesions may show only scattered necrotic keratinocytes. |
| le-check-cc-hcq-macula | le / contra | Recognise macular damage as contraindication to hydroxychloroquine | cc352Hcq | cc352Cle | Hcq: Preexisting macular disease; Cle: Antimalarials | National guideline from Oman. Compare with German and AAO recommendations and product information. |
| le-check-cc-thalidomide-pregnancy | le / contra | Exclude thalidomide when pregnancy is planned | cc352Cle | none | Cle: Thalidomide, Antimalarials, Dapsone | Off-label use for lupus in Germany. Pregnancy prevention programme details are not covered. |
| le-check-cc-hcq-renal | le / monitor | Identify reduced renal function as reason for early annual screening | cc352Hcq | none | Hcq: risk factors and screening schedule | eGFR threshold of 60 follows this source. German practice should be confirmed. |
| le-check-cc-thalidomide-nerve | le / monitor | Investigate suspected thalidomide neuropathy | cc352Cle | none | Cle: Thalidomide | Source recommends baseline and six-monthly tests. The interval is not quoted in the question. |
| le-check-cc-fetal-block | le / comp | Link maternal anti-Ro/SSA with congenital heart block | cc352Cle | none | Cle: Subacute cutaneous lupus, neonatal lupus paragraph | Absolute risk is low in a first pregnancy and is not stated in the question. |
| le-check-cc-pregnancy-hcq | le / counsel | Support continuation of hydroxychloroquine in pregnancy | cc352Cle | none | Cle: Antimalarials, Mycophenolate mofetil | Rests on one review. Confirm against current EULAR and German recommendations and product information. |
| le-check-cc-scc-in-dle | le / dd | Suspect carcinoma in a changing lupus plaque | cc352DleScc | none | DleScc: abstract | Only the abstract was read. Data come from Indian patients. |
| bio-check-cc-positive-igra | bio / dx | Work up a positive IGRA before a biologic | cc352S3Pso2 | none | S3Pso2: tuberculosis screening, 3.9-1 to 3.10-1 | Preventive treatment choice and timing are not covered. |
| bio-check-cc-occult-hbv | bio / dx | Look for occult hepatitis B | cc352S3Pso2 | none | S3Pso2: hepatitis screening, recommendation for anti-HBc positive and HBsAg negative | Monitoring and prophylaxis are not covered. |
| compression-check-cc-severe-pad | compression / contra | Recognise severe arterial disease as contraindication | cc352Compress | cc352Ulcus | Compress: Recommendations 12 and 13; Ulcus: rec. 17 | The current AWMF compression guideline 037-005 could not be opened. Compare the thresholds. |
| compression-check-cc-heart-failure | compression / contra | Recognise decompensated heart failure as contraindication | cc352Compress | cc352Ulcus | Compress: Cardiac insufficiency; Ulcus: rec. 17 | NYHA III to IV allows strictly selected use under monitoring in the consensus. |
| dm-check-cc-tif1-cancer | dm / comp | Target cancer screening in anti-TIF1-gamma dermatomyositis | cc352ImacsCancer | none | ImacsCancer: risk stratification and recommendations 1 and 2 | Screening content varies nationally. |
| dm-check-cc-mda5-ild | dm / comp | Exclude interstitial lung disease with anti-MDA5 | cc352Mda5 | none | Mda5: Introduction and clinical sections | Course varies between populations. Venous thromboembolism and infection also cause breathlessness. |
| dvt-check-cc-high-probability | dvt / dx | Image directly when probability is high | cc352Vte | none | Vte: 2.2, pp. 28-31 | Page numbers come from a partial automated reading of the PDF. |
| dvt-check-cc-low-probability | dvt / dx | Exclude thrombosis with low probability and normal D-dimer | cc352Vte | none | Vte: p. 29 | Needs a validated score. Pregnancy and cancer are not covered. |
| lcv-check-cc-urinalysis | lcv / dx | Screen for silent renal involvement | cc352Vasc | none | Vasc: Etiological examination | Repeat testing is needed in IgA vasculitis but is not stated. |
| nb-check-cc-painful-erythema | nb / tx | Adjust phototherapy after painful erythema | cc352Uv | none | Uv: Table 6, pp. 29-30 | Half-dose restart is quoted from this German recommendation. Verify in the original table. |
| pad-check-cc-calcified | pad / dx | Use toe pressure when the ABI is falsely high | cc352AbiDm | cc352Ulcus, cc352Tbi | AbiDm: 3.3.1; Ulcus: rec. 9, p. 30; Tbi: Conclusions | TBI also has limits. Urgent vascular referral is not discussed. |
| ssc-check-cc-renal-crisis | ssc / comp | Recognise scleroderma renal crisis | cc352Src | none | Src: Clinical Presentation, The Role of ACEi | Normotensive renal crisis exists. No dose is given. |
| ssc-check-cc-steroid-risk | ssc / comp | Avoid a drug-related trigger of renal crisis | cc352Src | none | Src: Epidemiology, Scleroderma-Specific Antibodies, Pathogenesis | Evidence is observational. No dose threshold is stated. |
| us-check-cc-negative-node | us / dx | Avoid false reassurance from normal ultrasound | cc352UsUlrich | cc352UsVoit | UsUlrich: abstract; UsVoit: abstract | Abstracts only. |
| debrid-check-cc-dry-heel | debrid / contra | Leave stable dry eschar intact in ischaemia | cc352Debrid | none | Debrid: Table 6 and method-specific contraindications | Source covers diabetic foot ulcers. The statement is transferred to an ischaemic heel eschar. |
| debrid-check-cc-pathergy | debrid / contra | Avoid aggressive debridement in suspected pyoderma gangrenosum | cc352Pg | none | Pg: 5 Advances in surgical treatment | Necrotising infection must be excluded first, as the rationale says. |
| gran-check-cc-naked-granuloma | gran / histo | Exclude infection and foreign material before diagnosing sarcoidosis | cc352Gran | none | Gran: Types of granulomatous reaction, section on infection and stains | Foreign material does not rule out sarcoidosis. |
| mast-check-cc-systemic-workup | mast / dx | Start systemic work-up in adult mastocytosis | cc352Mast | none | Mast: section on positive diagnosis of systemic mastocytosis | Peripheral blood tests may be negative. Bone marrow practice varies. |
| morph-check-cc-coup-de-sabre | morph / comp | Look for CNS involvement in facial linear morphea | cc352Morphea | cc352MorphPed | Morphea: 5.3.1 MRI, linear morphea section; MorphPed: Cutaneous Manifestations | A first seizure needs standard emergency assessment. |
| puva-check-cc-pregnancy | puva / contra | Exclude PUVA in pregnancy | cc352Uv | none | Uv: pp. 21, 23, 25 | Bath PUVA ban follows this German recommendation. Page numbers need confirmation. |
| puva-check-cc-ciclosporin | puva / contra | Exclude PUVA with concurrent ciclosporin | cc352Uv | cc352UvFrench | Uv: p. 21; UvFrench: abstract, combined treatments | Acitretin combination evidence cited here concerns narrowband UVB. Acitretin is itself teratogenic. |
| sarc-check-cc-cardiac-block | sarc / comp | Suspect cardiac sarcoidosis with AV block | cc352SarcHeart | none | SarcHeart: introduction and arrhythmia sections | None beyond wording. |
| pg-check-cc-not-specific | pg / dx | Exclude infection before escalation of immunosuppression | cc352Pg | none | Pg: Table 3, 4.5 Wound treatment | Severe disease may need treatment before all cultures are final. |

## P2: diagnostic and treatment decisions (22)

| Question | Topic / competency | Learning objective | Primary source | Additional sources | Locator | Review concern |
| --- | --- | --- | --- | --- | --- | --- |
| drug-check-cc-agep-pustules | drug / histo | Recognise the histology of AGEP | cc352Agep | none | Agep: Histopathologic Findings | Pustules may also be intraepidermal or intracorneal. |
| le-check-cc-smoking | le / counsel | Counsel on smoking and treatment response | cc352Cle | cc352ClePath | Cle: General measures; ClePath: pathogenesis overview | The association with response is observational. |
| le-check-cc-dermatomyositis | le / dd | Use nasolabial fold involvement in the differential | cc352Cle | none | Cle: Acute cutaneous lupus | A clue only. Rosacea and seborrhoeic dermatitis also affect the folds. |
| dif-check-cc-transport | dif / dx | Choose a transport medium for direct immunofluorescence | cc352Aibd | none | Aibd: Direct immunofluorescence microscopy | Unsuitability of formalin is inferred from the listed media. Local laboratory rules prevail. |
| lcv-check-cc-biopsy-age | lcv / dx | Choose the right lesion for vasculitis histology | cc352VascBiopsy | cc352Vasc | VascBiopsy: Diagnosis; Vasc: Skin biopsy, timing and depth | Direct immunofluorescence may need an even earlier lesion. |
| nb-check-cc-persistent-erythema | nb / tx | Hold the dose with persistent erythema | cc352Uv | none | Uv: Table 6, pp. 29-30 | Device-specific protocols may differ. |
| pad-check-cc-post-exercise | pad / dx | Use exercise testing with a normal resting ABI | cc352AbiEx | none | AbiEx: abstract and introduction | Diagnostic cut-offs are omitted on purpose. |
| pressure-check-cc-stage-one | pressure / class | Classify non-blanchable erythema | cc352Npuap | cc352MsdPressure | Npuap: Stage 1; MsdPressure: staging | German terminology uses Kategorie and Stadium in parallel. |
| pressure-check-cc-unstageable | pressure / class | Classify a slough-covered defect | cc352Npuap | cc352MsdPressure | Npuap: Unstageable; MsdPressure: staging | Check preferred German term (uneinstufbar or nicht klassifizierbar). |
| ulcer-check-cc-no-antibiotic | ulcer / tx | Avoid systemic antibiotics for colonisation | cc352Ulcus | none | Ulcus: recs 16-18, 58, 60, pp. 37-71 | Arterial status is addressed in the rationale. Page numbers need confirmation. |
| ulcer-check-cc-reflux-ablation | ulcer / tx | Add early treatment of superficial reflux | cc352Ulcus | none | Ulcus: rec. 31, p. 48 | Suitability for intervention is individual. |
| us-check-cc-peripheral-flow | us / dx | Recognise early nodal ultrasound signs | cc352UsVoit | none | UsVoit: abstract | Abstract only. Positive predictive value of the sign is limited. |
| iface-check-cc-lichenoid-drug | iface / histo | Recognise clues to lichenoid drug eruption | cc352Lde | none | Lde: Introduction, Histopathological Findings | Eosinophils were present in only about a third of cases in this series. |
| iface-check-cc-shared-pattern | iface / histo | Avoid overreading interface dermatitis | cc352Cle | none | Cle: section on lupus-specific lesions and Histopathology | None beyond wording. |
| liv-check-cc-sneddon | liv / dx | Link livedo racemosa with stroke | cc352LivMulti | none | LivMulti: differential diagnosis table | Antiphospholipid syndrome overlaps with this diagnosis. |
| liv-check-cc-vasculopathy | liv / dx | Recognise livedoid vasculopathy | cc352Lv | cc352LivMulti | Lv: Introduction, Histology; LivMulti: Diagnosis | Biopsy site and stage influence findings. |
| mast-check-cc-darier | mast / dx | Interpret Darier sign | cc352Mast | none | Mast: referral criteria and cutaneous diagnosis | The caution about vigorous rubbing is general clinical advice and is not directly sourced. |
| morph-check-cc-joint-crossing | morph / comp | Prevent contracture in linear morphea | cc352MorphPed | cc352Morphea | MorphPed: Cutaneous Manifestations; Morphea: Introduction | None beyond wording. |
| para-check-cc-necrolytic | para / dx | Test glucagon in necrolytic migratory erythema | cc352Para | none | Para: 2.1 necrolytic migratory erythema | Pseudoglucagonoma causes are only named in part. |
| para-check-cc-tripe-palms | para / dx | Target tumour search in tripe palms | cc352Para | none | Para: 2.3 Tripe Palms | Extent of tumour search is individual. |
| sarc-check-cc-lupus-pernio | sarc / comp | Link lupus pernio with airway involvement | cc352SarcSkin | none | SarcSkin: lupus pernio paragraphs | Airway obstruction is an emergency and should be stressed when teaching. |
| pg-check-cc-edge-biopsy | pg / dx | Choose the biopsy site in suspected pyoderma gangrenosum | cc352Pg | none | Pg: Table 3 | Pathergy risk is weighed against diagnostic need. |

## P3: morphology, classification and mechanisms (12)

| Question | Topic / competency | Learning objective | Primary source | Additional sources | Locator | Review concern |
| --- | --- | --- | --- | --- | --- | --- |
| drug-check-cc-agep-il8 | drug / path | Explain neutrophil recruitment in AGEP | cc352Agep | none | Agep: Pathogenesis | IL-36 and IL-17 pathways contribute too. The stem asks for the best explanation. |
| le-check-cc-panniculitis-atrophy | le / comp | Recognise lipoatrophy as sequela of lupus panniculitis | cc352Cle | cc352CleClin | Cle: Chronic cutaneous lupus; CleClin: LE profundus | Differential diagnosis with subcutaneous T-cell lymphoma is not addressed. |
| le-check-cc-tumidus | le / morph | Recognise lupus erythematosus tumidus | cc352CleClin | none | CleClin: LE tumidus | Its status as a lupus subtype is debated in part of the literature. |
| le-check-cc-scle-no-atrophy | le / morph | Separate SCLE from discoid lupus by surface change | cc352Cle | none | Cle: Subacute and Chronic cutaneous lupus | Overlap forms exist, as the rationale says. |
| le-check-cc-uv-apoptosis | le / path | Explain UV-triggered antigen exposure | cc352Cle | none | Cle: Etiopathogenesis | Simplified single pathway. |
| le-check-cc-type-one-ifn | le / path | Identify the type I interferon axis | cc352ClePath | none | ClePath: introduction and pathogenesis overview | Other interferon types contribute. |
| dif-check-cc-u-serration | dif / dx | Interpret a u-serrated pattern | cc352Aibd | none | Aibd: Direct immunofluorescence microscopy | Method is not available in every laboratory. |
| np-check-cc-matrix-pits | np / morph | Assign pits to the nail matrix | cc352Nail | none | Nail: Clinical features | None beyond wording. |
| np-check-cc-oil-drop | np / morph | Assign the oil spot to the nail bed | cc352Nail | none | Nail: Clinical features | None beyond wording. |
| gran-check-cc-annulare-mucin | gran / histo | Separate granuloma annulare from necrobiosis lipoidica | cc352Gran | cc352Nl | Gran: Red and blue granulomas, Histopathology; Nl: Histology | Mucin may rarely occur in necrobiosis lipoidica. |
| cvi-check-cc-active-ulcer | cvi / class | Assign CEAP class C6 | cc352Ceap | cc352Cvi | Ceap: abstract; Cvi: classification | The 2020 suffix r for recurrent ulcers is not tested. |
| cvi-check-cc-lipodermatosclerosis | cvi / class | Assign CEAP class C4b | cc352Ceap | cc352Cvi | Ceap: abstract; Cvi: classification | C4c for corona phlebectatica was added in 2020. |

## Bibliography

| Key | Source | Date |
| --- | --- | --- |
| cc352En | [AWMF S3 013-103 · Epidermale Nekrolyse (SJS/TEN) · Version 1.1](https://register.awmf.org/assets/guidelines/013-103l_S3_Diagnostik-Therapie-epidermale-Nekrolyse-Stevens-Johnson-Syndrom-toxisch-epidermale-Nekrolyse-SJS-TEN_2024-11.pdf) | 2024-09-16 |
| cc352SjsUpdate | [SJS/TEN update · diagnosis and management · Am J Clin Dermatol](https://pmc.ncbi.nlm.nih.gov/articles/PMC11511757/) | 2024 |
| cc352SjsReview | [SJS/TEN review · diagnosis and management · Medicina](https://pmc.ncbi.nlm.nih.gov/articles/PMC8472007/) | 2021 |
| cc352Dress | [DRESS/DiHS review · Biomedicines](https://pmc.ncbi.nlm.nih.gov/articles/PMC9138571/) | 2022 |
| cc352DressEaaci | [EAACI position paper · DRESS in children](https://pmc.ncbi.nlm.nih.gov/articles/PMC12210004/) | 2025 |
| cc352DrugAllergy | [DGAKI guideline · Allergological diagnosis of drug hypersensitivity](https://pmc.ncbi.nlm.nih.gov/articles/PMC10495942/) | 2023 |
| cc352Agep | [AGEP review · Am J Clin Dermatol](https://pmc.ncbi.nlm.nih.gov/articles/PMC10166469/) | 2023 |
| cc352S3Pso1 | [S3 guideline Psoriasis vulgaris · Part 1 · JDDG](https://pmc.ncbi.nlm.nih.gov/articles/PMC12800871/) | 2026 |
| cc352S3Pso2 | [S3 guideline Psoriasis vulgaris · Part 2 · JDDG](https://pmc.ncbi.nlm.nih.gov/articles/PMC12875186/) | 2026 |
| cc352Mtx | [EMA PRAC · Methotrexate dosing errors](https://www.ema.europa.eu/en/news/prac-recommends-new-measures-avoid-dosing-errors-methotrexate) | 2019-07-12 |
| cc352Jak | [EMA · Measures for JAK inhibitors in chronic inflammatory disorders](https://www.ema.europa.eu/en/news/ema-confirms-measures-minimise-risk-serious-side-effects-janus-kinase-inhibitors-chronic-inflammatory-disorders) | 2022-11-11 |
| cc352Hae | [WAO/EAACI guideline · Hereditary angioedema](https://pmc.ncbi.nlm.nih.gov/articles/PMC9023902/) | 2022 |
| cc352Hcq | [Hydroxychloroquine retinopathy screening guideline · Oman J Ophthalmol](https://pmc.ncbi.nlm.nih.gov/articles/PMC13043112/) | 2026 |
| cc352Cle | [Cutaneous lupus erythematosus review · An Bras Dermatol](https://pmc.ncbi.nlm.nih.gov/articles/PMC10173173/) | 2023 |
| cc352CleClin | [Clinical aspects of cutaneous lupus · Front Med](https://pmc.ncbi.nlm.nih.gov/articles/PMC9868707/) | 2023 |
| cc352ClePath | [Cutaneous lupus pathogenesis and therapy · Nat Rev Rheumatol](https://pmc.ncbi.nlm.nih.gov/articles/PMC12616405/) | 2025 |
| cc352DleScc | [Discoid lupus with squamous cell carcinoma · Lupus · PubMed abstract](https://pubmed.ncbi.nlm.nih.gov/26251401/) | 2015 |
| cc352Compress | [International consensus · Risks and contraindications of compression](https://pmc.ncbi.nlm.nih.gov/articles/PMC7383414/) | 2020 |
| cc352Ulcus | [AWMF S2k 037-009 · Ulcus cruris venosum · Version 4.0](https://register.awmf.org/assets/guidelines/037-009l_S2k_Diagnostik-Therapie-Ulcus-cruris-venosum__2024-01.pdf) | 2024-01-22 |
| cc352Aibd | [Diagnosis of autoimmune blistering diseases · Front Immunol](https://pmc.ncbi.nlm.nih.gov/articles/PMC11187241/) | 2024 |
| cc352ImacsCancer | [IMACS guideline · Myositis-associated cancer screening](https://pmc.ncbi.nlm.nih.gov/articles/PMC10834225/) | 2023 |
| cc352Mda5 | [Anti-MDA5 dermatomyositis review · Front Immunol](https://pmc.ncbi.nlm.nih.gov/articles/PMC8564476/) | 2021 |
| cc352Vte | [AWMF S2k 065-002 · Venenthrombose und Lungenembolie · Version 5.0](https://register.awmf.org/assets/guidelines/065-002l_S2k_Venenthrombose-Lungenembolie_2023-09.pdf) | 2023 |
| cc352Vasc | [Cutaneous vasculitis · algorithmic approach · Front Med](https://pmc.ncbi.nlm.nih.gov/articles/PMC9532537/) | 2022 |
| cc352VascBiopsy | [Leukocytoclastic vasculitis · Intern Emerg Med](https://pmc.ncbi.nlm.nih.gov/articles/PMC8195763/) | 2021 |
| cc352Uv | [DDG S1 013-029 · UV-Phototherapie und Photochemotherapie · Version 5.0](https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-029l_S1_Empfehlungen-UV-Therapie-Photochemotherapie_2026-04-komp.pdf) | 2026 |
| cc352UvFrench | [French guideline · Narrowband UVB in psoriasis · PubMed abstract](https://pubmed.ncbi.nlm.nih.gov/20110064/) | 2010 |
| cc352Nail | [Nail psoriasis · clinical features and severity · Ann Dermatol](https://pmc.ncbi.nlm.nih.gov/articles/PMC11291102/) | 2024 |
| cc352AbiDm | [Peripheral artery disease in diabetes · diagnosis · Medicina](https://pmc.ncbi.nlm.nih.gov/articles/PMC11279131/) | 2024 |
| cc352AbiEx | [Post-exercise ABI and exercise oximetry · Sci Rep](https://pmc.ncbi.nlm.nih.gov/articles/PMC7198590/) | 2020 |
| cc352Tbi | [Limitations of resting ABI · J Vasc Surg](https://pmc.ncbi.nlm.nih.gov/articles/PMC7203622/) | 2020 |
| cc352Npuap | [NPUAP · Revised pressure injury staging system](https://pmc.ncbi.nlm.nih.gov/articles/PMC5098472/) | 2016 |
| cc352MsdPressure | [MSD Manual Professional · Pressure injuries](https://www.msdmanuals.com/professional/dermatologic-disorders/pressure-injury/pressure-injuries) | 2026 |
| cc352Src | [Scleroderma renal crisis update · Clin Rev Allergy Immunol](https://pmc.ncbi.nlm.nih.gov/articles/PMC10167155/) | 2022 |
| cc352UsVoit | [Ultrasound morphology of melanoma sentinel nodes · J Clin Oncol · PubMed abstract](https://pubmed.ncbi.nlm.nih.gov/20065175/) | 2010 |
| cc352UsUlrich | [Ultrasound and FNAC of sentinel nodes · Ultraschall Med · PubMed abstract](https://pubmed.ncbi.nlm.nih.gov/24764213/) | 2015 |
| cc352Debrid | [Debridement of diabetic foot ulcers · Adv Wound Care](https://pmc.ncbi.nlm.nih.gov/articles/PMC9527061/) | 2021 |
| cc352Pg | [Pyoderma gangrenosum · diagnosis and management · Front Med](https://pmc.ncbi.nlm.nih.gov/articles/PMC9971223/) | 2023 |
| cc352Gran | [Non-infectious granulomatous dermatoses · Indian Dermatol Online J](https://pmc.ncbi.nlm.nih.gov/articles/PMC8354400/) | 2021 |
| cc352Nl | [S1 guideline · Necrobiosis lipoidica · JDDG](https://pmc.ncbi.nlm.nih.gov/articles/PMC12968943/) | 2025 |
| cc352Lde | [Lichenoid drug eruption · Clin Cosmet Investig Dermatol](https://pmc.ncbi.nlm.nih.gov/articles/PMC12672158/) | 2025 |
| cc352LivMulti | [Livedoid vasculopathy · multidisciplinary approach · Int J Womens Dermatol](https://pmc.ncbi.nlm.nih.gov/articles/PMC8721056/) | 2021 |
| cc352Lv | [Livedoid vasculopathy · Front Med](https://pmc.ncbi.nlm.nih.gov/articles/PMC9574051/) | 2022 |
| cc352Mast | [French guidelines · Nonadvanced mastocytosis in adults](https://pmc.ncbi.nlm.nih.gov/articles/PMC12492810/) | 2025 |
| cc352Morphea | [Morphea · 2023 update · Front Med](https://pmc.ncbi.nlm.nih.gov/articles/PMC9969991/) | 2023 |
| cc352MorphPed | [Morphea in children · Indian Dermatol Online J](https://pmc.ncbi.nlm.nih.gov/articles/PMC7247622/) | 2020 |
| cc352Para | [Paraneoplastic dermatoses · J Clin Med](https://pmc.ncbi.nlm.nih.gov/articles/PMC11818922/) | 2025 |
| cc352SarcSkin | [Sarcoidosis and its skin manifestations · Cureus](https://pmc.ncbi.nlm.nih.gov/articles/PMC9481194/) | 2022 |
| cc352SarcHeart | [Cardiac sarcoidosis · Curr Cardiol Rep](https://pmc.ncbi.nlm.nih.gov/articles/PMC7092931/) | 2019 |
| cc352Ceap | [CEAP classification · 2020 update · PubMed abstract](https://pubmed.ncbi.nlm.nih.gov/32113854/) | 2020 |
| cc352Cvi | [Chronic venous insufficiency · Korean J Intern Med](https://pmc.ncbi.nlm.nih.gov/articles/PMC6406103/) | 2019 |

## Assignment and omissions

14 questions extend lupus, 10 extend drug eruptions, and 56 open 28 topics with two questions each. No assigned question was omitted.

Deliberately not turned into questions because the opened evidence was insufficient or the answer would depend on the source: fixed laboratory intervals, exact drug doses, HLA-A*31:01 screening in Europeans, routine viral monitoring schedules and prophylactic ACE inhibition as a separate question.

## Integration

Register `items` and `sources` from `fach/pack-cc.mjs` in `fach/data.mjs`. This branch does not change shared files.

Checked in a disposable copy with only this pack added: 366 questions, 253 objective, 84 trainable topics, 206 competencies, 117 attainable, remaining minimum 241. The review export lists all 80 items as draft with resolved sources.

Two existing tests hold fixed totals and fail after registration until the lead integrator updates them:

- `tests/facharzt-content.test.js`, source test: add `pack-cc` to the module list `['bank', 'extra', 'oral']`.
- `tests/facharzt-ui-redesign.test.js`, topic filter test: the available and open topic counts are fixed at 56. With this pack alone they are 84.

With both changed in the copy, the complete suite passed.

Scheduler effects seen in the regenerated simulation:

- Seven questions on weekdays leave 67 questions unseen after one year (0 before). Seven a day leave 136 unseen after six months (48 before). The bank is larger while the daily number is unchanged.
- The columns "All 39 core topics" and "All 56 topics" in the simulation report keep their old labels and are not reliable until the script is updated.
