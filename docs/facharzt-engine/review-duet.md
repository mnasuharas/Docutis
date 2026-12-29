# Clinician review: Duet dermato-oncology and procedural pack

80 draft questions in `fach/pack-duet.mjs`. Written by an AI system. No physician has reviewed or approved them. Every item keeps `clinician review required`.

All vignettes are fictional. No item refers to a patient image, an existing case record or an image annotation. Dermoscopic structures are stated in the question text.

## How to review

1. Start with priority **high** (44 items): staging, surgery, diagnostic sampling, high-risk SCC, dermoscopic warning signs, drug and procedural safety. Then **medium** (23) and **routine** (13).
2. Compare each item with the linked section. The column "Check" names the point most likely to need correction.
3. Check that the two distractors are wrong for the stated patient and that DE, TR and EN say the same.
4. Record decisions through the project's separate review process. This document records none.

## Evidence limits

- Sources were opened on 2026-12-29. "Abstract only" means that the full article could not be read. Those items rest on the wording of the abstract.
- Long guideline PDFs were read up to the length limit of the reader, as listed below. Page numbers were not reliable in the extracted text, so sections, recommendations and tables are cited instead.
- The AWMF register could not be opened with the available tools. The S2k BCC guideline was read as the DDG copy of the same version. The S2k Merkel cell and S1 DFSP and microscopic surgery guidelines were read as journal abstracts.
- The AWMF register marks the S1 DFSP guideline and the S1 recommendation on local anaesthetic toxicity as expired. No replacement was found in this review.
- The German S3 melanoma guideline (3.3) predates current neoadjuvant and adjuvant options. Items on these use the European guideline (update 2024, valid until the end of 2026). A newer European version may appear soon.
- UICC 9 has applied to cutaneous SCC since January 2026. The staging items name AJCC 8 or the Brigham and Women's system explicitly.
- Statements in an explanation that are general clinical knowledge and not in the cited source are marked in the "Check" column.

## Priority overview

| Focus | Items |
| --- | --- |
| Staging and spread | `mel-check-duet-nodules-along-drainage`, `mel-check-duet-clear-node-ultrasound`, `mel-check-duet-thin-tumour-imaging`, `scc-check-duet-painful-forehead`, `scc-check-duet-firm-neck-node`, `scc-check-duet-small-but-deep`, `scc-check-duet-two-brigham-factors`, `scc-check-duet-no-risk-no-scan`, `bcc-check-duet-diplopia-medial-canthus` |
| Surgical treatment | `mel-check-duet-deep-margin`, `scc-check-duet-low-risk-margin`, `bowen-check-duet-fingertip-recurrence`, `dfsp-check-duet-undermining-growth`, `flap-check-duet-wait-for-margins`, `flap-check-duet-narrow-long-design` |
| Diagnostic biopsy | `mel-check-duet-unpigmented-nail`, `scc-check-duet-size-before-punch`, `lm-check-duet-several-mapped-biopsies`, `lm-check-duet-pagetoid-partial-sample`, `bx-check-duet-deep-tender-nodules`, `bx-check-duet-ulcerated-tumour-site`, `ka-check-duet-whole-architecture` |
| Dermoscopic interpretation, high priority | `acral-check-duet-pigment-on-ridges`, `acral-check-duet-no-ridge-still-suspect`, `nevus-check-duet-three-month-change`, `sk-check-duet-veil-among-cysts`, `blue-check-duet-new-blue-near-scar`, `df-check-duet-shiny-streaks-limits`, `solar-check-duet-grey-around-follicles` |
| Medication and procedural safety | `mel-check-duet-node-first-immunotherapy`, `ak-check-duet-transplant-field`, `scc-check-duet-unresectable-temple`, `scc-check-duet-photosensitising-diuretic`, `bowen-check-duet-licensed-topical`, `dfsp-check-duet-fusion-target`, `ks-check-duet-untreated-hiv`, `ks-check-duet-graft-recipient`, `mcc-check-duet-after-clear-excision`, `mcc-check-duet-distant-spread`, `cryo-check-duet-unclear-pigment`, `cryo-check-duet-cold-precipitation`, `la-check-duet-metallic-taste`, `la-check-duet-slate-blue-skin` |
| Occupational disease (BK 5103) | `uv-check-duet-counting-lesions`, `uv-check-duet-covered-diagnosis` |

## Items

### mel · Cutaneous melanoma

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `mel-check-duet-deep-margin` | tx | Match definitive lateral margin to Breslow thickness | [duet352MelS3](https://hub.leitlinienprogramm-onkologie.de/leitlinie/malignes-melanom/copy_of_diagnostik-und-therapie-in-der-primaerversorgung), [duet352EadoMel2](https://pubmed.ncbi.nlm.nih.gov/39709737/). S3 melanoma 4.3, recommendations 4.8, 4.9 and 4.11, table 14; EADO part 2 abstract (1 to 2 cm) | The S3 background text also mentions 1 to 2 cm for tumours of 1 to 2 mm, so the stem uses 2.6 mm on purpose. Confirm no newer S3 version has replaced 3.3. | high |
| `mel-check-duet-node-first-immunotherapy` | tx | Sequence immunotherapy and surgery in macroscopic resectable stage III disease | [duet352EadoMel2](https://pubmed.ncbi.nlm.nih.gov/39709737/). EADO melanoma part 2, abstract, neoadjuvant therapy | Only the abstract was readable. Check current EMA approval and German reimbursement status of the neoadjuvant regimens. | high |
| `mel-check-duet-unpigmented-nail` | red | Recognise that absent pigment does not lower suspicion in a destructive nail lesion | [duet352Nail](https://dermnetnz.org/topics/melanoma-of-the-nail-unit). DermNet, Melanoma of the nail unit, clinical features and diagnosis | Confirm the wording on biopsy site for a suspected nail unit tumour. | high |
| `mel-check-duet-nodules-along-drainage` | red | Recognise in-transit spread after a limb melanoma | [mel](https://www.cancer.gov/types/skin/hp/melanoma-treatment-pdq). NCI PDQ, AJCC 8 N category (in-transit, satellite and microsatellite metastases) | The source supports the concept through the N category. The bluish, firm morphology in the stem is a fictional description for review. | high |
| `mel-check-duet-scar-like-plaque` | clinical | Link scar-like induration with overlying lentiginous pigment to desmoplastic melanoma | [duet352Desmo](https://dermnetnz.org/topics/desmoplastic-melanoma). DermNet, Desmoplastic melanoma, clinical and histological features; DermNet, Fibroepithelioma of Pinkus for neurofibroma consistency | The stem names the subtype because the task is the discriminating sign. | medium |
| `mel-check-duet-abcd-negative-nodule` | clinical | Weigh growth dynamics above ABCD criteria in nodular lesions | [derm](https://dermnetnz.org/topics/abcdes-of-melanoma). DermNet, ABCDEFG of melanoma, EFG criteria | Related to the existing self-rated item mel-pink (definition of EFG). This item tests weighting against reassuring findings. | medium |
| `mel-check-duet-grey-ovoid-nests` | dd | Separate pigmented BCC from melanoma by dermoscopic pattern | [duet352DermBcc](https://dermnetnz.org/cme/dermoscopy-course/dermoscopy-of-basal-cell-carcinoma), [duet352Terms](https://pmc.ncbi.nlm.nih.gov/articles/PMC5551974/). DermNet dermoscopy course, Basal cell carcinoma; IDS consensus table (leaf-like areas) | Deeply pigmented BCC can overlap with melanoma. Check that the wording keeps this uncertainty. | medium |
| `mel-check-duet-sudden-dark-lagoons` | dd | Recognise a vascular mimic by lacunes and state when histology is still needed | [duet352DermOther](https://dermnetnz.org/cme/dermoscopy-course/dermoscopy-of-other-non-melanocytic-lesions). DermNet dermoscopy course, Other non-melanocytic lesions, haemangioma | The source describes red-blue lacunes and red-bluish-black homogeneous areas. The link to thrombosis after trauma is a clinical interpretation to confirm. | medium |
| `mel-check-duet-specific-structure` | derm | Distinguish specific from sensitive dermoscopic features | [skin](https://pubmed.ncbi.nlm.nih.gov/34347005/). JAMA Dermatology 2021 meta-analysis, abstract, results | The analysis excluded facial, acral, nail and chronically sun-damaged skin. The stem therefore places the lesion on the back. | medium |
| `mel-check-duet-peppering-white-zone` | derm | Interpret regression structures as an indication for histology | [skin](https://pubmed.ncbi.nlm.nih.gov/34347005/). JAMA Dermatology 2021 meta-analysis, abstract (peppering, scar-like areas) | That regression complicates thickness assessment is general pathology knowledge not stated in the cited abstract. Confirm or shorten. | medium |
| `mel-check-duet-clear-node-ultrasound` | dx | Apply the thickness threshold for sentinel node biopsy | [duet352MelS3](https://hub.leitlinienprogramm-onkologie.de/leitlinie/malignes-melanom/copy_of_diagnostik-und-therapie-in-der-primaerversorgung), [duet352EadoMel2](https://pubmed.ncbi.nlm.nih.gov/39709737/). S3 melanoma 4.7, recommendations 4.36 and 4.37; EADO part 2 abstract | The S3 text uses 0.75 to 1 mm and EADO 0.8 mm for thinner tumours with risk factors. The stem avoids this range. | high |
| `mel-check-duet-thin-tumour-imaging` | dx | Match staging imaging to thin asymptomatic melanoma | [duet352EadoMel1](https://pubmed.ncbi.nlm.nih.gov/39700658/), [mel](https://www.cancer.gov/types/skin/hp/melanoma-treatment-pdq). EADO melanoma part 1, abstract; NCI PDQ, AJCC 8 T1a definition | German S3 3.3 and EADO 2024 differ on imaging in stage IIB. The explanation follows EADO. | high |

### ak · Actinic keratosis and field cancerisation

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `ak-check-duet-thick-scale-before-light` | tx | Prepare hyperkeratotic lesions before field-directed photodynamic therapy | [duet352EadoAk](https://www.guidelines.edf.one/files/guideline-26.pdf). EADO/EDF actinic keratosis guideline, sections 5.4.5 and 5.4.7 | Confirm local PDT protocol and that curettage precedes the photosensitiser. | medium |
| `ak-check-duet-transplant-field` | tx | Choose field therapy in an organ transplant recipient | [duet352EadoAk](https://www.guidelines.edf.one/files/guideline-26.pdf). EADO/EDF actinic keratosis guideline, section 5.4.6 and box 16 | Conventional red-light PDT and diclofenac 3% carry the same grade and are therefore not listed as options. Check product information for scalp area limits. | high |
| `ak-check-duet-uvb-suppressor` | path | Relate UVB damage to tumour suppressor disruption in keratinocytes | [duet352EadoAk](https://www.guidelines.edf.one/files/guideline-26.pdf), [duet352EadoScc1](https://www.guidelines.edf.one/files/guideline-part-i-epidemiology-diagnostics-and-prevention.pdf). EADO/EDF actinic keratosis guideline, section 2.3; EADO cSCC 2026 part 1, section 3.3 | No specific concern beyond terminology. | routine |
| `ak-check-duet-new-lesions-beside-treated` | path | Explain recurrence in the neighbourhood by field cancerisation | [duet352EadoAk](https://www.guidelines.edf.one/files/guideline-26.pdf). EADO/EDF actinic keratosis guideline, sections 2.1 and 2.2 | Neighbouring the self-rated item ak-field, which asks for the treatment rationale. This item asks for the mechanism. | routine |
| `ak-check-duet-indurated-ear-lesion` | clinical | Identify clinical change that indicates possible invasion | [duet352EadoAk](https://www.guidelines.edf.one/files/guideline-26.pdf). EADO/EDF actinic keratosis guideline, sections 3.1 and 4.1, box 4 | No specific concern beyond terminology. | medium |
| `ak-check-duet-blurred-lip-border` | clinical | Recognise the lip counterpart of actinic keratosis | [duet352SccS3Dx](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/diagnostik), [duet352Cheil](https://dermnetnz.org/topics/actinic-cheilitis). S3 AK and cSCC 4.2 (cheilitis actinica); DermNet, Actinic cheilitis | The description of contact cheilitis in the explanation is general clinical knowledge and not taken from the cited sources. | medium |
| `ak-check-duet-moderate-thickness` | class | Apply the clinical Olsen grading | [duet352EadoAk](https://www.guidelines.edf.one/files/guideline-26.pdf). EADO/EDF actinic keratosis guideline, section 3.1 | The German S3 guideline considers the Olsen classification dispensable in routine care. Decide whether this item has enough value. | routine |
| `ak-check-duet-spiky-downgrowth` | class | Distinguish basal growth patterns in actinic keratosis | [duet352EadoAk](https://www.guidelines.edf.one/files/guideline-26.pdf), [duet352SccS3Dx](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/diagnostik). EADO/EDF actinic keratosis guideline, section 4.1; S3 AK and cSCC 4.1 | PRO I is already covered by ak-check-barrier (histo). Confirm that PRO III adds value. | routine |
| `ak-check-duet-red-face-white-follicles` | derm | Name the facial pattern of non-pigmented actinic keratosis | [duet352EadoAk](https://www.guidelines.edf.one/files/guideline-26.pdf), [duet352DermScc](https://dermnetnz.org/cme/dermoscopy-course/dermoscopy-of-squamous-cell-carcinoma). EADO/EDF actinic keratosis guideline, section 3.2, box 2; DermNet dermoscopy course, Squamous cell carcinoma | No specific concern beyond terminology. | routine |
| `ak-check-duet-coiled-vessels-circles` | derm | Recognise dermoscopic change suggesting invasion | [duet352EadoAk](https://www.guidelines.edf.one/files/guideline-26.pdf), [duet352EadoScc1](https://www.guidelines.edf.one/files/guideline-part-i-epidemiology-diagnostics-and-prevention.pdf). EADO/EDF actinic keratosis guideline, section 3.2 and box 4; EADO cSCC 2026 part 1, section 4.2 | Vessel terms differ between sources (coiled, glomerular). Confirm German and Turkish terms. | medium |

### scc · Cutaneous squamous cell carcinoma

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `scc-check-duet-low-risk-margin` | tx | Match excision margin to low-risk cSCC | [duet352EadoScc2](https://guidelines.edf.one//uploads/attachments/cmqj4w2ot3eweqtjre6t416l8-stratigos-dessinioti-ejc-cscc-2026-part2.pdf), [duet352SccS3Tx](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/therapie-des-pek). EADO cSCC 2026 part 2, section 2.1; S3 AK and cSCC chapter 8, background to recommendation 8.2 | Boxed recommendation 2 of the EADO text was not readable, so the figure comes from the running text of section 2.1. | high |
| `scc-check-duet-unresectable-temple` | tx | Select first-line systemic therapy in advanced cSCC | [duet352EadoScc2](https://guidelines.edf.one//uploads/attachments/cmqj4w2ot3eweqtjre6t416l8-stratigos-dessinioti-ejc-cscc-2026-part2.pdf). EADO cSCC 2026 part 2, section 5 | Check current product information before use, including transplant recipients, who are not covered by the stem. | high |
| `scc-check-duet-painful-forehead` | red | Recognise pain as a possible sign of perineural invasion | [duet352EadoScc1](https://www.guidelines.edf.one/files/guideline-part-i-epidemiology-diagnostics-and-prevention.pdf). EADO cSCC 2026 part 1, sections 4.1 and 7 | Related to the self-rated item scc-report (pathology reporting). This item tests the clinical sign. | high |
| `scc-check-duet-firm-neck-node` | red | Act on a palpable regional node in cSCC | [duet352EadoScc1](https://www.guidelines.edf.one/files/guideline-part-i-epidemiology-diagnostics-and-prevention.pdf), [duet352SccS3Dx](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/diagnostik). EADO cSCC 2026 part 1, section 7; S3 AK and cSCC, recommendation 4.21 | Fine-needle cytology is first choice in EADO, ultrasound-guided core biopsy an alternative. The key covers both. | high |
| `scc-check-duet-small-but-deep` | stage | Apply deep invasion as an upstaging criterion | [duet352EadoScc1](https://www.guidelines.edf.one/files/guideline-part-i-epidemiology-diagnostics-and-prevention.pdf), [duet352SccS3Dx](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/diagnostik). EADO cSCC 2026 part 1, section 8, table 5 with footnotes; S3 AK and cSCC 4.4, tables 9 and 10 | UICC 9 has applied since January 2026 and changes the perineural T3 criterion and the lip. The stem therefore names AJCC 8 and excludes nerve involvement. | high |
| `scc-check-duet-two-brigham-factors` | stage | Count risk factors in the Brigham and Women’s system | [duet352EadoScc1](https://www.guidelines.edf.one/files/guideline-part-i-epidemiology-diagnostics-and-prevention.pdf). EADO cSCC 2026 part 1, section 8, table 7 | BWH is not the German standard staging system. The stem names it explicitly to avoid mixing with AJCC or UICC. | medium |
| `scc-check-duet-photosensitising-diuretic` | path | Link a photosensitising antihypertensive to cSCC risk | [duet352Hct](https://akdae.de/Arzneimittelsicherheit/RHB/Archiv/2018/20181017.pdf). Rote-Hand-Brief hydrochlorothiazide, 17 October 2018 | The mechanism is described as possible, not proven. The letter does not address metoprolol or candesartan; they serve as comparators without a comparable warning in this source. | high |
| `scc-check-duet-blistering-genodermatosis` | path | Explain cSCC risk without dominant UV exposure | [duet352EadoScc1](https://www.guidelines.edf.one/files/guideline-part-i-epidemiology-diagnostics-and-prevention.pdf). EADO cSCC 2026 part 1, sections 3.1 and 3.2 | The source lists chronic blistering, scarring and inflammation as implicated factors. Confirm the emphasis given to them here. | medium |
| `scc-check-duet-size-before-punch` | dx | Document clinical diameter before sampling | [duet352EadoScc1](https://www.guidelines.edf.one/files/guideline-part-i-epidemiology-diagnostics-and-prevention.pdf), [duet352SccS3Dx](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/diagnostik). EADO cSCC 2026 part 1, sections 4.1 and 4.3; S3 AK and cSCC, recommendation 4.15 | The German text asks for the maximum diameter without mentioning the erythema rim. | medium |
| `scc-check-duet-no-risk-no-scan` | dx | Limit staging work-up in low-risk cSCC | [duet352EadoScc1](https://www.guidelines.edf.one/files/guideline-part-i-epidemiology-diagnostics-and-prevention.pdf), [duet352SccS3Dx](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/diagnostik). EADO cSCC 2026 part 1, section 7 and figure 4; S3 AK and cSCC, recommendations 4.20 to 4.24 and 8.4 | Many German centres perform node ultrasound more widely. Confirm that the key stays defensible. | high |

### bcc · Basal cell carcinoma

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `bcc-check-duet-teenager-jaw-cysts` | red | Recognise a syndromic presentation of BCC | [duet352BccS2k](https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/032-021l_S2k_Basalzellkarzinom-der-Haut_2024-07_klein.pdf). S2k BCC 032-021 (2024-07), chapters 2 and 3.3.5 | Confirm local referral pathway for human genetics and that radiotherapy is avoided. | high |
| `bcc-check-duet-diplopia-medial-canthus` | red | Recognise orbital invasion and choose imaging | [duet352BccS2k](https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/032-021l_S2k_Basalzellkarzinom-der-Haut_2024-07_klein.pdf). S2k BCC 032-021 (2024-07), chapter 3.3, orbital involvement; chapter 3.2.3 for OCT depth | Double vision and motility disturbance are clinical signs added to the vignette. Confirm with ophthalmology. | high |
| `bcc-check-duet-steroid-resistant-plaque` | clinical | Separate superficial BCC from eczema clinically | [duet352BccS2k](https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/032-021l_S2k_Basalzellkarzinom-der-Haut_2024-07_klein.pdf). S2k BCC 032-021 (2024-07), chapters 1 and 3 | Existing self-rated item bcc-flat covers the possibility of superficial BCC. This item tests the discriminating history. | medium |
| `bcc-check-duet-lumbosacral-pink-dome` | clinical | Recognise a rare BCC variant by site and shape | [duet352Pinkus](https://dermnetnz.org/topics/fibroepithelioma-pinkus). DermNet, Fibroepithelioma of Pinkus; S2k BCC 032-021, chapter 1 for the other variants | Low clinical frequency. Decide whether the item belongs in the core pool. | routine |
| `bcc-check-duet-yellow-lobules-crown` | dd | Separate sebaceous hyperplasia from nodular BCC | [duet352DermOther](https://dermnetnz.org/cme/dermoscopy-course/dermoscopy-of-other-non-melanocytic-lesions), [duet352Vessels](https://pubmed.ncbi.nlm.nih.gov/22463770/). DermNet dermoscopy course, Other non-melanocytic lesions; Martín 2012, abstract (crown vessels) | The 2012 review was read as an abstract only. | medium |
| `bcc-check-duet-clustered-coiled-vessels` | dd | Separate Bowen disease from superficial BCC by vessels | [duet352DermScc](https://dermnetnz.org/cme/dermoscopy-course/dermoscopy-of-squamous-cell-carcinoma), [duet352DermBcc](https://dermnetnz.org/cme/dermoscopy-course/dermoscopy-of-basal-cell-carcinoma). DermNet dermoscopy course, Squamous cell carcinoma and Basal cell carcinoma | Dermoscopy supports but does not replace biopsy. Consider adding this if the wording seems too certain. | medium |
| `bcc-check-duet-large-trunk-tumour` | class | Apply site-specific size thresholds | [duet352BccS2k](https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/032-021l_S2k_Basalzellkarzinom-der-Haut_2024-07_klein.pdf). S2k BCC 032-021 (2024-07), chapter 5, table 2 | Self-rated items bcc-nose and bcc-size name the factors. This item applies the threshold. | high |
| `bcc-check-duet-many-small-nests` | class | Identify a high-risk histological subtype | [duet352BccS2k](https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/032-021l_S2k_Basalzellkarzinom-der-Haut_2024-07_klein.pdf), [duet352BccPath](https://dermnetnz.org/topics/basal-cell-carcinoma-pathology). S2k BCC 032-021 (2024-07), chapter 5, table 2; DermNet, Basal cell carcinoma pathology | The extracted table layout was ambiguous for this row. DermNet independently supports micronodular as a poorer-prognosis subtype. Confirm in the original table. | high |
| `bcc-check-duet-cleft-and-mucin` | histo | Separate BCC from trichoepithelioma in H&E sections | [duet352BccPath](https://dermnetnz.org/topics/basal-cell-carcinoma-pathology), [duet352Tricho](https://dermnetnz.org/topics/trichoepithelioma-pathology). DermNet, Basal cell carcinoma pathology; DermNet, Trichoepithelioma pathology | Confirm with dermatopathology. | medium |
| `bcc-check-duet-epithelial-marker-pair` | histo | Use Ber-EP4 and EMA to separate BCC from SCC | [duet352BerEp4](https://pubmed.ncbi.nlm.nih.gov/10971697/), [duet352BccPath](https://dermnetnz.org/topics/basal-cell-carcinoma-pathology). Beer 2000, Histopathology, abstract; DermNet, Basal cell carcinoma pathology | Study of 75 tumours. Confirm against current laboratory practice. | medium |

### acral · Acral melanoma

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `acral-check-duet-pigment-on-ridges` | derm | Separate ridge from furrow pigmentation on volar skin | [duet352Acral](https://pmc.ncbi.nlm.nih.gov/articles/PMC9397077/), [duet352Braaff](https://pubmed.ncbi.nlm.nih.gov/26211689/). Dermatopathology 2022 review of acral neoplasms, dermoscopy sections; BRAAFF 2015, abstract; DermNet dermoscopy course for haemorrhage | No specific concern beyond terminology. | high |
| `acral-check-duet-no-ridge-still-suspect` | derm | Avoid false reassurance when the ridge pattern is missing | [duet352Braaff](https://pubmed.ncbi.nlm.nih.gov/26211689/). BRAAFF 2015, British Journal of Dermatology, abstract | Read as an abstract only. | high |

### bowen · Bowen disease

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `bowen-check-duet-licensed-topical` | tx | Choose topical therapy by licence and recommendation strength | [duet352SccS3Bowen](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/test). S3 AK and cSCC chapter 7, recommendations 7.1, 7.5 and 7.6 | Verify current product information and area limits. | high |
| `bowen-check-duet-fingertip-recurrence` | tx | Select margin-controlled surgery at a special site | [duet352SccS3Bowen](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/test). S3 AK and cSCC chapter 7, section 7.4, background text | The statement comes from background text, not from a numbered recommendation. | high |

### nevus · Melanocytic naevi

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `nevus-check-duet-polygonal-globules` | derm | Name the globular pattern of dermal naevi | [duet352Terms](https://pmc.ncbi.nlm.nih.gov/articles/PMC5551974/). IDS third consensus conference 2016, table of terms | No specific concern beyond terminology. | routine |
| `nevus-check-duet-three-month-change` | derm | Act on short-term change during digital monitoring | [duet352MelS3](https://hub.leitlinienprogramm-onkologie.de/leitlinie/malignes-melanom/copy_of_diagnostik-und-therapie-in-der-primaerversorgung). S3 melanoma 4.2, statement 4.4 and background (1.5 to 4.5 months) | The guideline reports low risk for small size increases below 5%. The stem describes a marked asymmetrical change. | high |

### lm · Lentigo maligna

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `lm-check-duet-several-mapped-biopsies` | dx | Plan partial biopsies in large facial lesions | [duet352Lm](https://pmc.ncbi.nlm.nih.gov/articles/PMC13613359/). IDS lentigo maligna recommendations 2026, section on biopsy techniques | Check against the S3 preference for primary excision where feasible. | high |
| `lm-check-duet-pagetoid-partial-sample` | dx | Recognise sampling features that suggest missed invasion | [duet352Lm](https://pmc.ncbi.nlm.nih.gov/articles/PMC13613359/). IDS lentigo maligna recommendations 2026, histopathology section | Confirm with dermatopathology how strongly these features should prompt repeat sampling. | high |

### sk · Seborrhoeic keratosis

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `sk-check-duet-fissures-and-openings` | derm | Recognise the constellation supporting seborrhoeic keratosis | [duet352Sk](https://pmc.ncbi.nlm.nih.gov/articles/PMC6719672/), [duet352Terms](https://pmc.ncbi.nlm.nih.gov/articles/PMC5551974/). F1000Research 2019 review, dermoscopy section; IDS consensus table | No specific concern beyond terminology. | routine |
| `sk-check-duet-veil-among-cysts` | derm | Avoid mistaking a verrucous melanoma for a benign lesion | [duet352SkDd](https://pmc.ncbi.nlm.nih.gov/articles/PMC8088980/). CCID 2021 review of seborrhoeic keratosis, section on melanoma mimics | The statement that destructive methods obscure tumour thickness is general clinical reasoning, not taken from the source. | high |

### bx · Skin biopsy and excision

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `bx-check-duet-deep-tender-nodules` | dx | Choose biopsy depth by the suspected level of disease | [duet352Biopsy](https://dermnetnz.org/topics/skin-biopsy). DermNet, Skin biopsy, incisional biopsy | The source mentions deeper tissue such as subcutaneous fat, without naming panniculitis. | medium |
| `bx-check-duet-ulcerated-tumour-site` | dx | Select a representative biopsy site | [duet352Biopsy](https://dermnetnz.org/topics/skin-biopsy). DermNet, Skin biopsy, choice of site | The source advises against the centre of an ulcerated lesion. The viable edge is the practical consequence to confirm. | medium |

### blue · Blue naevus

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `blue-check-duet-why-blue` | derm | Correlate blue colour with depth of melanin | [duet352Blue](https://pmc.ncbi.nlm.nih.gov/articles/PMC5726670/). An Bras Dermatol 2017, discussion of the Tyndall effect | The colour of melanin in the horny layer is standard dermoscopy teaching and not stated in the cited article. | routine |
| `blue-check-duet-new-blue-near-scar` | derm | Integrate history into a homogeneous blue pattern | [duet352BlueDd](https://pmc.ncbi.nlm.nih.gov/articles/PMC4132002/). Dermatol Pract Concept 2014, abstract and discussion | Evidence is a case report with literature discussion. | high |

### df · Dermatofibroma

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `df-check-duet-white-centre-fine-net` | derm | Combine the dimple sign with the typical dermoscopic pattern | [duet352Df](https://pmc.ncbi.nlm.nih.gov/articles/PMC12333637/), [duet352Terms](https://pmc.ncbi.nlm.nih.gov/articles/PMC5551974/). CCID 2025 review of dermatofibroma, dermoscopy section; IDS consensus table (central white patch) | No specific concern beyond terminology. | routine |
| `df-check-duet-shiny-streaks-limits` | derm | Avoid over-reading a single polarised structure | [duet352Terms](https://pmc.ncbi.nlm.nih.gov/articles/PMC5551974/). IDS third consensus conference 2016, table of terms (shiny white streaks) | No specific concern beyond terminology. | high |

### dfsp · Dermatofibrosarcoma protuberans

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `dfsp-check-duet-undermining-growth` | tx | Plan primary surgery for DFSP | [duet352Dfsp](https://pubmed.ncbi.nlm.nih.gov/31115967/), [duet352Mcs](https://pubmed.ncbi.nlm.nih.gov/36448272/). S1 DFSP update 2018, abstract; S1 microscopically controlled surgery 2022, abstract | The AWMF version of the S1 DFSP guideline is marked as expired. Only the abstract was read. | high |
| `dfsp-check-duet-fusion-target` | tx | Link the fusion gene to targeted therapy | [duet352Dfsp](https://pubmed.ncbi.nlm.nih.gov/31115967/), [duet352DfspRev](https://pmc.ncbi.nlm.nih.gov/articles/PMC11430793/). S1 DFSP update 2018, abstract; Cancers 2024 review of DFSP | Check current product information. Tumours without the fusion may respond differently. | high |

### flap · Local flaps

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `flap-check-duet-wait-for-margins` | tx | Time flap reconstruction after tumour excision | [duet352SccS3Tx](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/therapie-des-pek), [duet352EadoScc2](https://guidelines.edf.one//uploads/attachments/cmqj4w2ot3eweqtjre6t416l8-stratigos-dessinioti-ejc-cscc-2026-part2.pdf). S3 AK and cSCC chapter 8, recommendation 8.3; EADO cSCC 2026 part 2, recommendation 3 | No specific concern beyond terminology. | high |
| `flap-check-duet-narrow-long-design` | tx | Apply the length-to-width principle to a random-pattern flap | [duet352Flap](https://www.ncbi.nlm.nih.gov/books/NBK563252/). StatPearls, Basic Flap Design (updated 20 March 2024) | Ratios vary by site, with more latitude on the face. The stem uses the back on purpose. Single secondary source. | medium |

### ka · Keratoacanthoma

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `ka-check-duet-whole-architecture` | dx | Obtain a sample that shows complete architecture | [duet352Ka](https://pmc.ncbi.nlm.nih.gov/articles/PMC12562887/), [duet352KaScc](https://pmc.ncbi.nlm.nih.gov/articles/PMC11503433/). IJMS 2025 review of keratoacanthoma, diagnosis section; Dermatopathology 2024, histopathology section | WHO 5th edition no longer classifies keratoacanthoma as cSCC. Confirm how German centres report it. | high |
| `ka-check-duet-sebaceous-companion` | dx | Recognise a syndromic setting of keratoacanthoma | [duet352Ka](https://pmc.ncbi.nlm.nih.gov/articles/PMC12562887/), [duet352MuirTorre](https://pmc.ncbi.nlm.nih.gov/articles/PMC9941027/). Cureus 2023 case series on Muir-Torre syndrome, abstract and discussion; IJMS 2025 review, syndromes | German genetic testing requires counselling under the Gendiagnostikgesetz. Confirm the local pathway. | high |

### ks · Kaposi sarcoma

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `ks-check-duet-untreated-hiv` | tx | Prioritise antiretroviral therapy in limited epidemic Kaposi sarcoma | [duet352Ks](https://pubmed.ncbi.nlm.nih.gov/31096150/), [duet352KsOnko](https://www.onkopedia.com/en/onkopedia/guidelines/kaposis-sarcoma). EDF/EADO/EORTC guideline 2019, abstract; Onkopedia, Kaposi sarcoma (April 2025), first-line therapy | Antiretroviral therapy can trigger immune reconstitution syndrome. Confirm that limited skin disease without organ involvement is stated clearly enough. | high |
| `ks-check-duet-graft-recipient` | tx | Adjust immunosuppression in post-transplant Kaposi sarcoma | [duet352Ks](https://pubmed.ncbi.nlm.nih.gov/31096150/). EDF/EADO/EORTC guideline 2019, abstract, post-transplant section | Transplant safety statement is general clinical knowledge. Review with a transplant physician. | high |

### mcc · Merkel cell carcinoma

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `mcc-check-duet-after-clear-excision` | tx | Plan adjuvant treatment in localised Merkel cell carcinoma | [duet352Mcc](https://pubmed.ncbi.nlm.nih.gov/35732101/). EADO Merkel cell carcinoma 2022, abstract, localised disease | Omission is discussed for small low-risk tumours. Review against the S2k guideline, whose full text could not be opened, and against newer adjuvant immunotherapy trials. | high |
| `mcc-check-duet-distant-spread` | tx | Select first-line therapy in metastatic Merkel cell carcinoma | [duet352Mcc](https://pubmed.ncbi.nlm.nih.gov/35732101/), [duet352MccS2k](https://pubmed.ncbi.nlm.nih.gov/36929552/). EADO Merkel cell carcinoma 2022, abstract; S2k 032-023 update 2022, abstract | Check which antibody is currently licensed in Germany. | high |

### solar · Solar lentigo

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `solar-check-duet-scalloped-edge` | derm | Recognise the moth-eaten border | [duet352Terms](https://pmc.ncbi.nlm.nih.gov/articles/PMC5551974/). IDS third consensus conference 2016, table of terms | No specific concern beyond terminology. | routine |
| `solar-check-duet-grey-around-follicles` | derm | Detect early signs that argue against a benign facial lentigo | [duet352Lm](https://pmc.ncbi.nlm.nih.gov/articles/PMC13613359/). IDS lentigo maligna recommendations 2026, dermoscopy section | Overlap with pigmented actinic keratosis and lichenoid keratosis is considerable. The key asks for doubt, not for a diagnosis. | high |

### paget · Extramammary Paget disease

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `paget-check-duet-perianal-second-tumour` | dx | Tailor the search for associated carcinoma to the site | [duet352Sweat](https://pmc.ncbi.nlm.nih.gov/articles/PMC13551228/). S1 sweat gland carcinoma 2026, extramammary Paget section, screening algorithm | The algorithm is a proposal cited in the guideline, not a graded recommendation. | high |
| `paget-check-duet-bright-cells-panel` | dx | Interpret immunohistochemistry of pagetoid cells | [duet352Sweat](https://pmc.ncbi.nlm.nih.gov/articles/PMC13551228/). S1 sweat gland carcinoma 2026, extramammary Paget section, immunohistochemistry | CK7 is not absolutely specific. The guideline says distinction is possible in most cases. | medium |

### xp · Xeroderma pigmentosum

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `xp-check-duet-excision-repair` | path | Identify the defective repair pathway in classic XP | [duet352Xp](https://pmc.ncbi.nlm.nih.gov/articles/PMC8624855/), [duet352XpRev](https://pmc.ncbi.nlm.nih.gov/articles/PMC9045481/). Drugs in Context 2022 review, aetiology; J Pers Med 2021 review; Cureus 2023 for mismatch repair | No specific concern beyond terminology. | routine |
| `xp-check-duet-variant-polymerase` | path | Separate the XP variant from repair-deficient groups | [duet352Xp](https://pmc.ncbi.nlm.nih.gov/articles/PMC8624855/). J Pers Med 2021 review, classification of complementation groups | Statements on collagen VII are textbook knowledge outside the cited source. | routine |

### uv · Occupational skin cancer in Germany

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `uv-check-duet-counting-lesions` | class | Apply the numerical criterion of BK 5103 | [duet352Bk](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/berufsbedingte-erkrankung-an-pek-oder-und-ak), [duet352Dguv](https://dguv.de/bk-info/icd-10-kapitel/kapitel_12/bk5103/index.jsp). S3 AK and cSCC chapter 10; DGUV information page on BK 5103 | Existing item ak-work asks which exposure to document. This item tests the count. | high |
| `uv-check-duet-covered-diagnosis` | class | Know which tumours BK 5103 covers | [duet352Bk](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/berufsbedingte-erkrankung-an-pek-oder-und-ak), [duet352Dguv](https://dguv.de/bk-info/icd-10-kapitel/kapitel_12/bk5103/index.jsp). S3 AK and cSCC chapter 10, table 37; DGUV information page on BK 5103 | Regulations can change. Verify the current occupational disease list before release. | high |

### cryo · Cryotherapy

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `cryo-check-duet-unclear-pigment` | contra | Avoid destructive treatment of an undiagnosed pigmented lesion | [duet352Cryo](https://www.aafp.org/pubs/afp/issues/2020/0401/p399.html), [duet352Lm](https://pmc.ncbi.nlm.nih.gov/articles/PMC13613359/). AFP 2020, Cutaneous Cryosurgery, contraindications; IDS lentigo maligna recommendations 2026, cryotherapy | No specific concern beyond terminology. | high |
| `cryo-check-duet-cold-precipitation` | contra | Screen for cold-related disorders before cryotherapy | [duet352Cryo](https://www.aafp.org/pubs/afp/issues/2020/0401/p399.html). AFP 2020, Cutaneous Cryosurgery, relative contraindications | The mechanism is general knowledge not detailed in the source. Single source. | medium |

### la · Local anaesthesia

| ID | Skill | Learning objective | Reference and section | Check | Priority |
| --- | --- | --- | --- | --- | --- |
| `la-check-duet-metallic-taste` | comp | Recognise early local anaesthetic systemic toxicity and act | [duet352Last](https://www.ak-regionalanaesthesie.dgai.de/images/fbfiles/files/stellungnahmen/AI_06-2020_S1_Lokalansthetikaintoxikation.pdf), [duet352LastRev](https://pmc.ncbi.nlm.nih.gov/articles/PMC6087022/). DGAI S1 recommendation on local anaesthetic toxicity 2020; Local Reg Anesth 2018 review | The AWMF entry of the S1 guideline is marked as expired in January 2025. Check for a successor. | high |
| `la-check-duet-slate-blue-skin` | comp | Recognise prilocaine-induced methaemoglobinaemia | [duet352Prilo](https://fachinfo.de/pdf/004928). German product information for prilocaine 0.5% (July 2022), overdose and adverse effect sections | The time course in the stem is a fictional detail to confirm. The product information names toluidine blue as antidote. | high |

## Sources

Access date for all entries: 2026-12-29.

| Key | Title and URL | Version | Read as |
| --- | --- | --- | --- |
| `duet352MelS3` | [GGPO · S3 Melanom, Version 3.3, Kapitel 4](https://hub.leitlinienprogramm-onkologie.de/leitlinie/malignes-melanom/copy_of_diagnostik-und-therapie-in-der-primaerversorgung) | Version 3.3 (AWMF 032-024OL, 2020-08); online chapters still list the changes made for 3.2 | online chapter 4 |
| `duet352EadoMel1` | [EADO/EDF/EORTC · Melanoma guideline, Part 1: Diagnostics (update 2024)](https://pubmed.ncbi.nlm.nih.gov/39700658/) | Update 2024, Eur J Cancer 2025, valid until end of 2026 | abstract only |
| `duet352EadoMel2` | [EADO/EDF/EORTC · Melanoma guideline, Part 2: Treatment (update 2024)](https://pubmed.ncbi.nlm.nih.gov/39709737/) | Update 2024, Eur J Cancer 2025, valid until end of 2026 | abstract only |
| `duet352EadoAk` | [EADO/EDF/EADV/UEMS · Actinic keratoses and field cancerization guideline](https://www.guidelines.edf.one/files/guideline-26.pdf) | J Eur Acad Dermatol Venereol 2024 | full text, first 100,000 characters |
| `duet352EadoScc1` | [EADO/EDF · Invasive cutaneous SCC, Part 1: Diagnostics and prevention (update 2026)](https://www.guidelines.edf.one/files/guideline-part-i-epidemiology-diagnostics-and-prevention.pdf) | Update 2026, Eur J Cancer 2026 | full text, first 100,000 characters; some boxes not extractable |
| `duet352EadoScc2` | [EADO/EDF · Invasive cutaneous SCC, Part 2: Treatment (update 2026)](https://guidelines.edf.one//uploads/attachments/cmqj4w2ot3eweqtjre6t416l8-stratigos-dessinioti-ejc-cscc-2026-part2.pdf) | Update 2026, Eur J Cancer 2026 | full text, first 100,000 characters; several recommendation boxes not extractable |
| `duet352SccS3Dx` | [GGPO · S3 Actinic keratosis and SCC, chapter 4: Diagnostics](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/diagnostik) | Version 2.0, December 2022 (AWMF 032-022OL) | online chapter |
| `duet352SccS3Bowen` | [GGPO · S3 Actinic keratosis and SCC, chapter 7: Bowen’s disease](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/test) | Version 2.0, December 2022 (AWMF 032-022OL) | online chapter, first 100,000 characters |
| `duet352SccS3Tx` | [GGPO · S3 Actinic keratosis and SCC, chapter 8: Invasive SCC](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/therapie-des-pek) | Version 2.0, December 2022 (AWMF 032-022OL) | online chapter up to recommendation 8.4 |
| `duet352Bk` | [GGPO · S3 Actinic keratosis and SCC, chapter 10: Occupational disease](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/berufsbedingte-erkrankung-an-pek-oder-und-ak) | Version 2.0, December 2022 (AWMF 032-022OL) | online chapter |
| `duet352Dguv` | [DGUV · BK-Info, BK 5103](https://dguv.de/bk-info/icd-10-kapitel/kapitel_12/bk5103/index.jsp) | Undated web page | full page |
| `duet352BccS2k` | [DDG · S2k Basalzellkarzinom der Haut, AWMF 032-021](https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/032-021l_S2k_Basalzellkarzinom-der-Haut_2024-07_klein.pdf) | Long version, July 2024, same guideline as the existing source key bcc | full text, first 100,000 characters (up to chapter 9.3) |
| `duet352Terms` | [J Am Acad Dermatol · Dermoscopy terminology, third IDS consensus conference](https://pmc.ncbi.nlm.nih.gov/articles/PMC5551974/) | J Am Acad Dermatol 2016 | full text |
| `duet352Acral` | [Dermatopathology · Acral nevus and acral melanoma, comprehensive review](https://pmc.ncbi.nlm.nih.gov/articles/PMC9397077/) | Dermatopathology 2022 | full text, searched passages |
| `duet352Braaff` | [Br J Dermatol · BRAAFF checklist for acral melanoma](https://pubmed.ncbi.nlm.nih.gov/26211689/) | Br J Dermatol 2015 | abstract only |
| `duet352Lm` | [IDS · Consensus recommendations for the management of lentigo maligna](https://pmc.ncbi.nlm.nih.gov/articles/PMC13613359/) | J Eur Acad Dermatol Venereol 2026 | full text, diagnostic and surgical sections; tables are images |
| `duet352DermOther` | [DermNet · Dermoscopy of other non-melanocytic lesions](https://dermnetnz.org/cme/dermoscopy-course/dermoscopy-of-other-non-melanocytic-lesions) | Undated course page | full page |
| `duet352DermScc` | [DermNet · Dermoscopy of squamous cell carcinoma](https://dermnetnz.org/cme/dermoscopy-course/dermoscopy-of-squamous-cell-carcinoma) | Undated course page | full page |
| `duet352DermBcc` | [DermNet · Dermoscopy of basal cell carcinoma](https://dermnetnz.org/cme/dermoscopy-course/dermoscopy-of-basal-cell-carcinoma) | Undated course page | full page |
| `duet352Nail` | [DermNet · Melanoma of the nail unit](https://dermnetnz.org/topics/melanoma-of-the-nail-unit) | Undated topic page | full page |
| `duet352Desmo` | [DermNet · Desmoplastic melanoma](https://dermnetnz.org/topics/desmoplastic-melanoma) | Undated topic page | full page |
| `duet352Cheil` | [DermNet · Actinic cheilitis](https://dermnetnz.org/topics/actinic-cheilitis) | Undated topic page | full page |
| `duet352Pinkus` | [DermNet · Fibroepithelioma of Pinkus](https://dermnetnz.org/topics/fibroepithelioma-pinkus) | Undated topic page | full page |
| `duet352BccPath` | [DermNet · Basal cell carcinoma pathology](https://dermnetnz.org/topics/basal-cell-carcinoma-pathology) | Undated topic page | full page |
| `duet352Tricho` | [DermNet · Trichoepithelioma pathology](https://dermnetnz.org/topics/trichoepithelioma-pathology) | Undated topic page | full page |
| `duet352Biopsy` | [DermNet · Skin biopsy](https://dermnetnz.org/topics/skin-biopsy) | Undated topic page | full page |
| `duet352Vessels` | [Actas Dermosifiliogr · Vascular patterns in dermoscopy](https://pubmed.ncbi.nlm.nih.gov/22463770/) | Actas Dermosifiliogr 2012 | abstract only |
| `duet352BerEp4` | [Histopathology · Ber EP4 and EMA in basal cell, squamous cell and basosquamous carcinoma](https://pubmed.ncbi.nlm.nih.gov/10971697/) | Histopathology 2000 | abstract only |
| `duet352Hct` | [Rote-Hand-Brief · Hydrochlorothiazid und nichtmelanozytärer Hautkrebs](https://akdae.de/Arzneimittelsicherheit/RHB/Archiv/2018/20181017.pdf) | 17 October 2018 | full text |
| `duet352Sk` | [F1000Research · Recent advances in seborrheic keratosis](https://pmc.ncbi.nlm.nih.gov/articles/PMC6719672/) | F1000Research 2019 | full text, searched passages |
| `duet352SkDd` | [Clin Cosmet Investig Dermatol · Differential diagnosis of seborrheic keratosis](https://pmc.ncbi.nlm.nih.gov/articles/PMC8088980/) | Clin Cosmet Investig Dermatol 2021 | full text, searched passages |
| `duet352Df` | [Clin Cosmet Investig Dermatol · Dermatofibroma: updated review](https://pmc.ncbi.nlm.nih.gov/articles/PMC12333637/) | Clin Cosmet Investig Dermatol 2025 | full text, searched passages |
| `duet352Blue` | [An Bras Dermatol · Blue nevus with satellitosis, case and review](https://pmc.ncbi.nlm.nih.gov/articles/PMC5726670/) | An Bras Dermatol 2017 | full text, searched passages |
| `duet352BlueDd` | [Dermatol Pract Concept · Melanoma and satellite blue papule](https://pmc.ncbi.nlm.nih.gov/articles/PMC4132002/) | Dermatol Pract Concept 2014 | full text, searched passages |
| `duet352Dfsp` | [JDDG · S1 guideline dermatofibrosarcoma protuberans (update 2018)](https://pubmed.ncbi.nlm.nih.gov/31115967/) | J Dtsch Dermatol Ges 2019; the AWMF register marks 032-026 as expired | abstract only |
| `duet352DfspRev` | [Cancers · Dermatofibrosarcoma protuberans: updated review](https://pmc.ncbi.nlm.nih.gov/articles/PMC11430793/) | Cancers 2024 | full text, searched passages |
| `duet352Mcs` | [JDDG · S1 guideline microscopically controlled surgery](https://pubmed.ncbi.nlm.nih.gov/36448272/) | J Dtsch Dermatol Ges 2022 | abstract only |
| `duet352Flap` | [StatPearls · Basic Flap Design](https://www.ncbi.nlm.nih.gov/books/NBK563252/) | Last update 20 March 2024 | full page |
| `duet352Ka` | [Int J Mol Sci · Pathogenesis and management of keratoacanthoma](https://pmc.ncbi.nlm.nih.gov/articles/PMC12562887/) | Int J Mol Sci 2025 | full text, searched passages |
| `duet352KaScc` | [Dermatopathology · Keratoacanthoma versus squamous cell carcinoma](https://pmc.ncbi.nlm.nih.gov/articles/PMC11503433/) | Dermatopathology 2024 | full text, searched passages |
| `duet352MuirTorre` | [Cureus · Germline mismatch repair testing in Muir-Torre syndrome](https://pmc.ncbi.nlm.nih.gov/articles/PMC9941027/) | Cureus 2023 | full text, searched passages |
| `duet352Ks` | [EDF/EADO/EORTC · Kaposi’s sarcoma guideline](https://pubmed.ncbi.nlm.nih.gov/31096150/) | Eur J Cancer 2019 | abstract only |
| `duet352KsOnko` | [Onkopedia · Kaposi’s sarcoma](https://www.onkopedia.com/en/onkopedia/guidelines/kaposis-sarcoma) | April 2025 | full page |
| `duet352Mcc` | [EADO · Merkel cell carcinoma guideline (update 2022)](https://pubmed.ncbi.nlm.nih.gov/35732101/) | Eur J Cancer 2022 | abstract only |
| `duet352MccS2k` | [JDDG · S2k guideline Merkel cell carcinoma (update 2022)](https://pubmed.ncbi.nlm.nih.gov/36929552/) | J Dtsch Dermatol Ges 2023 (AWMF 032-023) | abstract only |
| `duet352Sweat` | [JDDG · S1 guideline sweat gland carcinoma, including extramammary Paget disease](https://pmc.ncbi.nlm.nih.gov/articles/PMC13551228/) | J Dtsch Dermatol Ges 2026 | full text, extramammary Paget passages |
| `duet352Xp` | [J Pers Med · Xeroderma pigmentosum: general aspects and management](https://pmc.ncbi.nlm.nih.gov/articles/PMC8624855/) | J Pers Med 2021 | full text, searched passages |
| `duet352XpRev` | [Drugs in Context · Xeroderma pigmentosum: updated review](https://pmc.ncbi.nlm.nih.gov/articles/PMC9045481/) | Drugs in Context 2022 | full text, searched passages |
| `duet352Cryo` | [Am Fam Physician · Cutaneous Cryosurgery for Common Skin Conditions](https://www.aafp.org/pubs/afp/issues/2020/0401/p399.html) | Am Fam Physician, 1 April 2020 | full page |
| `duet352Last` | [DGAI · S1 recommendation on local anaesthetic systemic toxicity](https://www.ak-regionalanaesthesie.dgai.de/images/fbfiles/files/stellungnahmen/AI_06-2020_S1_Lokalansthetikaintoxikation.pdf) | 2020 (AWMF 001-044); the AWMF register marks it as expired in January 2025 | full text |
| `duet352LastRev` | [Local Reg Anesth · Local anesthetic systemic toxicity: current perspectives](https://pmc.ncbi.nlm.nih.gov/articles/PMC6087022/) | Local Reg Anesth 2018 | full text, searched passages |
| `duet352Prilo` | [Fachinformation · Prilocainhydrochlorid 0,5 % Injektionslösung](https://fachinfo.de/pdf/004928) | July 2022 | full text |
| `mel` (existing) | [NCI · Melanoma Treatment (PDQ), health professional version](https://www.cancer.gov/types/skin/hp/melanoma-treatment-pdq) | NCI PDQ, page metadata December 2026 | sections up to AJCC stage tables |
| `derm` (existing) | [DermNet · ABCDEFG of melanoma (text only)](https://dermnetnz.org/topics/abcdes-of-melanoma) | Undated web page | EFG section |
| `skin` (existing) | [JAMA Dermatology · Assessment of Diagnostic Accuracy of Dermoscopic Structures and Patterns Used in Melanoma Detection (2021)](https://pubmed.ncbi.nlm.nih.gov/34347005/) | JAMA Dermatology 2021 | abstract and key points |

## Integration review · 2026-12-29

For both DFSP items start with [duet352DfspEu, European update 2024](https://pubmed.ncbi.nlm.nih.gov/39904126/) on surgery and systemic therapy. For la-check-duet-metallic-taste start with [duet352LastSafety, Local Anesthetic Toxicity](https://pubmed.ncbi.nlm.nih.gov/29763139/) on recognition and immediate management. These were checked at abstract level. The expired S1 documents are historical references only. Verify current local guidance and product labelling before approval.
