# Clinician review queue

Nothing here has been approved by a physician. Every item has the status "clinician review required".

"preserved" means that the proposal asks for the same fact or decision as the live question. "refocused" means that the case now asks for a different decision or runs the question in the other direction, so the answer text differs from the live one. The live answer was not wrong in these cases unless section 1 says so. Each refocused item needs an explicit decision, because learning progress stays attached to the same ID.

## 1. Decide first

No live answer was found that would put a patient at risk if believed. Three live answers are partly outdated or imprecise and carry the field `keyCorrection`: `pso-check-ag-biologic-goals`, `ros-check-ag-erythema-vasoconstrictor-tx` and `em-check-targets`. They change only after a physician agrees. One live explanation cites the wrong paragraph of a law.

| ID | Key | Verification | Proposed answer | Look at |
| --- | --- | --- | --- | --- |
| `bk-check-ag-unterlassungszwang-counsel` | preserved | passage | Recognition possible without leaving the job | Live German explanation cites § 9 Abs. 8 SGB VII for the duty to take part in prevention. The statute places it in Abs. 4. Answer unchanged. |
| `ad-check-ag-pregnancy-systemic` | preserved | passage | Ciclosporin | Correction candidate cleared. The S3 guideline 2026 still names ciclosporin first in pregnancy (off-label) and advises against dupilumab, JAK inhibitors and methotrexate. Answer unchanged. |
| `pso-check-ag-biologic-goals` | refocused | passage | Minimum target PASI 75 missed | Live text accepts PASI 50–75 with DLQI up to 5. The guideline text read names PASI 75 as minimum and PASI 90 or PASI below 2 as goal. Answer changed in scope. |
| `em-check-targets` | preserved | passage | Single lesions fixed for days | Live text says about two days at a fixed site. Source read gives at least seven days. Wording corrected, principle unchanged. |
| `ros-check-ag-erythema-vasoconstrictor-tx` | preserved | passage | Brimonidine 0.33% | Live answer lists oxymetazoline beside brimonidine. Oxymetazoline has no approval in Germany and is off-label there. |
| `mel-check-duet-node-first-immunotherapy` | preserved | partial | Neoadjuvant PD-1-based therapy, then surgery | Guideline recommendation without a matching EU approval: neither Keytruda nor Opdivo lists neoadjuvant melanoma treatment. |
| `mel-check-duet-thin-tumour-imaging` | preserved | passage | None | German S3 text: no cross-sectional imaging up to stage IIB without symptoms. European update recommends imaging from IIB (abstract). |
| `mel-check-duet-clear-node-ultrasound` | preserved | partial | Sentinel lymph node biopsy | Sentinel node threshold differs: German 1.0 mm (0.75 mm with risk factors), European 0.8 mm with risk factors. |
| `dfsp-check-duet-undermining-growth` | preserved | partial | Micrographically controlled surgery | Margins if micrographic surgery is not available: German S1 1–2 cm, European update 2–3 cm. |
| `mcc-check-duet-after-clear-excision` | preserved | partial | Adjuvant radiotherapy | Omitting radiotherapy is accepted in selected low-risk tumours. The new stem names risk factors. |
| `pv-check-ag-pdai-severity-class` | refocused | passage | Moderate to severe | German S2k 2026 uses 15 as cut-off, EADV uses 15 and 45. The stem names the German guideline. |

## 2. High priority, refocused

| ID | Key | Verification | Proposed answer | Look at |
| --- | --- | --- | --- | --- |
| `ad-check-ag-t2t-counsel` | refocused | passage | Discuss changing therapy | Absolute distractors; threshold to be checked at source |
| `acne-check-ag-iso-ppp-monitor` | refocused | passage | Continue contraception for one month | Key longest; concrete decision (test timing, contraception end) missing |
| `acne-check-ag-iso-iih-monitor` | refocused | passage | Stop both, refer as an emergency | Key contains the explanation; Turkish calls the distractor that requires waiting |
| `scc-plug` | refocused | passage | Excise completely and examine histology | One-line recall; the unsafe conclusion (no histology) is not addressed |
| `ak-work` | refocused | passage | Report of suspected BK 5103 | Lesion threshold for BK 5103 missing, two implausible exposures, topic prefix |
| `drug-check-oedema` | refocused | passage | DRESS | Comedones and a stable macule are no competitors |
| `bp-check-ag-histo-prebullous` | refocused | passage | Perilesional direct immunofluorescence | Key is far longer than the distractors, which are absolute |
| `pv-check-ag-dd-oral-mmp-olp` | refocused | passage | Mucosal pemphigus vulgaris | Swab and IgE are not competitors; result interpretation not tested |
| `mmp-check-ag-ocular-scarring-comp` | refocused | passage | Refer urgently to ophthalmology | Key much longer; distractors labelled harmless |
| `mmp-check-ag-aerodigestive-comp` | refocused | passage | Immediate laryngoscopy | Distractors labelled uncomplicated |
| `fifth-check-adult` | refocused | partial | Test parvovirus B19 IgG and IgM | Pregnancy management read as abstract; adult signs read in full |
| `meas-check-prodrome` | refocused | passage | Isolate and report suspected measles | Arthritis and zoster prodromes do not compete; contagion and notification missing |
| `nlp-check-ag-pterygium-clinical` | refocused | passage | Prompt intralesional triamcinolone | Distractors labelled harmless or self-healing; key contains the interpretation |
| `nlp-check-ag-isolated-dd-clinical` | refocused | partial | Nail matrix biopsy | Isolated nail disease supported; matrix as biopsy site is textbook knowledge |
| `tss-check-peeling` | refocused | passage | Treat shock, remove the source, give antibiotics | Sources give 3–7 days and one to two weeks for desquamation. |
| `ich-check-ag-collodion-dx` | refocused | passage | Humid incubator and fluid balance | Statement question; removing the membrane surgically is not a competitor |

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
| `qv4-pct-tx` | new | partial | Regular venesection | Venesection read in full; toxicity of standard-dose hydroxychloroquine not read at source |
| `qv4-nf1-criteria` | new | passage | Neurofibromatosis type 1 |  |
| `qv4-kawasaki-tx` | new | passage | Intravenous immunoglobulin and aspirin |  |
| `qv4-itch-lymphoma` | new | passage | Lymph node examination and chest X-ray |  |

## 5. Medium priority

| ID | Key | Verification | Proposed answer | Look at |
| --- | --- | --- | --- | --- |
| `pso-check-folds` | preserved | passage | Inverse psoriasis | Same objective as pso-fold |
| `pso-check-ag-cv-metabolic-comp` | refocused | passage | Blood pressure, glucose and lipids | Hereditary spherocytosis and isolated hypothyroidism are not competitors |
| `pso-check-ag-drug-triggers-counsel` | preserved | passage | Metoprolol | Emollient and folic acid are not competitors |
| `pso-check-ag-dd-tinea-incognita` | preserved | passage | Scrapings for KOH and culture | Key much longer than distractors, biologic without diagnosis is not plausible |
| `ad-check-infant` | preserved | passage | Cheeks and extensor surfaces | Absolute distractors |
| `ad-check-colonisation` | refocused | passage | Treat as colonisation, continue basic care | Absolute distractors; informal address in Turkish |
| `ad-check-ag-dd-seborrheic-infant` | preserved | passage | Infantile seborrhoeic dermatitis | Pemphigus vulgaris of infancy and nickel allergy are not competitors |
| `acne-drug` | preserved | passage | Steroid acne | Telegraphic stem, one-line explanation |
| `acne-check-endocrine` | preserved | passage | Hirsutism and oligomenorrhoea | Findings of ordinary acne are no competitors |
| `acne-check-ag-antibiotic-stewardship` | preserved | passage | With adapalene/BPO, three months at most |  |
| `acne-check-ag-nodule-vs-papule` | preserved | passage | Tender nodules | Open comedones and flat erythema give the answer away |
| `acne-check-ag-comedonica-vs-papulopust` | preserved | passage | Comedonal acne | Fistulating and fulminant acne are excluded by the stem itself |
| `acne-check-ag-tarda-class` | preserved | passage | Adult-onset acne (acne tarda) | Neonatal acne is excluded by the age in the stem |
| `hs-sites` | preserved | passage | Groins and inframammary folds | Telegraphic stem, implausible sites |
| `hs-early` | preserved | passage | Double-ended comedones | Telegraphic, one-line explanation |
| `hs-check-recurrent` | refocused | passage | Four similar flares in six months |  |
| `hs-check-ag-ihs4-monitor` | refocused | passage | 13, severe | Should require calculating or interpreting a score |
| `hs-check-ag-metabolic-monitor` | refocused | passage | Blood pressure, HbA1c, lipids, depression questionnaire | Antibody profile and muscle biopsy are not competitors |
| `hs-check-ag-dx-ultrasound` | refocused | passage | High-resolution ultrasound |  |
| `hs-check-ag-dx-no-routine-biopsy` | refocused | passage | New indurated ulcer in an old scar | English stem says suspected or established, German and Turkish say typical disease |
| `ros-check-ag-papulopustular-tx` | preserved | passage | Ivermectin 1% | Double question; three drugs in the key |
| `mls-check-ag-iron-oxide-tx` | preserved | passage | Tinted product with iron oxides | Laser instead of sunscreen and UVB-only filter are not competitors |
| `vit-check-ag-nbuvb-tx` | preserved | passage | Whole-body narrowband UVB | Two-week cure with certain repigmentation is no competitor; key longest |
| `mel-check-second-read` | preserved | passage | Second dermatopathology opinion | Distractors are staging tests that no resident would choose for unclear histology |
| `mel-check-late-risk` | preserved | passage | Risk falls, but late relapse can occur | Absolute distractors (constant, exclusively) give the key away; no decision asked |
| `mel-check-duet-specific-structure` | refocused | partial | Highly specific but not sensitive | Abstract only |
| `bcc-scar` | preserved | partial | Morphoeic basal cell carcinoma | Subtype description supported; the scar-like presentation is textbook knowledge |
| `bcc-pathway` | preserved | partial | Hedgehog | Hedgehog mechanism not checked at a passage |
| `scc-check-dermal` | refocused | partial | Invasive carcinoma with a risk factor | Perineural threshold of 0.1 mm not checked at a passage |
| `ak-check-transplant` | refocused | partial | Person with a kidney transplant twelve years ago | Relative risk after transplantation not checked at a passage |
| `ctcl-check-poikiloderma` | refocused | passage | Repeat biopsies from several lesions | Same objective as pattern-ctcl-dd; wheals and pustules are not plausible |
| `sweet-check-distribution` | refocused | passage | Sweet syndrome | Only toe webs or under a watch are no competitors |
| `lp-check-ag-drug-lichenoid-dd` | preserved | passage | Lichenoid drug eruption | Distractor with mucosal disease is excluded by the stem |
| `hand-check-ag-chronic-def-dx` | refocused | passage | Chronic hand eczema | Double question |
| `hand-check-ag-patch-mycology-dx` | preserved | passage | Mycology from hand and foot | X-ray and ferritin are not competitors |
| `patch-check-ag-late-reading-dx` | preserved | passage | Late reading after about one week |  |
| `patch-check-ag-allergic-vs-irritant-dx` | refocused | passage | Allergic, two plus | Two plus requires papules and vesicles under the DKG scoring. |
| `le-malar` | preserved | passage | Acute cutaneous lupus erythematosus | Telegraphic stem, four-word explanation |
| `le-check-systemic` | preserved | passage | Anti-dsDNA and anti-Sm | Blistering-disease antibodies are no competitors |
| `le-check-cc-smoking` | preserved | passage | Stopping smoking | Vegetarian diet and endurance sport are no competitors |
| `bp-check-ag-neuro-clinical` | preserved | passage | Dementia | Epidemiology recall with irrelevant distractors |
| `pv-check-ag-mucosal-vs-mucocut-class` | refocused | passage | Anti-desmoglein 1 is added | Definition recall with a sentence-long key |
| `dh-check-ag-linear-iga-dd` | refocused | passage | Linear IgA disease |  |
| `zoster-check-prodrome` | refocused | passage | Prodrome of herpes zoster | Scar and calcification are not competitors |
| `onych-mimic` | preserved | passage | Nail psoriasis | Telegraphic stem; Turkish leaves Latin term; explanation does not address the key |
| `ae-check-regrowth` | preserved | passage | Regrowth usually within one to three months | Absolute distractors; Turkish spells the term differently from the topic name |
| `par-check-barrier` | refocused | passage | Keeping dry and a topical steroid | Informal address; no management step (irritant avoidance) |
| `spong-check-ag-eosinophilic-spong-histo` | refocused | passage | Pemphigus herpetiformis | Melasma and ichthyosis are not competitors; mixed language abbreviations |
| `ich-check-ag-xli-vs-iv-dx` | preserved | partial | X-linked recessive ichthyosis | One of two sources blocked |
| `eb-check-ag-deb-col7a1-class` | preserved | passage | Type VII collagen | Absolute third option (exclusively desmoglein-1); two questions in one; Turkish omits high risk and biallelic variants |

## 6. Standard priority

| ID | Key | Verification | Proposed answer | Look at |
| --- | --- | --- | --- | --- |
| `pso-check-tattoo` | preserved | passage | Koebner phenomenon | Term recall |
| `acne-check-pigment` | preserved | passage | Post-inflammatory hyperpigmentation |  |
| `acne-check-ag-four-pillars` | preserved | passage | Abnormal keratinisation in the infundibulum | Vasculitis and acantholysis are not competitors |
| `acne-check-ag-cacnes-inflammation` | preserved | passage | Activation of Toll-like receptor 2 | Dense mechanism recall |
| `acne-check-ag-closed-comedo` | refocused | passage | Closed comedones | Definition; Turkish beyaz nokta is not clinical usage |
| `hs-check-tunnel` | preserved | passage | Draining tunnel | Stem describes the answer; informal address in German and Turkish |
| `hs-check-ag-not-hygiene-counsel` | preserved | passage | The cause is inflammation, not hygiene | Message is right; distractors self-evidently wrong |
| `hs-check-ag-wound-friction-counsel` | preserved | passage | Soft absorbent dressings, loose clothing |  |
| `bcc-check-rim` | preserved | passage | Arborising vessels | Recall of a morphology pair |
| `scc-check-bowen` | refocused | partial | Bowen disease | Cited chapter not re-read |
| `ak-check-barrier` | preserved | passage | Downward basal proliferation | Histology vocabulary only |
| `prp-check-hue` | refocused | passage | Pityriasis rubra pilaris | Repeats pattern-prp-dd |
| `pr-check-guttate` | refocused | passage | Guttate psoriasis |  |
| `lp-check-ag-oral-reticular-morph` | refocused | passage | Oral lichen planus | Key contains the discriminator named in the stem |
| `seb-check-scalp` | refocused | partial | Scalp psoriasis | Separate signs supported, the direct comparison is textbook knowledge |
| `num-check-edge` | refocused | passage | KOH microscopy | Same discriminator as pattern-num-dd |
| `le-check-winter` | preserved | passage | Chilblain lupus |  |
| `bp-check-complement` | preserved | passage | Complement activation with inflammatory cells |  |
| `bp-check-ag-healing-morph` | refocused | partial | Bullous pemphigoid | Absence of scarring is not discussed in the source read |
| `pv-check-plane` | preserved | partial | Suprabasal | Source read says lower epidermis; suprabasal level is textbook knowledge |
| `pv-check-ag-crust-healing-morph` | refocused | passage | Pemphigus vulgaris |  |
| `pv-check-ag-igg4-path` | preserved | passage | IgG4 against desmoglein 3 | Mechanism recall with implausible IgE and secretory IgA options |
| `lyme-check-expansion` | refocused | passage | Erythema migrans | Absolute time frames in the distractors |
| `crur-check-mimic` | refocused | passage | Candidal intertrigo | Same discriminator as pattern-crur-dd and pattern-cand-dd |
| `cand-check-wood` | refocused | passage | Erythrasma: topical fusidic acid | Repeats pattern-erythr-dd |
| `vers-check-commensal` | refocused | passage | Her own skin flora, no partner treatment |  |
| `var-check-neuro` | preserved | passage | Acute cerebellar ataxia | Stem describes ataxia, key names it |
| `scar-check-spread` | refocused | passage | Scarlet fever | Unilateral rib distribution is no competitor |
| `kp-check-comedones` | refocused | passage | Keratosis pilaris |  |
| `spoon-check-infant` | refocused | passage | Explain and observe | Absolute distractors |
| `spong-check-ag-acute-vs-chronic-histo` | refocused | passage | Lichenified eczema plaque for months | Options up to 170 characters |
| `eb-check-ag-four-planes-class` | refocused | passage | Junctional EB | Options restate the stem (EBS/JEB/DEB/Kindler); autoantibodies and adult age cannot classify a hereditary disease |

## 7. Explanations for live high-risk questions

Stem, options and key are unchanged. Check only the explanations of the two wrong options and the learning point.

`scc-check-duet-small-but-deep`, `scc-check-duet-two-brigham-factors`, `bowen-check-duet-licensed-topical`, `ks-check-duet-graft-recipient`, `drug-check-cc-myocarditis`, `drug-check-cc-skin-pain`, `drug-check-cc-aromatic-switch`, `drug-check-cc-pregnancy-provocation`, `drug-check-cc-late-autoimmunity`, `ana-check-gpt-stridor`, `ana-check-gpt-fatigue`, `ana-check-gpt-route`, `ana-check-gpt-h1`, `angio-check-cc-laryngeal-attack`, `angio-check-cc-dental-prophylaxis`, `le-check-cc-hcq-macula`, `le-check-cc-thalidomide-pregnancy`, `le-check-cc-hcq-renal`, `le-check-cc-thalidomide-nerve`, `le-check-cc-fetal-block`, `le-check-cc-pregnancy-hcq`, `dm-check-cc-tif1-cancer`, `dm-check-cc-mda5-ild`, `ssc-check-cc-renal-crisis`, `ssc-check-cc-steroid-risk`, `zoster-check-gpt-ear`, `zoster-check-gpt-spread`, `zoster-check-gpt-brain`, `pattern-scab-counsel`, `scab-check-gpt-itch`, `onych-check-gpt-pigment`, `onych-check-gpt-nodule`, `syph-check-gpt-diplopia`, `syph-check-gpt-rebound`, `hpv-check-gpt-atypia`, `meas-check-gpt-early-igm`, `dvt-check-cc-high-probability`, `dvt-check-cc-low-probability`, `compression-check-cc-severe-pad`, `compression-check-cc-heart-failure`, `pad-check-cc-calcified`, `uv-check-duet-counting-lesions`, `uv-check-duet-covered-diagnosis`, `sjs-check-cc-stop-culprit`, `sjs-check-cc-eye-exam`, `eh-check-gpt-erosions`, `eh-check-gpt-eyelid`, `nf-check-gpt-pain`, `nf-check-gpt-numb`, `pattern-tss-dd`, `flap-check-duet-wait-for-margins`, `la-check-duet-metallic-taste`, `la-check-duet-slate-blue-skin`, `puva-check-cc-pregnancy`, `puva-check-cc-ciclosporin`, `cryo-check-duet-unclear-pigment`, `mtx-check-cc-daily-error`, `mtx-check-cc-dry-cough`, `bio-check-cc-positive-igra`, `bio-check-cc-occult-hbv`, `jak-check-cc-age-smoking`, `jak-check-cc-vte-history`, `ulcer-check-cc-no-antibiotic`, `debrid-check-cc-dry-heel`, `debrid-check-cc-pathergy`
