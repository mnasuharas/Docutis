# Clinician review queue

Nothing here has been approved by a physician. Every item has the status "clinician review required".

"preserved" means that the proposal asks for the same fact or decision as the live question. "refocused" means that the case now asks for a different decision or runs the question in the other direction, so the answer text differs from the live one. The live answer was not wrong in these cases unless section 1 says so. `fach/quality-v4/integration.mjs` sorts them into class A (same objective), B (changed objective) and C (needs its own ID). The learning engine counts attempts only for the exact revision, so no earlier success is credited to a new wording.

## 1. Decide first

No live answer was found that would put a patient at risk if believed. Three live answers are partly outdated or imprecise and carry the field `keyCorrection`: `pso-check-ag-biologic-goals`, `ros-check-ag-erythema-vasoconstrictor-tx` and `em-check-targets`. They change only after a physician agrees. `CORRECTIONS.md` shows old and new wording with the source passages. One live explanation cites the wrong paragraph of a law.

| ID | Key | Verification | Proposed answer | Look at |
| --- | --- | --- | --- | --- |
| `bk-check-ag-unterlassungszwang-counsel` | preserved | passage | Recognition possible without leaving the job | Live German explanation cites § 9 Abs. 8 SGB VII for the duty to take part in prevention. The statute places it in Abs. 4. Answer unchanged. |
| `ad-check-ag-pregnancy-systemic` | preserved | passage | Ciclosporin | Correction candidate cleared. The S3 guideline 2026 still names ciclosporin first in pregnancy (off-label) and advises against dupilumab, JAK inhibitors and methotrexate. Answer unchanged. |
| `pso-check-ag-biologic-goals` | refocused A | passage | Minimum target PASI 75 missed | Live text accepts PASI 50–75 with DLQI up to 5. The guideline text read names PASI 75 as minimum and PASI 90 or PASI below 2 as goal. Answer changed in scope. |
| `em-check-targets` | preserved | passage | Single lesions fixed for days | Live text says evolution over about two days. One source confirms that targets form over 48 hours, another that each lesion stays for at least seven days. The proposal asks about the feature that separates them from wheals. |
| `ros-check-ag-erythema-vasoconstrictor-tx` | preserved | passage | Brimonidine 0.33% | Live answer lists oxymetazoline beside brimonidine. Oxymetazoline has no approval in Germany and is off-label there. |
| `mel-check-duet-node-first-immunotherapy` | preserved | passage | Neoadjuvant PD-1-based therapy, then surgery | Guideline recommendation without a matching EU approval: neither Keytruda nor Opdivo lists neoadjuvant melanoma treatment. |
| `mel-check-duet-thin-tumour-imaging` | preserved | passage | None | German S3 text: no cross-sectional imaging up to stage IIB without symptoms. European update recommends imaging in stages IIB and IIC. |
| `mel-check-duet-clear-node-ultrasound` | preserved | passage | Sentinel lymph node biopsy | Sentinel node threshold differs: German 1.0 mm (0.75 mm with risk factors), European 0.8 mm with risk factors. |
| `dfsp-check-duet-undermining-growth` | preserved | passage | Micrographically controlled surgery | Margins if micrographic surgery is not available: German S1 1–2 cm, European update 2–3 cm. |
| `mcc-check-duet-after-clear-excision` | preserved | passage | Adjuvant radiotherapy | Omission in low-risk tumours is discussed abroad. The German S2k guideline currently advises against it. The stem names risk factors. |
| `pv-check-ag-pdai-severity-class` | refocused B | passage | Moderate to severe | German S2k 2026 uses 15 as cut-off, EADV uses 15 and 45. The stem names the German guideline. |

## 2. High priority, refocused

| ID | Key | Verification | Proposed answer | Look at |
| --- | --- | --- | --- | --- |
| `ad-check-ag-t2t-counsel` | refocused A | passage | Discuss changing therapy | Absolute distractors; threshold to be checked at source |
| `acne-check-ag-iso-ppp-monitor` | refocused B | passage | Continue contraception for one month | Key longest; concrete decision (test timing, contraception end) missing |
| `acne-check-ag-iso-iih-monitor` | refocused B | passage | Stop both, refer as an emergency | Key contains the explanation; Turkish calls the distractor that requires waiting |
| `scc-plug` | refocused C | passage | Excise completely and examine histology | One-line recall; the unsafe conclusion (no histology) is not addressed |
| `ak-work` | refocused B | passage | Report of suspected BK 5103 | Lesion threshold for BK 5103 missing, two implausible exposures, topic prefix |
| `drug-check-oedema` | refocused A | passage | DRESS | Comedones and a stable macule are no competitors |
| `bp-check-ag-histo-prebullous` | refocused A | passage | Perilesional direct immunofluorescence | Key is far longer than the distractors, which are absolute |
| `pv-check-ag-dd-oral-mmp-olp` | refocused B | passage | Mucosal pemphigus vulgaris | Swab and IgE are not competitors; result interpretation not tested |
| `mmp-check-ag-ocular-scarring-comp` | refocused B | passage | Refer urgently to ophthalmology | Key much longer; distractors labelled harmless |
| `mmp-check-ag-aerodigestive-comp` | refocused B | passage | Immediate laryngoscopy | Distractors labelled uncomplicated |
| `fifth-check-adult` | refocused C | passage | Test parvovirus B19 IgG and IgM | Comedones and nail pits are not competitors |
| `meas-check-prodrome` | refocused C | passage | Isolate and report suspected measles | Arthritis and zoster prodromes do not compete; contagion and notification missing |
| `nlp-check-ag-pterygium-clinical` | refocused B | passage | Prompt intralesional triamcinolone | Distractors labelled harmless or self-healing; key contains the interpretation |
| `nlp-check-ag-isolated-dd-clinical` | refocused B | partial | Nail matrix biopsy | Consensus supports biopsy at a site chosen by the clinical findings. That thin, ridged plates point to the matrix is textbook knowledge |
| `tss-check-peeling` | refocused C | passage | Treat shock, remove the source, give antibiotics | Sources give 3–7 days and one to two weeks for desquamation. |
| `ich-check-ag-collodion-dx` | refocused C | passage | Humid incubator and fluid balance | Statement question; removing the membrane surgically is not a competitor |

## 3. High priority, same decision

| ID | Key | Verification | Proposed answer | Look at |
| --- | --- | --- | --- | --- |
| `pso-check-ag-upgrade-criteria` | preserved | passage | Offer systemic therapy | Absolute distractors and longest key; good vignette worth keeping |
| `pso-check-ag-mtx-folic-route` | preserved | passage | 5 mg on Tuesday evening | One guideline schedule. Other schedules are in use. |
| `pso-check-ag-mtx-monitoring` | preserved | passage | Hold the drug and assess the lungs now | Distractors no clinician would choose (inhaled antihistamine) |
| `pso-check-ag-erythroderma-comp` | preserved | passage | Psoriatic erythroderma | Labels such as mild and uncomplicated exclude the distractors; pustular flare is the real competitor |
| `pso-check-ag-bimekizumab-candida-counsel` | preserved | passage | Oral candidiasis | Fabricated adverse effects as distractors |
| `pso-check-ag-dd-sec-syphilis` | preserved | passage | Secondary syphilis | Melasma and erythema nodosum do not compete with a palmoplantar eruption |
| `ad-check-ag-proactive-tci` | preserved | passage | Tacrolimus ointment twice weekly | Labelled use, duration and guideline basis to be stated |
| `ad-check-ag-dupilumab-ocular` | preserved | passage | Continue and give artificial tears |  |
| `ad-check-ag-jaki-prac` | preserved | passage | Only without a suitable alternative | High dose to lower infection risk is not plausible |
| `ad-check-ag-zoster-counsel` | preserved | passage | Start the inactivated vaccine now |  |
| `ad-check-ag-eczema-herpeticum` | preserved | passage | Eczema herpeticum | Recognition only; next step missing; distractors excluded by their own labels |
| `ad-check-ag-dd-ctcl` | preserved | passage | Mycosis fungoides | Versicolor and urticarial drug eruption do not last two years as plaques |
| `acne-check-ag-topical-retinoid-preg` | preserved | passage | Switch to azelaic acid now | State that the ban is precautionary and applies from planning |
| `af-check-ag-steroids-first-tx` | preserved | passage | Prednisolone first, isotretinoin later | Dose and sequence need a dated source; topical-only distractor implausible |
| `af-check-ag-iso-induced-tx` | preserved | passage | Pause isotretinoin, start prednisolone | Systemic features beyond bone pain not given |
| `hs-check-ag-scc-comp` | preserved | passage | Squamous cell carcinoma | Distractors labelled benign or uncomplicated |
| `hs-check-ag-ibd-comp` | preserved | passage | Crohn disease | German distractor is meaningless (IgA at the papillary tip) and differs from English |
| `mls-check-ag-pregnancy-safe-tx` | preserved | passage | Azelaic acid | Distractors contain the word pregnancy as a warning (despite pregnancy) |
| `vit-check-ag-ruxolitinib-tx` | preserved | passage | Ruxolitinib cream | Approval and guideline position mixed; German says contraindicated with wish to conceive/pregnancy, Turkish and English say pregnancy and lactation |
| `mel-check-duet-deep-margin` | preserved | passage | 2 cm | Tied to S3 version 3.3; check whether a newer version changes margins |
| `ak-lip` | preserved | passage | Biopsy of the indurated area | No vignette; German stem ungrammatical shorthand |
| `scc-check-duet-low-risk-margin` | preserved | passage | 5 mm | EADO 2026: 4–6 mm for low risk, 6–10 mm for high risk. |
| `scc-check-duet-unresectable-temple` | preserved | passage | Cemiplimab | State the regulatory basis separately from the guideline |
| `scc-check-duet-no-risk-no-scan` | preserved | passage | Clinical examination of skin and nodes |  |
| `ak-check-duet-transplant-field` | preserved | passage | 5-Fluorouracil | EDF: PDT, 5-FU and diclofenac grade B, imiquimod grade C in immunosuppressed patients. |
| `drug-check-warning` | preserved | passage | Skin pain and lip erosions | Recognition only, key is the only alarming option |
| `ana-check-training` | preserved | passage | Two auto-injectors with hands-on training | Safety-critical discharge step with joke distractors (hand over the brand name only) |
| `bp-check-ag-gliptin-clinical` | preserved | passage | Linagliptin | Metformin as sole drug and folic acid are not competitors; next step missing |
| `pv-check-ag-dd-pnp` | preserved | passage | Paraneoplastic pemphigus | Psoriasis and epidermolysis bullosa simplex are not competitors |
| `dh-check-ag-biopsy-serology-dx` | preserved | passage | Normal skin next to a lesion | Double question; key more than 100 characters |
| `cap-check-kerion` | preserved | passage | Kerion | Telogen effluvium and alopecia areata do not compete with a boggy pustular plaque; abscess is missing |
| `var-check-lung` | preserved | passage | Varicella pneumonia | Bare frequency recall; explanation repeats the key; no clinical decision |
| `bk-check-ag-hav-early-counsel` | preserved | passage | The report aims to keep her in work | Absolute distractors; legal basis to be checked |

## 4. New drafts

| ID | Key | Verification | Proposed answer | Look at |
| --- | --- | --- | --- | --- |
| `qv4-sjs-scorten` | new | passage | 4 |  |
| `qv4-mtx-trimethoprim` | new | passage | Trimethoprim |  |
| `qv4-gc-test-of-cure` | new | partial | Test of cure and partner treatment | Dose and azithromycin combination under revision in Germany, therefore not asked. |
| `qv4-ct-lgv` | new | passage | Doxycycline for 21 days |  |
| `qv4-urt-updosing` | new | passage | Increase to up to four times the dose | Fourfold dose is off-label. Guideline validity expired in January 2025. |
| `qv4-urt-limited-workup` | new | passage | Blood count with CRP or ESR |  |
| `qv4-ls-clobetasol` | new | passage | Clobetasol propionate ointment |  |
| `qv4-ls-biopsy` | new | passage | Biopsy of the area |  |
| `qv4-ih-periocular` | new | passage | Oral propranolol | German guideline expired; propranolol remains the licensed first choice in the source read. |
| `qv4-ih-multiple` | new | passage | Ultrasound of liver and head |  |
| `qv4-pgest-dif` | new | passage | Pemphigoid gestationis |  |
| `qv4-pgest-newborn` | new | passage | Preterm birth and transient blisters are possible |  |
| `qv4-en-workup` | new | passage | Chest X-ray |  |
| `qv4-en-histology` | new | passage | Erythema nodosum |  |
| `qv4-irae-grade3` | new | passage | Withhold and consider a systemic steroid |  |
| `qv4-irae-pemphigoid` | new | passage | Direct immunofluorescence and BP180 antibodies |  |
| `qv4-pct-dx` | new | passage | Porphyria cutanea tarda |  |
| `qv4-pct-tx` | new | passage | Regular venesection |  |
| `qv4-nf1-criteria` | new | passage | Neurofibromatosis type 1 |  |
| `qv4-kawasaki-tx` | new | passage | Intravenous immunoglobulin and aspirin |  |
| `qv4-itch-lymphoma` | new | passage | Lymph node examination and chest X-ray |  |

## 5. Medium priority

| ID | Key | Verification | Proposed answer | Look at |
| --- | --- | --- | --- | --- |
| `pso-check-folds` | preserved | passage | Inverse psoriasis | Same objective as pso-fold |
| `pso-check-ag-cv-metabolic-comp` | refocused A | passage | Blood pressure, glucose and lipids | Hereditary spherocytosis and isolated hypothyroidism are not competitors |
| `pso-check-ag-drug-triggers-counsel` | preserved | passage | Metoprolol | Emollient and folic acid are not competitors |
| `pso-check-ag-dd-tinea-incognita` | preserved | passage | Scrapings for KOH and culture | Key much longer than distractors, biologic without diagnosis is not plausible |
| `ad-check-infant` | preserved | passage | Cheeks and extensor surfaces | Absolute distractors |
| `ad-check-colonisation` | refocused A | passage | Treat as colonisation, continue basic care | Absolute distractors; informal address in Turkish |
| `ad-check-ag-dd-seborrheic-infant` | preserved | passage | Infantile seborrhoeic dermatitis | Pemphigus vulgaris of infancy and nickel allergy are not competitors |
| `acne-drug` | preserved | passage | Steroid acne | Telegraphic stem, one-line explanation |
| `acne-check-endocrine` | preserved | passage | Hirsutism and oligomenorrhoea | Findings of ordinary acne are no competitors |
| `acne-check-ag-antibiotic-stewardship` | preserved | passage | With adapalene/BPO, three months at most |  |
| `acne-check-ag-nodule-vs-papule` | preserved | passage | Tender nodules | Open comedones and flat erythema give the answer away |
| `acne-check-ag-comedonica-vs-papulopust` | preserved | passage | Comedonal acne | Fistulating and fulminant acne are excluded by the stem itself |
| `acne-check-ag-tarda-class` | preserved | passage | Adult-onset acne (acne tarda) | Neonatal acne is excluded by the age in the stem |
| `hs-sites` | preserved | passage | Groins and inframammary folds | Telegraphic stem, implausible sites |
| `hs-early` | preserved | passage | Double-ended comedones | Telegraphic, one-line explanation |
| `hs-check-recurrent` | refocused A | passage | Four similar flares in six months |  |
| `hs-check-ag-ihs4-monitor` | refocused B | passage | 13, severe | Should require calculating or interpreting a score |
| `hs-check-ag-metabolic-monitor` | refocused A | passage | Blood pressure, HbA1c, lipids, depression questionnaire | Antibody profile and muscle biopsy are not competitors |
| `hs-check-ag-dx-ultrasound` | refocused A | passage | High-resolution ultrasound |  |
| `hs-check-ag-dx-no-routine-biopsy` | refocused A | passage | New indurated ulcer in an old scar | English stem says suspected or established, German and Turkish say typical disease |
| `ros-check-ag-papulopustular-tx` | preserved | passage | Ivermectin 1% | Double question; three drugs in the key |
| `mls-check-ag-iron-oxide-tx` | preserved | passage | Tinted product with iron oxides | Laser instead of sunscreen and UVB-only filter are not competitors |
| `vit-check-ag-nbuvb-tx` | preserved | passage | Whole-body narrowband UVB | Two-week cure with certain repigmentation is no competitor; key longest |
| `mel-check-second-read` | preserved | passage | Second dermatopathology opinion | Distractors are staging tests that no resident would choose for unclear histology |
| `mel-check-late-risk` | preserved | passage | Risk falls, but late relapse can occur | Absolute distractors (constant, exclusively) give the key away; no decision asked |
| `mel-check-duet-specific-structure` | refocused A | partial | Highly specific but not sensitive | Abstract only (specificity 97.3%). Sensitivity of pseudopods not read at source |
| `bcc-scar` | preserved | passage | Morphoeic basal cell carcinoma | Topic prefix, recall only |
| `bcc-pathway` | preserved | passage | Hedgehog | Topic prefix, recall only; overlaps bcc-check-patched |
| `scc-check-dermal` | refocused C | passage | Invasive carcinoma with a risk factor | Same objective as scc-membrane; the stem states the answer |
| `ak-check-transplant` | refocused A | passage | Person with a kidney transplant twelve years ago | Hay fever and healed contact dermatitis are not plausible competitors |
| `ctcl-check-poikiloderma` | refocused C | passage | Repeat biopsies from several lesions | Same objective as pattern-ctcl-dd; wheals and pustules are not plausible |
| `sweet-check-distribution` | refocused A | passage | Sweet syndrome | Only toe webs or under a watch are no competitors |
| `lp-check-ag-drug-lichenoid-dd` | preserved | passage | Lichenoid drug eruption | Distractor with mucosal disease is excluded by the stem |
| `hand-check-ag-chronic-def-dx` | refocused A | passage | Chronic hand eczema | Double question |
| `hand-check-ag-patch-mycology-dx` | preserved | passage | Mycology from hand and foot | X-ray and ferritin are not competitors |
| `patch-check-ag-late-reading-dx` | preserved | passage | Late reading after about one week |  |
| `patch-check-ag-allergic-vs-irritant-dx` | refocused A | passage | Allergic, two plus | Two plus requires papules and vesicles under the DKG scoring. |
| `le-malar` | preserved | passage | Acute cutaneous lupus erythematosus | Telegraphic stem, four-word explanation |
| `le-check-systemic` | preserved | passage | Anti-dsDNA and anti-Sm | Blistering-disease antibodies are no competitors |
| `le-check-cc-smoking` | preserved | passage | Stopping smoking | Vegetarian diet and endurance sport are no competitors |
| `bp-check-ag-neuro-clinical` | preserved | passage | Dementia | Epidemiology recall with irrelevant distractors |
| `pv-check-ag-mucosal-vs-mucocut-class` | refocused A | passage | Anti-desmoglein 1 is added | Definition recall with a sentence-long key |
| `dh-check-ag-linear-iga-dd` | refocused A | passage | Linear IgA disease |  |
| `zoster-check-prodrome` | refocused A | passage | Prodrome of herpes zoster | Scar and calcification are not competitors |
| `onych-mimic` | preserved | passage | Nail psoriasis | Telegraphic stem; Turkish leaves Latin term; explanation does not address the key |
| `ae-check-regrowth` | preserved | passage | Regrowth usually within one to three months | Absolute distractors; Turkish spells the term differently from the topic name |
| `par-check-barrier` | refocused B | passage | Keeping dry and a topical steroid | Informal address; no management step (irritant avoidance) |
| `spong-check-ag-eosinophilic-spong-histo` | refocused B | passage | Pemphigus herpetiformis | Melasma and ichthyosis are not competitors; mixed language abbreviations |
| `ich-check-ag-xli-vs-iv-dx` | preserved | passage | X-linked recessive ichthyosis | Distractors contain their own disproof (palmar hyperlinearity, adult paraneoplastic) |
| `eb-check-ag-deb-col7a1-class` | preserved | passage | Type VII collagen | Absolute third option (exclusively desmoglein-1); two questions in one; Turkish omits high risk and biallelic variants |

## 6. Standard priority

| ID | Key | Verification | Proposed answer | Look at |
| --- | --- | --- | --- | --- |
| `pso-check-tattoo` | preserved | passage | Koebner phenomenon | Term recall |
| `acne-check-pigment` | preserved | passage | Post-inflammatory hyperpigmentation |  |
| `acne-check-ag-four-pillars` | preserved | passage | Abnormal keratinisation in the infundibulum | Vasculitis and acantholysis are not competitors |
| `acne-check-ag-cacnes-inflammation` | preserved | passage | Activation of Toll-like receptor 2 | Dense mechanism recall |
| `acne-check-ag-closed-comedo` | refocused A | passage | Closed comedones | Definition; Turkish beyaz nokta is not clinical usage |
| `hs-check-tunnel` | preserved | passage | Draining tunnel | Stem describes the answer; informal address in German and Turkish |
| `hs-check-ag-not-hygiene-counsel` | preserved | passage | The cause is inflammation, not hygiene | Message is right; distractors self-evidently wrong |
| `hs-check-ag-wound-friction-counsel` | preserved | passage | Soft absorbent dressings, loose clothing |  |
| `bcc-check-rim` | preserved | passage | Arborising vessels | Recall of a morphology pair |
| `scc-check-bowen` | refocused B | passage | Bowen disease | Definition recall, overlaps the Bowen topic |
| `ak-check-barrier` | preserved | passage | Downward basal proliferation | Histology vocabulary only |
| `prp-check-hue` | refocused A | passage | Pityriasis rubra pilaris | Repeats pattern-prp-dd |
| `pr-check-guttate` | refocused A | passage | Guttate psoriasis |  |
| `lp-check-ag-oral-reticular-morph` | refocused A | passage | Oral lichen planus | Key contains the discriminator named in the stem |
| `seb-check-scalp` | refocused A | passage | Scalp psoriasis |  |
| `num-check-edge` | refocused B | passage | KOH microscopy | Same discriminator as pattern-num-dd |
| `le-check-winter` | preserved | passage | Chilblain lupus |  |
| `bp-check-complement` | preserved | passage | Complement activation with inflammatory cells |  |
| `bp-check-ag-healing-morph` | refocused A | passage | Bullous pemphigoid | Absolute distractors |
| `pv-check-plane` | preserved | passage | Suprabasal | Contained in pv-lysis |
| `pv-check-ag-crust-healing-morph` | refocused A | passage | Pemphigus vulgaris |  |
| `pv-check-ag-igg4-path` | preserved | passage | IgG4 against desmoglein 3 | Mechanism recall with implausible IgE and secretory IgA options |
| `lyme-check-expansion` | refocused A | passage | Erythema migrans | Absolute time frames in the distractors |
| `crur-check-mimic` | refocused A | passage | Candidal intertrigo | Same discriminator as pattern-crur-dd and pattern-cand-dd |
| `cand-check-wood` | refocused B | passage | Erythrasma: topical fusidic acid | Repeats pattern-erythr-dd |
| `vers-check-commensal` | refocused A | passage | Her own skin flora, no partner treatment |  |
| `var-check-neuro` | preserved | passage | Acute cerebellar ataxia | Stem describes ataxia, key names it |
| `scar-check-spread` | refocused A | passage | Scarlet fever | Unilateral rib distribution is no competitor |
| `kp-check-comedones` | refocused A | passage | Keratosis pilaris |  |
| `spoon-check-infant` | refocused A | passage | Explain and observe | Absolute distractors |
| `spong-check-ag-acute-vs-chronic-histo` | refocused B | passage | Lichenified eczema plaque for months | Options up to 170 characters |
| `eb-check-ag-four-planes-class` | refocused A | passage | Junctional EB | Options restate the stem (EBS/JEB/DEB/Kindler); autoantibodies and adult age cannot classify a hereditary disease |

## 7. Alternative wordings

22 texts in `alternatives.mjs` keep the original learning objective. "objective" goes with a class B or C item above. "distractor" replaces weak options of a live question.

| ID | Kind | Answer |
| --- | --- | --- |
| `scc-plug` | objective | Keratoacanthoma |
| `scc-check-dermal` | objective | Invasive squamous cell carcinoma |
| `ctcl-check-poikiloderma` | objective | Atrophy with net-like pigment |
| `fifth-check-adult` | objective | Symmetrical joint pain |
| `tss-check-peeling` | objective | Peeling of palms and soles |
| `meas-check-prodrome` | objective | Cough, coryza, red eyes |
| `ich-check-ag-collodion-dx` | objective | Several ichthyoses are possible |
| `num-check-edge` | objective | Scaly border, pale centre |
| `cand-check-wood` | objective | Erythrasma |
| `spong-check-ag-acute-vs-chronic-histo` | objective | Spongiosis with vesicles, epidermis barely thickened |
| `pattern-ctcl-dd` | distractor | Mycosis fungoides |
| `pattern-lp-morph` | distractor | Koebner phenomenon |
| `mel-check-duet-abcd-negative-nodule` | distractor | Firm and growing for six weeks |
| `nbar-check-fever` | distractor | Illness with high fever |
| `nbar-check-contour` | distractor | Groove that can be felt with a finger |
| `onych-check-thinning` | distractor | Nail lichen planus |
| `spoon-check-iron` | distractor | Haemochromatosis |
| `onych-check-gpt-confirm` | distractor | Mycological confirmation |
| `pv-check-ag-dsg-compensation-path` | distractor | Desmoglein 1 holds the skin together |
| `lcv-check-cc-urinalysis` | distractor | Urinalysis for blood and protein |
| `bio-check-cc-occult-hbv` | distractor | HBV DNA in blood |
| `drug-check-cc-viral-flare` | distractor | Reactivation of HHV-6 or CMV |

## 8. Explanations for unchanged live questions

Question, options and answer stay as they are. Check the explanations and the learning point. High priority first.

### Priority 1 (65)

`pattern-tss-dd`, `pattern-scab-counsel`, `sjs-check-cc-stop-culprit`, `sjs-check-cc-eye-exam`, `drug-check-cc-myocarditis`, `drug-check-cc-skin-pain`, `mtx-check-cc-daily-error`, `mtx-check-cc-dry-cough`, `jak-check-cc-age-smoking`, `jak-check-cc-vte-history`, `angio-check-cc-laryngeal-attack`, `angio-check-cc-dental-prophylaxis`, `drug-check-cc-aromatic-switch`, `drug-check-cc-pregnancy-provocation`, `drug-check-cc-late-autoimmunity`, `le-check-cc-hcq-macula`, `le-check-cc-thalidomide-pregnancy`, `le-check-cc-hcq-renal`, `le-check-cc-thalidomide-nerve`, `le-check-cc-fetal-block`, `le-check-cc-pregnancy-hcq`, `bio-check-cc-positive-igra`, `bio-check-cc-occult-hbv`, `compression-check-cc-severe-pad`, `compression-check-cc-heart-failure`, `dm-check-cc-tif1-cancer`, `dm-check-cc-mda5-ild`, `dvt-check-cc-high-probability`, `dvt-check-cc-low-probability`, `pad-check-cc-calcified`, `ssc-check-cc-renal-crisis`, `ssc-check-cc-steroid-risk`, `ulcer-check-cc-no-antibiotic`, `debrid-check-cc-dry-heel`, `debrid-check-cc-pathergy`, `puva-check-cc-pregnancy`, `puva-check-cc-ciclosporin`, `scc-check-duet-small-but-deep`, `scc-check-duet-two-brigham-factors`, `bowen-check-duet-licensed-topical`, `flap-check-duet-wait-for-margins`, `ks-check-duet-graft-recipient`, `uv-check-duet-counting-lesions`, `uv-check-duet-covered-diagnosis`, `cryo-check-duet-unclear-pigment`, `la-check-duet-metallic-taste`, `la-check-duet-slate-blue-skin`, `syph-check-gpt-diplopia`, `syph-check-gpt-rebound`, `onych-check-gpt-pigment`, `onych-check-gpt-nodule`, `scab-check-gpt-itch`, `meas-check-gpt-early-igm`, `zoster-check-gpt-ear`, `zoster-check-gpt-spread`, `zoster-check-gpt-brain`, `ana-check-gpt-stridor`, `ana-check-gpt-fatigue`, `ana-check-gpt-route`, `ana-check-gpt-h1`, `hpv-check-gpt-atypia`, `eh-check-gpt-erosions`, `eh-check-gpt-eyelid`, `nf-check-gpt-pain`, `nf-check-gpt-numb`

### Priority 2 (76)

`pattern-ctcl-dd`, `pattern-ssss-dd`, `pattern-tinea-dx`, `pattern-dh-dx`, `pattern-scab-clinical`, `bp-check-tense`, `pv-check-mucosa`, `syph-check-rising`, `ana-check-circulation`, `fol-check-contrast`, `nmel-check-distribution`, `bp-check-ag-histo-biopsy-site`, `drug-check-cc-viral-flare`, `drug-check-cc-hla-carbamazepine`, `drug-check-cc-ten-necrosis`, `le-check-cc-dermatomyositis`, `le-check-cc-scc-in-dle`, `dif-check-cc-transport`, `dif-check-cc-u-serration`, `lcv-check-cc-biopsy-age`, `lcv-check-cc-urinalysis`, `nb-check-cc-painful-erythema`, `nb-check-cc-persistent-erythema`, `pad-check-cc-post-exercise`, `ulcer-check-cc-reflux-ablation`, `us-check-cc-negative-node`, `mast-check-cc-systemic-workup`, `morph-check-cc-coup-de-sabre`, `morph-check-cc-joint-crossing`, `sarc-check-cc-lupus-pernio`, `sarc-check-cc-cardiac-block`, `pg-check-cc-edge-biopsy`, `pg-check-cc-not-specific`, `mel-check-duet-unpigmented-nail`, `mel-check-duet-nodules-along-drainage`, `mel-check-duet-scar-like-plaque`, `ak-check-duet-indurated-ear-lesion`, `scc-check-duet-painful-forehead`, `scc-check-duet-firm-neck-node`, `scc-check-duet-photosensitising-diuretic`, `bcc-check-duet-teenager-jaw-cysts`, `bcc-check-duet-diplopia-medial-canthus`, `bcc-check-duet-large-trunk-tumour`, `acral-check-duet-pigment-on-ridges`, `acral-check-duet-no-ridge-still-suspect`, `bowen-check-duet-fingertip-recurrence`, `nevus-check-duet-three-month-change`, `lm-check-duet-several-mapped-biopsies`, `lm-check-duet-pagetoid-partial-sample`, `sk-check-duet-veil-among-cysts`, `bx-check-duet-deep-tender-nodules`, `bx-check-duet-ulcerated-tumour-site`, `blue-check-duet-new-blue-near-scar`, `dfsp-check-duet-fusion-target`, `ka-check-duet-whole-architecture`, `ka-check-duet-sebaceous-companion`, `ks-check-duet-untreated-hiv`, `mcc-check-duet-distant-spread`, `solar-check-duet-grey-around-follicles`, `paget-check-duet-perianal-second-tumour`, `syph-check-gpt-stroke`, `syph-check-gpt-low-start`, `onych-check-gpt-confirm`, `scab-check-gpt-outbreak`, `meas-check-gpt-rna-window`, `scar-check-gpt-false-negative`, `lyme-check-gpt-roots`, `ana-check-gpt-baseline`, `ana-check-gpt-components`, `ana-check-gpt-faint`, `ana-check-gpt-local`, `ct-check-gpt-rectum`, `gc-check-gpt-susceptibility`, `hsv-check-gpt-vesicle`, `hsv-check-gpt-igg`, `koh-check-gpt-negative`

### Priority 3 (151)

`pattern-lp-dd`, `pattern-pr-dd`, `pattern-em-dd`, `pattern-scab-dd`, `pattern-contact-dd`, `pattern-seb-dd`, `pattern-dh-dd`, `pattern-urt-dd`, `pattern-kp-dd`, `pattern-fol-dd`, `pattern-prp-dd`, `pattern-fifth-dd`, `pattern-sixth-dd`, `pattern-sweet-dd`, `pattern-num-dd`, `pattern-tinea-dd`, `pattern-crur-dd`, `pattern-erythr-dd`, `pattern-cand-dd`, `pattern-cap-dd`, `pattern-ttm-dd`, `pattern-aa-dd`, `pattern-aga-dd`, `pattern-te-dd`, `pattern-ae-dd`, `pattern-aa-class`, `pattern-aga-clinical`, `pattern-te-path`, `pattern-erythr-dx`, `pattern-ped-dd`, `pattern-lp-morph`, `pattern-ped-class`, `bcc-check-patched`, `syph-check-latent`, `onych-check-superficial`, `onych-check-thinning`, `le-check-follicle`, `sixth-check-fever`, `ttm-check-nodes`, `par-check-green`, `club-check-profile`, `spoon-check-iron`, `nbar-check-fever`, `nbar-check-contour`, `lyme-check-latency`, `ad-check-ag-th2-cytokines`, `ad-check-ag-il31-pruritus`, `ad-check-ag-atopic-stigmata`, `bp-check-ag-distribution-morph`, `pv-check-ag-oral-erosions-morph`, `pv-check-ag-dsg-compensation-path`, `drug-check-cc-agep-il8`, `drug-check-cc-agep-pustules`, `le-check-cc-panniculitis-atrophy`, `le-check-cc-tumidus`, `le-check-cc-scle-no-atrophy`, `le-check-cc-uv-apoptosis`, `le-check-cc-type-one-ifn`, `np-check-cc-matrix-pits`, `np-check-cc-oil-drop`, `pressure-check-cc-stage-one`, `pressure-check-cc-unstageable`, `us-check-cc-peripheral-flow`, `gran-check-cc-annulare-mucin`, `gran-check-cc-naked-granuloma`, `iface-check-cc-lichenoid-drug`, `iface-check-cc-shared-pattern`, `liv-check-cc-sneddon`, `liv-check-cc-vasculopathy`, `mast-check-cc-darier`, `para-check-cc-necrolytic`, `para-check-cc-tripe-palms`, `cvi-check-cc-active-ulcer`, `cvi-check-cc-lipodermatosclerosis`, `mel-check-duet-abcd-negative-nodule`, `mel-check-duet-grey-ovoid-nests`, `mel-check-duet-sudden-dark-lagoons`, `mel-check-duet-peppering-white-zone`, `ak-check-duet-thick-scale-before-light`, `ak-check-duet-uvb-suppressor`, `ak-check-duet-new-lesions-beside-treated`, `ak-check-duet-blurred-lip-border`, `ak-check-duet-moderate-thickness`, `ak-check-duet-spiky-downgrowth`, `ak-check-duet-red-face-white-follicles`, `ak-check-duet-coiled-vessels-circles`, `scc-check-duet-blistering-genodermatosis`, `scc-check-duet-size-before-punch`, `bcc-check-duet-steroid-resistant-plaque`, `bcc-check-duet-lumbosacral-pink-dome`, `bcc-check-duet-yellow-lobules-crown`, `bcc-check-duet-clustered-coiled-vessels`, `bcc-check-duet-many-small-nests`, `bcc-check-duet-cleft-and-mucin`, `bcc-check-duet-epithelial-marker-pair`, `nevus-check-duet-polygonal-globules`, `sk-check-duet-fissures-and-openings`, `blue-check-duet-why-blue`, `df-check-duet-white-centre-fine-net`, `df-check-duet-shiny-streaks-limits`, `flap-check-duet-narrow-long-design`, `solar-check-duet-scalloped-edge`, `paget-check-duet-bright-cells-panel`, `xp-check-duet-excision-repair`, `xp-check-duet-variant-polymerase`, `cryo-check-duet-cold-precipitation`, `syph-check-gpt-aorta`, `syph-check-gpt-gumma`, `syph-check-gpt-folds`, `syph-check-gpt-scalp`, `onych-check-gpt-reduction`, `onych-check-gpt-outgrowth`, `onych-check-gpt-reservoir`, `onych-check-gpt-invasion`, `onych-check-gpt-speciation`, `onych-check-gpt-endonyx`, `onych-check-gpt-candida`, `scab-check-gpt-nodules`, `var-check-gpt-density`, `var-check-gpt-enanthem`, `var-check-gpt-acral`, `var-check-gpt-reactivation`, `tinea-check-gpt-follicular`, `tinea-check-gpt-edge`, `ped-check-gpt-hyphae`, `ped-check-gpt-vesicles`, `erythr-check-gpt-satellite`, `erythr-check-gpt-rods`, `imp-check-gpt-scratching`, `imp-check-gpt-carriage`, `imp-check-gpt-adhesion`, `imp-check-gpt-barrier`, `scar-check-gpt-site`, `zoster-check-gpt-scar`, `lyme-check-gpt-effusion`, `aa-check-gpt-comma`, `aa-check-gpt-band`, `aga-check-gpt-calibre`, `aga-check-gpt-units`, `te-check-gpt-roots`, `te-check-gpt-shift`, `ct-check-gpt-self-swab`, `ery-check-gpt-margin`, `ery-check-gpt-cheeks`, `gc-check-gpt-smear`, `hiv-check-gpt-tongue`, `hiv-check-gpt-spindle`, `hpv-check-gpt-inspection`, `koh-check-gpt-yeast`, `moll-check-gpt-core`, `moll-check-gpt-halo`

