# Clinician review: oral board v3

20 draft oral examination cases with five stages each (100 stages, German, Turkish and English) in `fach/oral-board-v3.mjs`. Written by an AI system. No physician has reviewed or approved them. Every case keeps `clinician review required`.

All patients are fictional. No case refers to a patient image, a case record or an image annotation. Findings are stated in words.

## How to review

1. Start with the cases of priority **high**, in the order below: emergencies first, then treatment recommendations. Then **medium**.
2. For each case read "Clinician verification" first. It names the points most likely to need correction.
3. Check that the examiner question does not reveal the next finding and that DE, TR and EN say the same.
4. Record decisions through the project's separate review process. This document records none.

## Evidence limits

- Sources were opened on 2026-12-29 with a reader that summarises pages and cuts long documents. The bibliography states for each source what was read. "First 83 percent" means that the end of the document was not seen.
- Abstract-only sources support only what the abstract states.
- Several German guidelines are expired or past their review date: herpes zoster, skin and soft tissue infections, gonorrhoea, myositis, pyoderma gangrenosum, dermatofibrosarcoma, cutaneous lymphoma. The cases on gonorrhoea and dermatofibrosarcoma say so in the text.
- Doses appear only where a readable source states them. Missing doses are intentional.
- Statements that are general clinical knowledge and not in the cited source are named in the case tables.
- Where sources disagree, the German guideline is used and the difference is named here.

## Priority order

| Order | Case | Priority | Why first |
| --- | --- | --- | --- |
| 1 | `oral-v3-nf` Necrotising fasciitis | high | Life and limb, surgery within hours |
| 2 | `oral-v3-angio` Hereditary angioedema | high | Airway |
| 3 | `oral-v3-sjs` Epidermal necrolysis (SJS/TEN) | high | Life-threatening drug reaction |
| 4 | `oral-v3-eh` Eczema herpeticum | high | Disseminated infection and sight |
| 5 | `oral-v3-zoster` Ophthalmic zoster | high | Sight, renal dosing, fatal interaction |
| 6 | `oral-v3-ssc` Systemic sclerosis | high | Renal crisis |
| 7 | `oral-v3-dm` Dermatomyositis | high | Rapidly progressive lung disease |
| 8 | `oral-v3-gc` Gonorrhoea | high | Dissemination, outdated national doses |
| 9 | `oral-v3-pg` Pyoderma gangrenosum | high | Harmful surgery, immunosuppression |
| 10 | `oral-v3-mmp` Mucous membrane pemphigoid | high | Airway and sight |
| 11 | `oral-v3-hiv` HIV with skin markers and Kaposi sarcoma | high | Treatment timing in advanced disease |
| 12 | `oral-v3-lcv` Cutaneous small vessel vasculitis | high | Kidney and gut involvement, sepsis mimic |
| 13 | `oral-v3-ery` Erysipelas | high | Sepsis, anaphylaxis, antibiotic doses |
| 14 | `oral-v3-mcc` Merkel cell carcinoma | high | Aggressive tumour, treatment sequence |
| 15 | `oral-v3-lyme` Erythema migrans | medium | Treatment in pregnancy |
| 16 | `oral-v3-scab` Scabies | medium | Institutional outbreak, treatment schedule |
| 17 | `oral-v3-ctcl` Mycosis fungoides | medium | Delayed diagnosis, Sézary syndrome |
| 18 | `oral-v3-paget` Extramammary Paget disease | medium | Hidden carcinoma |
| 19 | `oral-v3-ulcer` Venous leg ulcer | medium | Compression safety, carcinoma |
| 20 | `oral-v3-dfsp` Dermatofibrosarcoma protuberans | medium | Margins, abstract-only guidelines |

## Cases

### Necrotising fasciitis

| Field | Content |
| --- | --- |
| Topic and case ID | nf, `oral-v3-nf` |
| Educational objective | Call surgery on suspicion and never let a score or a scan delay exploration |
| Important differentials | Erysipelas, cellulitis, pyoderma gangrenosum |
| Critical safety checks | Stage 1: Not calling surgery immediately. Stage 3: Surgery delayed because of a score or imaging |
| Source and relevant section | WSES 2018: diagnosis (LRINEC, imaging), surgery and re-exploration, antimicrobials. S2k 082-006: skin and soft tissue chapter, necrotising infections. CDC: type II disease, treatment and contacts |
| Source IDs | `oralV3SkinInfections`, `oralV3Wses`, `gpt352FasciitisCDC` |
| German applicability | S2k 082-006 (2019) is marked expired in the AWMF register. Local resistance data and hospital protocol decide the empirical regimen. |
| Clinician verification | Empirical combination with clindamycin or linezolid, re-look after 12 to 24 hours, immunoglobulin wording for streptococcal toxic shock, advice to household contacts (partly general knowledge, German public health practice may be stricter). |
| Review priority and status | high, clinician review required |

### Hereditary angioedema

| Field | Content |
| --- | --- |
| Topic and case ID | angio, `oral-v3-angio` |
| Educational objective | Secure the airway first and treat bradykinin angioedema before laboratory confirmation |
| Important differentials | Mast cell mediated angioedema and anaphylaxis, ACE inhibitor or gliptin angioedema, acquired C1 inhibitor deficiency |
| Critical safety checks | Stage 1: Delaying airway control. Stage 3: Delaying specific treatment for airway involvement while awaiting laboratory results. Stage 5: Discharge without specific on-demand medication and an emergency plan |
| Source and relevant section | WAO/EAACI 2021: diagnosis, on-demand treatment, short-term and long-term prophylaxis, family testing. Int J Mol Sci 2023: ACE inhibitor, gliptin and sacubitril angioedema |
| Source IDs | `cc352Hae`, `oralV3BradyAngio` |
| German applicability | The German S1 guideline (061-029) is expired. A 2025 revision of the WAO guideline exists and could not be opened. Licences for on-demand and prophylactic drugs change quickly. |
| Clinician verification | Compare on-demand and long-term options with the 2025 WAO revision. Confirm the wording on fresh frozen plasma as fallback only. Autosomal dominant 50 percent risk and type 1/2 wording are general knowledge. |
| Review priority and status | high, clinician review required |

### Epidermal necrolysis (SJS/TEN)

| Field | Content |
| --- | --- |
| Topic and case ID | sjs, `oral-v3-sjs` |
| Educational objective | Stop the culprit at once, classify by detachable skin and transfer in time |
| Important differentials | Erythema multiforme majus, staphylococcal scalded skin syndrome, generalised bullous fixed drug eruption, AGEP, pemphigus |
| Critical safety checks | Stage 1: Not stopping the culprit immediately. Stage 3: Missing the ophthalmology examination within the first 24 hours. Stage 4: Delaying transfer despite detachment above 30 per cent. Stage 5: Re-exposure to the culprit |
| Source and relevant section | S3 013-103 v1.1, part 1: recommendations 3.1 to 3.7 (diagnosis, SCORTEN, ophthalmology) and 4.3 to 4.8 (transfer, systemic therapy). Am J Clin Dermatol 2024: classification, acute care, sequelae |
| Source IDs | `cc352En`, `cc352SjsUpdate` |
| German applicability | S3 valid until 2027-12-31. Its dosing chapter and part 2 (supportive care) could not be read, so no dose is given. |
| Clinician verification | Transfer threshold (guideline: can from 15 percent, shall above 30 percent in adults), position of glucocorticosteroids and ciclosporin, replacing lamotrigine (neurology), German reporting route for severe adverse reactions. |
| Review priority and status | high, clinician review required |

### Eczema herpeticum

| Field | Content |
| --- | --- |
| Topic and case ID | eh, `oral-v3-eh` |
| Educational objective | Start systemic antiviral treatment on clinical suspicion and protect the eye |
| Important differentials | Impetiginised eczema, eczema coxsackium, varicella or disseminated zoster, contact dermatitis, mpox |
| Critical safety checks | Stage 1: Delaying systemic antiviral treatment. Stage 4: Eye involvement not assessed the same day |
| Source and relevant section | DermNet: clinical features, complications, management. NICE QS44, statement 7: immediate systemic aciclovir and same-day referral. S3 013-027: accessible parts only |
| Source IDs | `gpt352EczemaHerpeticum`, `oralV3EhNice`, `oralV3AdS3` |
| German applicability | NICE QS44 is a paediatric UK standard, the case is an adult. The section on eczema herpeticum in the German S3 guideline could not be reached. |
| Clinician verification | Check against the S3 text: topical steroid under antiviral cover, suppressive therapy, caution with JAK inhibitors. These statements rest partly on general knowledge. No aciclovir dose is given on purpose. |
| Review priority and status | high, clinician review required |

### Ophthalmic zoster

| Field | Content |
| --- | --- |
| Topic and case ID | zoster, `oral-v3-zoster` |
| Educational objective | Act on eye risk the same day, adapt aciclovir to renal function and exclude brivudine with fluoropyrimidines |
| Important differentials | Herpes simplex, bullous erysipelas, contact dermatitis, bullous impetigo |
| Critical safety checks | Stage 1: Missing eye involvement or delaying ophthalmology review. Stage 4: Brivudine during fluoropyrimidine therapy |
| Source and relevant section | S2k 013-023 (2020): 4.7 and 5.1.1 to 5.1.2 (first trigeminal branch, renal impairment), pain, infectivity. Product information aciclovir: posology and renal impairment. AkdÄ 2020-31: brivudine. RKI: vaccination |
| Source IDs | `oralV3ZosterS2k`, `oralV3AciclovirSpc`, `oralV3Brivudin`, `oralV3ZosterRki`, `gpt352ZosterMSD` |
| German applicability | The guideline is marked expired in the AWMF register. It advises intravenous aciclovir for all first-branch zoster. The MSD Manual reserves it for severe immunocompromise. |
| Clinician verification | Dose: guideline 8 to 10 mg/kg against 5 mg/kg in the product information for immunocompetent adults. Dose tables were images. The 12-hour interval comes from the product information (creatinine clearance 25 to 50 ml/min). Check vaccination age and interval against current STIKO advice. |
| Review priority and status | high, clinician review required |

### Systemic sclerosis

| Field | Content |
| --- | --- |
| Topic and case ID | ssc, `oral-v3-ssc` |
| Educational objective | Recognise renal crisis and start and keep the ACE inhibitor |
| Important differentials | Primary Raynaud phenomenon, eosinophilic fasciitis, scleromyxoedema, nephrogenic systemic fibrosis, morphoea, mixed connective tissue disease |
| Critical safety checks | Stage 4: Delaying or stopping the ACE inhibitor in renal crisis |
| Source and relevant section | Clin Rev Allergy Immunol 2022: renal crisis, risk factors, treatment. EULAR 2023: Raynaud phenomenon, digital ulcers, lung and skin disease. DermNet: clinical features, antibodies |
| Source IDs | `oralV3SscEular`, `cc352Src`, `oralV3SscDermnet` |
| German applicability | No German guideline was cited. Several drugs are used outside their licence in Germany. |
| Clinician verification | Speed of blood pressure lowering, steroid threshold of about 15 mg, ACE inhibitor prophylaxis statement, liver and pregnancy checks before bosentan (general knowledge). |
| Review priority and status | high, clinician review required |

### Dermatomyositis

| Field | Content |
| --- | --- |
| Topic and case ID | dm, `oral-v3-dm` |
| Educational objective | Treat new breathlessness with anti-MDA5 as an emergency and plan a risk-based cancer search |
| Important differentials | Lupus erythematosus, contact dermatitis of the lids, psoriasis, rosacea, overlap with systemic sclerosis |
| Critical safety checks | Stage 4: New breathlessness with anti-MDA5 not assessed the same day. Stage 5: Omitting the cancer search in a high-risk constellation |
| Source and relevant section | S2k 030-054 (2022): diagnosis, antibodies, treatment. Front Immunol 2021: anti-MDA5 lung disease. IMACS 2023: risk groups, basic and enhanced screening |
| Source IDs | `oralV3MyositisS2k`, `oralV3ImacsCancer`, `cc352Mda5` |
| German applicability | S2k 030-054 expired on 2025-04-27. No newer version was found. |
| Clinician verification | Risk grouping of this patient, screening list and intervals, combination treatment for rapidly progressive lung disease, German licence of the immunoglobulin for dermatomyositis. |
| Review priority and status | high, clinician review required |

### Gonorrhoea

| Field | Content |
| --- | --- |
| Topic and case ID | gc, `oral-v3-gc` |
| Educational objective | Sample every exposed site before treatment and recognise dissemination |
| Important differentials | Chlamydia, Mycoplasma genitalium, trichomonas, herpes. In dissemination meningococcal sepsis and endocarditis |
| Critical safety checks | Stage 4: Missing disseminated infection or treating it orally as an outpatient |
| Source and relevant section | S2k 059-004 (2019): sections 7, 8, 10 and 11. BASHH draft 4 (2024-11-22): treatment, test of cure. RKI: section 7(3) IfSG. CDC: history and sites |
| Source IDs | `oralV3GcS2k`, `oralV3GcBashh`, `oralV3GcReport`, `gpt352Gonorrhoea` |
| German applicability | The German guideline is expired and under revision. BASHH was read as a consultation draft, not as the final version. CDC doses differ (500 mg, dissemination 1 g daily). |
| Clinician verification | Ceftriaxone 1 to 2 g, 2 g daily with single-dose azithromycin in dissemination, 2 g every 12 hours in meningitis, endocarditis or arthritis. The patient has joint symptoms, so confirm which regimen fits. Test of cure after four weeks. Compare all with the new German guideline once published. |
| Review priority and status | high, clinician review required |

### Pyoderma gangrenosum

| Field | Content |
| --- | --- |
| Topic and case ID | pg, `oral-v3-pg` |
| Educational objective | Stop repeated debridement, exclude mimics and control inflammation before surgery |
| Important differentials | Necrotising fasciitis, atypical mycobacteria, deep mycosis, vasculitis, venous and arterial ulcer, Martorell ulcer, tumour, artefact |
| Critical safety checks | Stage 1: Further debridement without reviewing the diagnosis. Stage 5: Surgery in active disease without control of inflammation |
| Source and relevant section | S1 013-091 (2020): diagnosis, biopsy, systemic treatment, surgery. Front Med 2023: scores, prednisone dose, ciclosporin, TNF inhibitors |
| Source IDs | `oralV3PgS1`, `cc352Pg` |
| German applicability | The S1 guideline expired on 2025-08-31. Ciclosporin and TNF inhibitors are off-label here. |
| Clinician verification | Prednisolone 0.5 to 1 mg/kg daily, infection screening before treatment, advice on flap surgery and on the planned knee operation. |
| Review priority and status | high, clinician review required |

### Mucous membrane pemphigoid

| Field | Content |
| --- | --- |
| Topic and case ID | mmp, `oral-v3-mmp` |
| Educational objective | Protect airway and sight and treat by the organ at risk |
| Important differentials | Pemphigus vulgaris, erosive lichen planus, epidermolysis bullosa acquisita, sequelae of SJS, lupus |
| Critical safety checks | Stage 4: Possible laryngeal involvement not assessed urgently. Stage 5: Leaving sight-threatening scarring without systemic treatment |
| Source and relevant section | S2k 013-102 (2022): diagnosis, severity groups, treatment by severity. EADV S3 part I: clinical features, antigens, malignancy |
| Source IDs | `oralV3MmpS2k`, `ag352MmpEadv` |
| German applicability | S2k valid until 2027-02-28. Rituximab and other drugs are off-label. |
| Clinician verification | Strength of the link between laminin 332 and cancer (studies conflict), extent of the cancer search, urgency of laryngoscopy, transport media and G6PD testing (general knowledge). |
| Review priority and status | high, clinician review required |

### HIV with skin markers and Kaposi sarcoma

| Field | Content |
| --- | --- |
| Topic and case ID | hiv, `oral-v3-hiv` |
| Educational objective | Offer testing on skin clues and start HIV treatment quickly while excluding infections that change timing |
| Important differentials | Seborrhoeic dermatitis and zoster without immune deficiency, bacillary angiomatosis, angioma, pyogenic granuloma, amelanotic melanoma |
| Critical safety checks | Stage 5: Failing to investigate pulmonary involvement or opportunistic infection |
| Source and relevant section | AWMF 055-001 v8: when to start, tests before treatment. DVV/GfV 2015: test algorithm and window period. Onkopedia 2025: staging, immune reconstitution, chemotherapy. DermNet: skin markers |
| Source IDs | `oralV3HivArt`, `oralV3HivTest`, `duet352KsOnko`, `gpt352HIV`, `gpt352Kaposi` |
| German applicability | AWMF 055-001 is the 2020 text with an extended term. Its Kaposi section could not be read. |
| Clinician verification | Window periods (6 weeks laboratory, 12 weeks rapid test), chemotherapy for flares during immune reconstitution, prophylaxis of opportunistic infection at a CD4 count of 70. Confirm timing of HIV treatment with an HIV centre. |
| Review priority and status | high, clinician review required |

### Cutaneous small vessel vasculitis

| Field | Content |
| --- | --- |
| Topic and case ID | lcv, `oral-v3-lcv` |
| Educational objective | Look for kidney and gut disease in every palpable purpura |
| Important differentials | Meningococcal sepsis, ANCA-associated and cryoglobulinaemic vasculitis, lupus, endocarditis, thrombocytopenia, vascular occlusion |
| Critical safety checks | Stage 1: Purpura with fever and poor general condition not recognised as a possible emergency. Stage 4: Active urinary sediment not referred to nephrology |
| Source and relevant section | Front Med 2022 (algorithm): differentials, tests. Intern Emerg Med 2021: biopsy timing. Micheletti 2022: treatment. KDIGO 2025: IgA vasculitis |
| Source IDs | `cc352Vasc`, `cc352VascBiopsy`, `oralV3VascTherapy`, `oralV3KdigoIgav` |
| German applicability | No German guideline was cited. From KDIGO 2025 only the key takeaways were read. |
| Clinician verification | Avoiding NSAIDs in renal involvement is general knowledge. Check compression in active ulcerated vasculitis, the short steroid course, and evidence for colchicine and dapsone. |
| Review priority and status | high, clinician review required |

### Erysipelas

| Field | Content |
| --- | --- |
| Topic and case ID | ery, `oral-v3-ery` |
| Educational objective | Exclude necrotising infection first and give narrow treatment that respects allergy |
| Important differentials | Cellulitis or phlegmon, stasis dermatitis, thrombosis, necrotising infection |
| Critical safety checks | Stage 1: Not checking for signs of necrotising infection or sepsis. Stage 4: Continuing penicillin despite reported anaphylaxis |
| Source and relevant section | S2k 082-006: erysipelas, phlegmon, penicillin dose, recurrence prophylaxis. DermNet: erysipelas, cellulitis |
| Source IDs | `oralV3SkinInfections`, `gpt352Erysipelas`, `gpt352Cellulitis` |
| German applicability | S2k 082-006 is marked expired in the AWMF register. DermNet names macrolides for allergy, the German text clindamycin. |
| Clinician verification | Penicillin V 1.2 to 1.5 million units three times daily for 7 to 14 days, clindamycin in anaphylaxis, prophylaxis dose 250 mg twice daily. |
| Review priority and status | high, clinician review required |

### Merkel cell carcinoma

| Field | Content |
| --- | --- |
| Topic and case ID | mcc, `oral-v3-mcc` |
| Educational objective | Diagnose a rapid nodule fast and plan surgery, sentinel node and radiotherapy together |
| Important differentials | Amelanotic melanoma, squamous cell carcinoma, lymphoma or leukaemia cutis, small cell lung cancer metastasis |
| Critical safety checks | Stage 4: Failing to assess regional spread although the tumour metastasises early to nodes |
| Source and relevant section | S2k 032-023: 1.1, 2 and table 1, 4.1, 4.2, 5, 6, 8. EADO 2022: abstract |
| Source IDs | `oralV3MccAwmf`, `duet352Mcc` |
| German applicability | Consented 04/2022. Approvals after that date are not covered. |
| Clinician verification | Margins of 1 cm (stage I) and 2 cm (stage II), current EU approvals beyond avelumab. That leukaemia is no automatic barrier to checkpoint inhibitors is general knowledge. |
| Review priority and status | high, clinician review required |

### Erythema migrans

| Field | Content |
| --- | --- |
| Topic and case ID | lyme, `oral-v3-lyme` |
| Educational objective | Treat typical erythema migrans clinically and adapt to pregnancy |
| Important differentials | Tinea, insect bite reaction, granuloma annulare |
| Critical safety checks | Stage 4: Prescribing a tetracycline without clarifying pregnancy |
| Source and relevant section | S2k 013-044 (2025): erythema migrans, serology, pregnancy, persistent symptoms, acrodermatitis. DermNet and CDC: signs |
| Source IDs | `oralV3LymeS2k`, `gpt352Lyme`, `cdcLyme` |
| German applicability | Current German guideline. The dose table could not be read. |
| Clinician verification | No milligram dose is given. Check amoxicillin duration of 10 to 14 days and allergy alternatives in pregnancy. |
| Review priority and status | medium, clinician review required |

### Scabies

| Field | Content |
| --- | --- |
| Topic and case ID | scab, `oral-v3-scab` |
| Educational objective | Make treatment work through technique, contacts and institutional measures |
| Important differentials | Atopic and contact dermatitis, insect bites, prurigo, early bullous pemphigoid |
| Critical safety checks | Stage 5: Missing crusted scabies in a care facility |
| Source and relevant section | Dtsch Arztebl Int 2021: dermoscopy, treatment, resistance. RKI 2016: incubation, institutions, crusted scabies. DermNet |
| Source IDs | `oralV3ScabiesAerzteblatt`, `oralV3ScabiesRki`, `gpt352Scabies` |
| German applicability | The RKI text is from 2016 and the German S1 guideline (013-052) is expired. Section 34 and 36 IfSG practice must be checked against current law. |
| Clinician verification | Repeat permethrin after 7 to 10 days (label states one application), ivermectin 200 micrograms/kg from 15 kg, current resistance data, return to work. |
| Review priority and status | medium, clinician review required |

### Mycosis fungoides

| Field | Content |
| --- | --- |
| Topic and case ID | ctcl, `oral-v3-ctcl` |
| Educational objective | Question chronic eczema, repeat biopsies and match treatment to stage |
| Important differentials | Chronic eczema, psoriasis, tinea, parapsoriasis, lymphomatoid drug eruption |
| Critical safety checks | Stage 5: Failing to recognise erythroderma as a potentially unstable situation |
| Source and relevant section | S2k 032-027 v8.1: tables 2 to 4, 7, 8, 11b. Miyagaki 2021 and Semaan 2021: biopsy practice. EORTC 2023: abstract |
| Source IDs | `oralV3LymphomaAwmf`, `oralV3EarlyMf`, `oralV3EczemaCtcl`, `oralV3EortcMf` |
| German applicability | Consented in 2021, planned review date 08/2026 has passed. |
| Clinician verification | Pause of topical steroid (2 to 4 weeks against at least 2), staging programme, first-line treatment of Sézary syndrome, B2 definition. |
| Review priority and status | medium, clinician review required |

### Extramammary Paget disease

| Field | Content |
| --- | --- |
| Topic and case ID | paget, `oral-v3-paget` |
| Educational objective | Sample resistant genital plaques and search for an underlying carcinoma by immunoprofile |
| Important differentials | Bowen disease or intraepithelial neoplasia, amelanotic melanoma in situ, candidosis, lichen sclerosus, inverse psoriasis, contact dermatitis |
| Critical safety checks | Stage 4: Omitting the search for an underlying carcinoma |
| Source and relevant section | S1 sweat gland carcinoma (JDDG 2026): diagnosis, immunohistochemistry. Kibbi 2022: work-up, treatment, follow-up |
| Source IDs | `duet352Sweat`, `oralV3EmpdGuide` |
| German applicability | The treatment part of the German text could not be read. Treatment rests on Kibbi 2022, read as a copy hosted outside the journal. |
| Clinician verification | Work-up by immunoprofile, imiquimod off-label, follow-up intervals. Compare with the German treatment recommendations. |
| Review priority and status | medium, clinician review required |

### Venous leg ulcer

| Field | Content |
| --- | --- |
| Topic and case ID | ulcer, `oral-v3-ulcer` |
| Educational objective | Measure perfusion before compression and biopsy ulcers that do not heal |
| Important differentials | Arterial and mixed ulcer, Martorell ulcer, vasculitis, pyoderma gangrenosum, neuropathy, squamous cell carcinoma |
| Critical safety checks | Stage 3: Compression applied without checking arterial perfusion. Stage 4: Non-healing ulcer with a suspicious edge not biopsied |
| Source and relevant section | S2k 037-009 v4.0: recommendations 7, 9 to 13, 16 to 18, 23, 26, 27, 31, 32. Compression consensus 2020. EVRA |
| Source IDs | `cc352Ulcus`, `cc352Compress`, `oralV3Evra` |
| German applicability | Valid until 2029-01-22. The international consensus uses 0.6 where the German guideline uses 0.5. |
| Clinician verification | Contraindication thresholds (index below 0.5, ankle pressure below 60 mmHg). The description of Martorell ulcer is general knowledge. |
| Review priority and status | medium, clinician review required |

### Dermatofibrosarcoma protuberans

| Field | Content |
| --- | --- |
| Topic and case ID | dfsp, `oral-v3-dfsp` |
| Educational objective | Suspect a slow plaque, obtain a deep biopsy and postpone reconstruction until clear margins |
| Important differentials | Cellular dermatofibroma, neurofibroma, morphoea, other soft tissue tumours, metastasis |
| Critical safety checks | None set. No stage contains a genuine time-critical omission. |
| Source and relevant section | EU guideline 2024 and German S1 2018: abstracts. Cancers 2024 review and DermNet: histology, fusion, spread, follow-up |
| Source IDs | `duet352DfspEu`, `duet352Dfsp`, `duet352DfspRev`, `oralV3DfspDermnet` |
| German applicability | The German S1 guideline is expired and gives margins of 1 to 2 cm, the European one 2 to 3 cm. |
| Clinician verification | Margin wording, imatinib indication and follow-up intervals, because both guidelines were read as abstracts only. |
| Review priority and status | medium, clinician review required |

## Bibliography

"Date" is the date stored with the source: publication or version where known, otherwise the date of access. IDs that start with `oralV3` are new in this module. The others already exist in the base branch and are reused without a second declaration.

| Source ID | Title and URL | Date | What was read |
| --- | --- | --- | --- |
| `oralV3SkinInfections` | [AWMF S2k 082-006 · Haut- und Weichgewebeinfektionen, Kapitel der Leitlinie zur kalkulierten parenteralen Therapie](https://pmc.ncbi.nlm.nih.gov/articles/PMC7186924) | 2020 | first 83 percent, expired |
| `oralV3Wses` | [WSES/SIS-E · Consensus on skin and soft tissue infections](https://pmc.ncbi.nlm.nih.gov/articles/PMC6295010) | 2018 | first 100,000 characters |
| `gpt352FasciitisCDC` | [CDC · Clinical Guidance for Type II Necrotizing Fasciitis](https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/necrotizing-fasciitis.html) | 2026-12-29 | full page |
| `cc352Hae` | [WAO/EAACI guideline · Hereditary angioedema](https://pmc.ncbi.nlm.nih.gov/articles/PMC9023902/) | 2022 | full text |
| `oralV3BradyAngio` | [Int J Mol Sci · Bradykinin metabolism and drug-induced angioedema](https://pmc.ncbi.nlm.nih.gov/articles/PMC10380452/) | 2023 | full text |
| `cc352En` | [AWMF S3 013-103 · Epidermale Nekrolyse (SJS/TEN) · Version 1.1](https://register.awmf.org/assets/guidelines/013-103l_S3_Diagnostik-Therapie-epidermale-Nekrolyse-Stevens-Johnson-Syndrom-toxisch-epidermale-Nekrolyse-SJS-TEN_2024-11.pdf) | 2024-09-16 | part 1 in large part, dosing chapter and part 2 not readable |
| `cc352SjsUpdate` | [SJS/TEN update · diagnosis and management · Am J Clin Dermatol](https://pmc.ncbi.nlm.nih.gov/articles/PMC11511757/) | 2024 | full text |
| `gpt352EczemaHerpeticum` | [DermNet · Eczema herpeticum](https://dermnetnz.org/topics/eczema-herpeticum) | 2026-12-29 | full page |
| `oralV3EhNice` | [NICE QS44 · Quality statement 7, treatment of eczema herpeticum](https://nice.org.uk/guidance/QS44/chapter/quality-statement-7-treatment-of-eczema-herpeticum) | 2026-12-29 | full page |
| `oralV3AdS3` | [AWMF S3 013-027 · Atopische Dermatitis](https://register.awmf.org/assets/guidelines/013-027l_S3_Atopische-Dermatitis-AD-Neurodermitis-atopisches-Ekzem_2026-07.pdf) | 2026-02-25 | parts only, section on eczema herpeticum not reached |
| `oralV3ZosterS2k` | [DDG/AWMF S2k 013-023 · Herpes zoster and postzoster neuralgia](https://pmc.ncbi.nlm.nih.gov/articles/PMC7187398/) | 2020 | first 83 percent, tables are images, expired |
| `oralV3AciclovirSpc` | [Fachinformation Aciclovir Hikma 250 mg, Infusionslösung (Stand 05/2019)](https://www.hikma.com/media/0qacvrdg/spcde-aciclovir-hikma-var010.pdf) | 2019 | relevant sections, status 05/2019 |
| `oralV3Brivudin` | [AkdÄ Drug Safety Mail 2020-31 · Brivudin und Fluoropyrimidine](https://www.akdae.de/arzneimittelsicherheit/drug-safety-mail/newsdetail/drug-safety-mail-2020-31) | 2020-05-12 | full page |
| `oralV3ZosterRki` | [RKI · Schutzimpfung gegen Herpes zoster, häufige Fragen](https://www.rki.de/SharedDocs/FAQs/DE/Herpes_zoster/FAQ_Uebersicht_HZ.html) | 2026-12-29 | full page |
| `gpt352ZosterMSD` | [MSD Manual Professional · Herpes zoster](https://www.msdmanuals.com/professional/infectious-diseases/herpesviruses/herpes-zoster) | 2026-12-29 | full page |
| `oralV3SscEular` | [EULAR · Recommendations for the treatment of systemic sclerosis, 2023 update](https://discovery.ucl.ac.uk/id/eprint/10198752/1/Denton_ard-2024-226430.full.pdf) | 2024 | first 83 percent |
| `cc352Src` | [Scleroderma renal crisis update · Clin Rev Allergy Immunol](https://pmc.ncbi.nlm.nih.gov/articles/PMC10167155/) | 2022 | full text |
| `oralV3SscDermnet` | [DermNet · Systemic sclerosis](https://dermnetnz.org/topics/systemic-sclerosis) | 2026-12-29 | full page |
| `oralV3MyositisS2k` | [AWMF S2k 030-054 · Myositissyndrome (Stand 2022, Gültigkeit abgelaufen)](https://register.awmf.org/assets/guideline_bkp/030-054l_S2k_Myositissyndrome_2022-06.pdf) | 2022 | relevant sections, expired |
| `oralV3ImacsCancer` | [IMACS · International guideline for myositis-associated cancer screening](https://discovery.ucl.ac.uk/10182984/1/Cancer%20Guidelines.pdf) | 2023 | full text |
| `cc352Mda5` | [Anti-MDA5 dermatomyositis review · Front Immunol](https://pmc.ncbi.nlm.nih.gov/articles/PMC8564476/) | 2021 | full text |
| `oralV3GcS2k` | [AWMF S2k 059-004 · Gonorrhoe bei Erwachsenen und Adoleszenten (abgelaufen, in Überarbeitung)](https://register.awmf.org/assets/guideline_bkp/059-004l_S2k_Gonorrhoe-Diagnostik-Therapie_2019-03_abgelaufen.pdf) | 2019 | relevant sections, expired |
| `oralV3GcBashh` | [BASHH · Gonorrhoea guideline, consultation draft 4 of the 2024 update](https://bashh.org/_userfiles/pages/files/ng_guideline_251124.pdf) | 2024-11-22 | consultation draft, not the final version |
| `oralV3GcReport` | [RKI · Meldepflicht für Gonokokken mit verminderter Empfindlichkeit, § 7 Abs. 3 IfSG](https://edoc.rki.de/bitstream/176904/6502/1/10_2020_DOI_Gonokokken.pdf) | 2020 | article on section 7(3) |
| `gpt352Gonorrhoea` | [CDC · Gonococcal Infections Among Adolescents and Adults - STI Treatment Guidelines](https://www.cdc.gov/std/treatment-guidelines/gonorrhea-adults.htm) | 2026-12-29 | full page |
| `oralV3PgS1` | [AWMF S1 013-091 · Pyoderma gangraenosum (Stand 2020, Gültigkeit abgelaufen)](https://register.awmf.org/assets/guidelines/013-091l_S1_Pyoderma-gangrenosum_2020-10_1.pdf) | 2020-09-01 | full text, expired |
| `cc352Pg` | [Pyoderma gangrenosum · diagnosis and management · Front Med](https://pmc.ncbi.nlm.nih.gov/articles/PMC9971223/) | 2023 | full text |
| `oralV3MmpS2k` | [AWMF S2k 013-102 · Schleimhautpemphigoid](https://register.awmf.org/assets/guidelines/013-102l_S2k_Diagnostik-Therapie-Schleimhautpemphigoid_2022-08.pdf) | 2022-03-01 | first 83 percent |
| `ag352MmpEadv` | [EADV · European guidelines (S3) on diagnosis and management of mucous membrane pemphigoid, Part I (Rashid et al., JEADV 2021)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8457055/) | 2026-12-29 | full text |
| `oralV3HivArt` | [AWMF 055-001 · Deutsch-Österreichische Leitlinien zur antiretroviralen Therapie der HIV-Infektion · Version 8](https://register.awmf.org/assets/guideline_bkp/055-001l_Antiretrovirale_Therapie_der_HIV_Infektion__2021-06-verlaengert.pdf) | 2020 | first 90 percent, Kaposi section not visible |
| `oralV3HivTest` | [DVV/GfV · Nachweis einer Infektion mit HIV, Bundesgesundheitsblatt 58](https://edoc.rki.de/bitstream/176904/302/1/20qaHRqZd7W2U.pdf) | 2015 | full text |
| `duet352KsOnko` | [Onkopedia · Kaposi’s sarcoma](https://www.onkopedia.com/en/onkopedia/guidelines/kaposis-sarcoma) | 2025 | full page |
| `gpt352HIV` | [DermNet · Skin conditions and HIV/AIDS: A Complete Overview](https://dermnetnz.org/topics/skin-conditions-relating-to-hiv-infection) | 2026-12-29 | full page |
| `gpt352Kaposi` | [DermNet · Kaposi sarcoma](https://dermnetnz.org/topics/kaposi-sarcoma) | 2026-12-29 | full page |
| `cc352Vasc` | [Cutaneous vasculitis · algorithmic approach · Front Med](https://pmc.ncbi.nlm.nih.gov/articles/PMC9532537/) | 2022 | full text |
| `cc352VascBiopsy` | [Leukocytoclastic vasculitis · Intern Emerg Med](https://pmc.ncbi.nlm.nih.gov/articles/PMC8195763/) | 2021 | full text |
| `oralV3VascTherapy` | [Frontiers in Medicine · Treatment of cutaneous vasculitis (Micheletti)](https://pmc.ncbi.nlm.nih.gov/articles/PMC9716566) | 2022 | full text |
| `oralV3KdigoIgav` | [KDIGO 2025 · IgA vasculitis guideline, key takeaways](https://kdigo.org/wp-content/uploads/2025/09/KDIGO-2025-IgAV-Guideline-Key-Takeaways.pdf) | 2025 | key takeaways only, not the full guideline |
| `gpt352Erysipelas` | [DermNet · Erysipelas](https://dermnetnz.org/topics/erysipelas) | 2026-12-29 | full page |
| `gpt352Cellulitis` | [DermNet · Cellulitis: Symptoms, Causes, Treatment and more](https://dermnetnz.org/topics/cellulitis) | 2026-12-29 | full page |
| `oralV3MccAwmf` | [AWMF S2k 032-023 · Merkelzellkarzinom · Langfassung, Update 2022](https://register.awmf.org/assets/guidelines/032-023l_S2k_Merkelzellkarziom-MZK-MCC-neuroendokrines-Karzinom-der-Haut_2023-04.pdf) | 2023 | about 96 percent of the text |
| `duet352Mcc` | [EADO · Merkel cell carcinoma guideline (update 2022)](https://pubmed.ncbi.nlm.nih.gov/35732101/) | 2022 | abstract only |
| `oralV3LymeS2k` | [AWMF S2k 013-044 · Cutaneous Lyme borreliosis, guideline of the German Dermatology Society](https://pmc.ncbi.nlm.nih.gov/articles/PMC12584192/) | 2025-10-09 | first 83 percent, dose table not readable |
| `gpt352Lyme` | [DermNet · Lyme disease. Borrelia burgdorferi infection](https://dermnetnz.org/topics/lyme-disease) | 2026-12-29 | full page |
| `cdcLyme` | [CDC · Signs and Symptoms of Untreated Lyme Disease](https://www.cdc.gov/lyme/signs-symptoms/index.html) | 2026-12-10 | full page |
| `oralV3ScabiesAerzteblatt` | [Deutsches Ärzteblatt International · Scabies: epidemiology, diagnosis and treatment](https://pmc.ncbi.nlm.nih.gov/articles/PMC8743988) | 2021 | full text |
| `oralV3ScabiesRki` | [RKI-Ratgeber · Skabies (Krätze)](https://edoc.rki.de/bitstream/handle/176904/3695/skabies-kraetze.pdf?sequence=1) | 2016-06-02 | full text, status 2016-06-02 |
| `gpt352Scabies` | [DermNet · Scabies: Diagnosis and Treatment with Images](https://dermnetnz.org/topics/scabies) | 2026-12-29 | full page |
| `oralV3LymphomaAwmf` | [AWMF S2k 032-027 · Kutane Lymphome · Version 8.1](https://register.awmf.org/assets/guidelines/032-027l_S2k_Kutane_Lymphome_2021-12.pdf) | 2021 | read in two parts |
| `oralV3EarlyMf` | [Diagnostics · Diagnosis of early mycosis fungoides (Miyagaki)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8465146) | 2021 | full text |
| `oralV3EczemaCtcl` | [Int J Womens Dermatol · Cutaneous T-cell lymphoma presenting as recalcitrant eczematous dermatitis](https://pmc.ncbi.nlm.nih.gov/articles/PMC8484943) | 2021 | full text |
| `oralV3EortcMf` | [EORTC · Treatment of mycosis fungoides and Sézary syndrome, update 2023 (abstract)](https://pubmed.ncbi.nlm.nih.gov/37890355/) | 2023 | abstract only |
| `duet352Sweat` | [JDDG · S1 guideline sweat gland carcinoma, including extramammary Paget disease](https://pmc.ncbi.nlm.nih.gov/articles/PMC13551228/) | 2026 | first 83 percent, treatment of extramammary Paget disease not visible |
| `oralV3EmpdGuide` | [JAMA Oncology · Evidence-based guidelines for extramammary Paget disease (Kibbi et al.)](https://pubmed.ncbi.nlm.nih.gov/35050310/) | 2022 | copy hosted outside the journal |
| `cc352Ulcus` | [AWMF S2k 037-009 · Ulcus cruris venosum · Version 4.0](https://register.awmf.org/assets/guidelines/037-009l_S2k_Diagnostik-Therapie-Ulcus-cruris-venosum__2024-01.pdf) | 2024-01-22 | selected recommendations |
| `cc352Compress` | [International consensus · Risks and contraindications of compression](https://pmc.ncbi.nlm.nih.gov/articles/PMC7383414/) | 2020 | full text |
| `oralV3Evra` | [Health Technology Assessment · EVRA trial, early versus deferred endovenous ablation in venous ulceration](https://pmc.ncbi.nlm.nih.gov/articles/PMC6556965) | 2019 | full text |
| `duet352DfspEu` | [European interdisciplinary DFSP guideline, update 2024](https://pubmed.ncbi.nlm.nih.gov/39904126/) | 2025 | abstract only |
| `duet352Dfsp` | [JDDG · S1 guideline dermatofibrosarcoma protuberans (update 2018)](https://pubmed.ncbi.nlm.nih.gov/31115967/) | 2019 | abstract only, expired |
| `duet352DfspRev` | [Cancers · Dermatofibrosarcoma protuberans: updated review](https://pmc.ncbi.nlm.nih.gov/articles/PMC11430793/) | 2024 | full text |
| `oralV3DfspDermnet` | [DermNet · Dermatofibrosarcoma protuberans](https://dermnetnz.org/topics/dermatofibrosarcoma-protuberans) | 2026-12-29 | full page |

## Notes for integration

- The module is not registered. `fach/data.mjs` has to import it and add its `sources` and `scenarios`.
- `tests/facharzt-content.test.js` fixes the set of flagship topics to the original 15 and counts the source modules. Both assertions need an update when the module is registered.
- The current oral view shows `q`, `a`, `extra` and `pitfall`. It does not show `update`, `hint`, `expected`, `followUp` or `critical`. Each question therefore repeats the findings it needs.
- `prepare` replaces the case-level `references` with those of the stage, so the source list shown is specific to each stage.
