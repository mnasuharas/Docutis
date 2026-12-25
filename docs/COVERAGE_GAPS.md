# Coverage gaps

Generated from current registries by `node scripts/coverage-gaps.js --write`. Check with `node scripts/coverage-gaps.js --check`. No cases or observations are added by this report.

## Scope and counting rules

229 cases; 347 stored case images; 116 auditable same-lesion clinical–dermoscopy pairs; 106 between-case comparisons. Counts describe this curated library, not disease prevalence, competence or diagnostic performance. All cases remain clinician review required.

Diagnosis counts use diseaseId (not substring matching of source diagnoses). Benign teaching diagnoses retain their recorded pole; other poles come from the existing pattern-library classification. Premalignant, uncertain-classification and unknown are not silently counted as benign. LPLK is separately included in the inflammatory-mimic inventory; infectious mimics use the recorded infectious-infestation category.

Special-site groups use the existing explicit-site classifier and are mutually exclusive (nail before acral). “Head and neck” does not establish a facial site. Other or unspecified sites are reported separately. Pairing requires an accepted pairProvenance row; merely having two images is insufficient. Verification is the recorded confirmationMethod: dataset labels are never promoted to histopathology. A histopathology method recorded from dataset metadata still does not imply access to a report or slide.

## Counts per diagnosis

| Recorded diagnosis group | diseaseId | Cases | Pole | Same-lesion pairs | Recorded histopathology |
| --- | --- | --- | --- | --- | --- |
| Cutaneous Melanoma | cutaneous-melanoma | 50 | malignant | 18 | 37 |
| Basal Cell Carcinoma | basal-cell-carcinoma | 21 | malignant | 15 | 16 |
| Melanocytic nevus | melanocytic-nevus | 21 | benign | 17 | 18 |
| Acral Melanoma | acral-melanoma | 13 | malignant | 10 | 11 |
| Seborrheic keratosis | seborrheic-keratosis | 12 | benign | 6 | 9 |
| Cutaneous Squamous Cell Carcinoma | cutaneous-squamous-cell-carcinoma | 10 | malignant | 8 | 9 |
| Dermatofibroma | dermatofibroma | 7 | benign | 6 | 6 |
| Actinic Keratosis | actinic-keratosis | 5 | premalignant | 4 | 4 |
| Tinea Corporis | tinea-corporis | 4 | benign-or-inflammatory | 0 | 1 |
| Cutaneous leishmaniasis | cutaneous-leishmaniasis | 3 | benign-or-inflammatory | 1 | 1 |
| Lentigo Maligna | lentigo-maligna | 3 | malignant | 3 | 3 |
| Lichen planus-like keratosis | lichen-planus-like-keratosis | 3 | benign | 1 | 2 |
| Blue nevus | blue-nevus | 2 | benign | 1 | 1 |
| Bullous Pemphigoid | bullous-pemphigoid | 2 | benign-or-inflammatory | 0 | 2 |
| Cherry angioma | cherry-angioma | 2 | benign | 1 | 0 |
| Herpes Zoster | herpes-zoster | 2 | benign-or-inflammatory | 0 | 0 |
| Kaposi Sarcoma | kaposi-sarcoma | 2 | malignant | 0 | 2 |
| Lichen Planus | lichen-planus | 2 | benign-or-inflammatory | 0 | 1 |
| Plaque Psoriasis | plaque-psoriasis | 2 | benign-or-inflammatory | 1 | 0 |
| Secondary syphilis | secondary-syphilis | 2 | benign-or-inflammatory | 1 | 0 |
| Solar lentigo | solar-lentigo | 2 | benign | 1 | 1 |
| Squamous Cell Carcinoma in Situ | squamous-cell-carcinoma-in-situ | 2 | malignant | 2 | 2 |
| Subungual haemorrhage | subungual-haemorrhage | 2 | benign | 1 | 0 |
| Subungual melanosis | subungual-melanosis | 2 | benign | 2 | 2 |
| Tinea Capitis | tinea-capitis | 2 | benign-or-inflammatory | 1 | 0 |
| Trichoblastoma | trichoblastoma | 2 | benign | 2 | 2 |
| Alopecia Areata | alopecia-areata | 1 | benign-or-inflammatory | 1 | 0 |
| Angiokeratoma | angiokeratoma | 1 | benign | 0 | 0 |
| Contact Dermatitis | contact-dermatitis | 1 | benign-or-inflammatory | 0 | 0 |
| Cutaneous larva migrans | cutaneous-larva-migrans | 1 | benign-or-inflammatory | 1 | 0 |
| Cutaneous Rosai-Dorfman disease | cutaneous-rosai-dorfman-disease | 1 | benign-or-inflammatory | 0 | 1 |
| Darier disease | darier-disease | 1 | benign | 0 | 1 |
| Dermatofibrosarcoma Protuberans | dermatofibrosarcoma-protuberans | 1 | malignant | 0 | 1 |
| Discoid Lupus Erythematosus | discoid-lupus-erythematosus | 1 | benign-or-inflammatory | 0 | 1 |
| Drug reaction with eosinophilia and systemic symptoms (DRESS) | drug-reaction-with-eosinophilia-and-systemic-symptoms | 1 | benign-or-inflammatory | 0 | 1 |
| Eczema herpeticum | eczema-herpeticum | 1 | benign-or-inflammatory | 0 | 0 |
| Erysipelas | erysipelas | 1 | benign-or-inflammatory | 0 | 0 |
| Erythema annulare centrifugum | erythema-annulare-centrifugum | 1 | benign-or-inflammatory | 0 | 1 |
| Erythema migrans | erythema-migrans | 1 | benign-or-inflammatory | 0 | 0 |
| Erythema multiforme | erythema-multiforme | 1 | benign-or-inflammatory | 0 | 1 |
| Perforating granuloma annulare | granuloma-annulare | 1 | benign-or-inflammatory | 1 | 1 |
| Herpes Simplex | herpes-simplex | 1 | benign-or-inflammatory | 0 | 0 |
| Hyperkeratotic hand eczema | hyperkeratotic-hand-eczema | 1 | benign-or-inflammatory | 1 | 1 |
| Ink spot lentigo | ink-spot-lentigo | 1 | benign | 0 | 0 |
| Keratoacanthoma | keratoacanthoma | 1 | uncertain-classification | 0 | 0 |
| Lentigo Maligna Melanoma | lentigo-maligna-melanoma | 1 | malignant | 0 | 0 |
| Lentigo, type not specified | lentigo-unspecified | 1 | benign | 0 | 1 |
| Leukocytoclastic vasculitis | leukocytoclastic-vasculitis | 1 | benign-or-inflammatory | 0 | 1 |
| Lichenoid drug eruption | lichenoid-drug-eruption | 1 | benign-or-inflammatory | 0 | 1 |
| Lymphangioma | lymphangioma | 1 | benign | 0 | 0 |
| Malignant melanocytic matricoma | malignant-melanocytic-matricoma | 1 | malignant | 0 | 1 |
| Mammary Paget disease | mammary-paget-disease | 1 | malignant | 0 | 1 |
| Melanoacanthoma | melanoacanthoma | 1 | benign | 1 | 1 |
| Membranous aplasia cutis congenita | membranous-aplasia-cutis-congenita | 1 | benign | 1 | 0 |
| Necrotizing fasciitis | necrotizing-fasciitis | 1 | benign-or-inflammatory | 0 | 1 |
| Nodular Melanoma | nodular-melanoma | 1 | malignant | 1 | 1 |
| Mycobacterial cellulitis | nontuberculous-mycobacterial-infection | 1 | benign-or-inflammatory | 0 | 1 |
| Oral mucosal melanoma | oral-mucosal-melanoma | 1 | malignant | 0 | 1 |
| Oral squamous papilloma | oral-squamous-papilloma | 1 | benign | 0 | 1 |
| Palmoplantar psoriasis | palmoplantar-psoriasis | 1 | benign-or-inflammatory | 1 | 1 |
| Pemphigus Vulgaris | pemphigus-vulgaris | 1 | benign-or-inflammatory | 0 | 1 |
| Pigmented demodicosis | pigmented-demodicosis | 1 | benign-or-inflammatory | 0 | 1 |
| Pityriasis rosea-like eruption | pityriasis-rosea-like-eruption | 1 | benign-or-inflammatory | 1 | 1 |
| Pityriasis Versicolor | pityriasis-versicolor | 1 | benign-or-inflammatory | 0 | 0 |
| Pyoderma gangrenosum | pyoderma-gangrenosum | 1 | benign-or-inflammatory | 0 | 1 |
| Pyogenic granuloma | pyogenic-granuloma | 1 | benign | 0 | 0 |
| Reticulated acanthoma with sebaceous differentiation | reticulated-acanthoma-with-sebaceous-differentiation | 1 | benign | 0 | 1 |
| Scabies | scabies | 1 | benign-or-inflammatory | 1 | 0 |
| Sebaceous hyperplasia | sebaceous-hyperplasia | 1 | benign | 1 | 0 |
| Spider telangiectasia | spider-telangiectasia | 1 | benign | 0 | 0 |
| Pigmented Spitz nevus | spitz-nevus | 1 | benign | 1 | 1 |
| Subcorneal haemorrhage | subcorneal-haemorrhage | 1 | benign | 1 | 0 |
| Toxic epidermal necrolysis | toxic-epidermal-necrolysis | 1 | benign-or-inflammatory | 0 | 0 |
| Venous leg ulcer | venous-leg-ulcer | 1 | benign-or-inflammatory | 0 | 0 |
| Vitiligo | vitiligo | 1 | benign-or-inflammatory | 1 | 0 |

## Benign, malignant and other poles

| Recorded pole | Cases |
| --- | --- |
| malignant | 107 |
| benign | 69 |
| benign-or-inflammatory | 47 |
| premalignant | 5 |
| uncertain-classification | 1 |
| unknown | 0 |

## Inflammatory and infectious mimics

| Group | Cases | Case IDs |
| --- | --- | --- |
| inflammatory | 19 | case-g30-02, case-d20261224-06, case-i20261224-02, case-i20261224-06, case-i20261224-08, case-i20261224-10, case-i20261224-14, case-i20261224-18, case-m20261224-24, case-e20261225-02, case-e20261225-04, case-e20261225-10, case-e20261225-12, case-e20261225-14, case-e20261225-17, case-e20261225-18, case-e20261225-20, case-p20261225-12, case-p20261225-16 |
| infectious | 23 | case-i20261224-01, case-i20261224-03, case-i20261224-05, case-i20261224-07, case-i20261224-09, case-i20261224-11, case-i20261224-13, case-i20261224-15, case-i20261224-17, case-i20261224-19, case-e20261225-01, case-e20261225-03, case-e20261225-05, case-e20261225-07, case-e20261225-09, case-e20261225-11, case-e20261225-13, case-e20261225-15, case-e20261225-19, case-p20261225-05, case-p20261225-09, case-p20261225-11, case-p20261225-15 |

## Special sites

| Explicit site group | Cases | With dermoscopy | Same-lesion pairs | Recorded histopathology |
| --- | --- | --- | --- | --- |
| acral | 23 | 17 | 17 | 17 |
| nail | 11 | 9 | 9 | 7 |
| face | 18 | 16 | 14 | 16 |
| ear | 1 | 0 | 0 | 0 |
| scalp | 8 | 7 | 6 | 4 |
| unknown | 31 | 16 | 2 | 5 |
| not-special | 137 | 95 | 68 | 108 |

## Verification type

| Recorded method | Cases | Same-lesion pairs |
| --- | --- | --- |
| histopathology | 157 | 99 |
| source_dataset_diagnosis | 21 | 1 |
| expert_diagnosis | 9 | 1 |
| clinical_diagnosis | 28 | 13 |
| laboratory_test | 14 | 2 |
| other | 0 | 0 |

Histopathology source detail (when explicitly recorded):

| Source field | Cases |
| --- | --- |
| article_methods | 15 |
| case_text | 50 |
| dataset_metadata | 82 |
| figure_caption | 9 |
| not separately specified | 1 |

## Explicitly equivocal pairs

6 pair rows explicitly say `dermoscopy_remains_equivocal`. Missing informationGain is not treated as either equivocal or discriminating.

| Case | Provenance | Recorded limitation |
| --- | --- | --- |
| case-g24-01 | source_documented_pair | Educational label only. The circular field shows the faint brown area again and does not add a structure clear enough to name. Not a validated metric and not a probability. |
| case-g24-02 | source_documented_pair | Educational label only. The circular field shows pink and brown again and does not add a structure clear enough to name. Not a validated metric and not a probability. |
| case-b20261203-02 | same_lesion_confirmed | A single vessel shape or pigment structure does not settle this comparison. Not a validated metric. |
| case-b20261203-03 | same_lesion_confirmed | A single vessel shape or pigment structure does not settle this comparison. Not a validated metric. |
| case-b20261203-04 | same_lesion_confirmed | A single vessel shape or pigment structure does not settle this comparison. Not a validated metric. |
| case-b20261203-05 | same_lesion_confirmed | A single vessel shape or pigment structure does not settle this comparison. Not a validated metric. |

Separately, 78 of 106 between-case comparisons have no recorded single discriminator. This is a documentation limit, not a finding of equivalence or evidence of benignity.

| Comparison | Case A | Case B | Single discriminator recorded? |
| --- | --- | --- | --- |
| cmp-hiba-20261203-01 | case-b20261203-06 | case-b20261203-18 | No |
| cmp-hiba-20261203-02 | case-b20261203-07 | case-b20261203-09 | No |
| cmp-hiba-20261203-03 | case-b20261203-08 | case-b20261203-11 | No |
| cmp-hiba-20261203-04 | case-b20261203-10 | case-b20261203-12 | No |
| cmp-hiba-20261203-05 | case-b20261203-13 | case-b20261203-09 | No |
| cmp-hiba-20261203-06 | case-b20261203-14 | case-b20261203-21 | No |
| cmp-hiba-20261203-07 | case-b20261203-15 | case-b20261203-20 | No |
| cmp-hiba-20261203-08 | case-b20261203-16 | case-b20261203-19 | No |
| cmp-hiba-20261203-09 | case-b20261203-17 | case-b20261203-18 | No |
| cmp-hiba-20261203-10 | case-b20261203-22 | case-b20261203-08 | No |
| cmp-nail-fold-matrix-nevus | case-b20261203-01 | case-g27-05 | No |
| cmp-nasal-bcc-trichoblastoma | case-b20261203-02 | case-b20261203-03 | No |
| cmp-lid-bcc-trichoblastoma | case-b20261203-04 | case-b20261203-05 | No |
| cmp-invasive-scc-bowen-erosion | case-g33-01 | case-g32-01 | Yes |
| cmp-invasive-scc-pak-surface | case-g33-01 | case-g30-01 | Yes |
| cmp-bowen-lplk-crust | case-g32-01 | case-g30-02 | Yes |
| cmp-nevus-dark-papule | case-g21-01 | case-g18-08 | No |
| cmp-sk-color | case-g21-02 | case-g18-03 | Yes |
| cmp-sk-border | case-g21-02 | case-g18-02 | Yes |
| cmp-sk-dermoscopy | case-g21-03 | case-g18-03 | Yes |
| cmp-lentigo-broad-patch | case-g21-04 | case-g18-04 | Yes |
| cmp-lmm-lentigo | case-g21-07 | case-g21-04 | Yes |
| cmp-angioma-bcc | case-g21-05 | case-g18-15 | Yes |
| cmp-blue-melanoma | case-g21-06 | case-g18-07 | Yes |
| cmp-sebaceous-bcc | case-g21-08 | case-g18-15 | Yes |
| cmp-nail-color | case-g22-01 | case-g18-12 | Yes |
| cmp-g24-face-mark | case-g24-01 | case-g21-07 | Yes |
| cmp-g24-back-color | case-g24-02 | case-g21-02 | Yes |
| cmp-g25-network | case-g25-02 | case-g25-01 | No |
| cmp-g25-pink-vessels | case-g25-03 | case-bcc-nodular-dermoscopy | Yes |
| cmp-g25-face | case-g25-06 | case-g25-05 | Yes |
| cmp-g30-pak-lm | case-g30-01 | case-g25-05 | Yes |
| cmp-g26-heel | case-g26-02 | case-g26-01 | Yes |
| cmp-g26-fibrillar | case-g26-02 | case-g26-03 | Yes |
| cmp-g26-ridge | case-g26-02 | case-g25-04 | Yes |
| cmp-g26-blood | case-g26-04 | case-g26-01 | Yes |
| cmp-g26-nail-broad | case-g26-06 | case-g26-07 | Yes |
| cmp-g26-nail-narrow | case-g26-05 | case-g26-07 | Yes |
| cmp-g27-furrow-ridge-same-study | case-g27-02 | case-g25-04 | Yes |
| cmp-g27-furrow-ridge-histology | case-g27-01 | case-g27-03 | Yes |
| cmp-g27-furrow-both-poles | case-g27-01 | case-g27-04 | Yes |
| cmp-g27-nail-adult-regular-irregular | case-g27-05 | case-g26-07 | Yes |
| cmp-g27-nail-age-context | case-g27-05 | case-g26-06 | No |
| cmp-g27-nail-blood-melanocytic | case-g27-06 | case-g26-07 | Yes |
| cmp-x20261203-01 | case-x20261203-01 | case-x20261203-06 | No |
| cmp-x20261203-02 | case-x20261203-02 | case-x20261203-10 | No |
| cmp-x20261203-03 | case-x20261203-03 | case-x20261203-04 | No |
| cmp-x20261203-04 | case-x20261203-05 | case-x20261203-09 | No |
| cmp-x20261203-05 | case-x20261203-07 | case-x20261203-08 | No |
| cmp-s20261204-01 | case-s20261204-01 | case-s20261204-02 | No |
| cmp-s20261204-02 | case-s20261204-03 | case-s20261204-04 | No |
| cmp-s20261204-03 | case-s20261204-05 | case-s20261204-06 | No |
| cmp-d20261224-01 | case-d20261224-01 | case-d20261224-02 | No |
| cmp-d20261224-02 | case-d20261224-03 | case-d20261224-04 | No |
| cmp-d20261224-03 | case-d20261224-05 | case-d20261224-06 | No |
| cmp-d20261224-04 | case-d20261224-07 | case-d20261224-08 | No |
| cmp-d20261224-05 | case-d20261224-09 | case-d20261224-10 | No |
| cmp-d20261224-06 | case-d20261224-11 | case-d20261224-12 | No |
| cmp-d20261224-07 | case-d20261224-13 | case-d20261224-14 | No |
| cmp-d20261224-08 | case-d20261224-15 | case-d20261224-16 | No |
| cmp-d20261224-09 | case-d20261224-17 | case-d20261224-18 | No |
| cmp-d20261224-10 | case-d20261224-19 | case-d20261224-20 | No |
| cmp-d20261224-11 | case-d20261224-21 | case-d20261224-22 | No |
| cmp-d20261224-12 | case-d20261224-23 | case-d20261224-24 | No |
| cmp-d20261224-13 | case-d20261224-25 | case-d20261224-26 | No |
| cmp-d20261224-14 | case-d20261224-27 | case-d20261224-28 | No |
| cmp-i20261224-01 | case-i20261224-01 | case-i20261224-02 | No |
| cmp-i20261224-02 | case-i20261224-03 | case-i20261224-04 | No |
| cmp-i20261224-03 | case-i20261224-05 | case-i20261224-06 | No |
| cmp-i20261224-04 | case-i20261224-07 | case-i20261224-08 | No |
| cmp-i20261224-05 | case-i20261224-09 | case-i20261224-10 | No |
| cmp-i20261224-06 | case-i20261224-11 | case-i20261224-12 | No |
| cmp-i20261224-07 | case-i20261224-13 | case-i20261224-14 | No |
| cmp-i20261224-08 | case-i20261224-15 | case-i20261224-16 | No |
| cmp-i20261224-09 | case-i20261224-17 | case-i20261224-18 | No |
| cmp-i20261224-10 | case-i20261224-19 | case-i20261224-20 | No |
| cmp-m20261224-01 | case-m20261224-01 | case-m20261224-02 | No |
| cmp-m20261224-02 | case-m20261224-03 | case-m20261224-04 | No |
| cmp-m20261224-03 | case-m20261224-05 | case-m20261224-06 | No |
| cmp-m20261224-04 | case-m20261224-07 | case-m20261224-08 | No |
| cmp-m20261224-05 | case-m20261224-09 | case-m20261224-10 | No |
| cmp-m20261224-06 | case-m20261224-11 | case-m20261224-12 | No |
| cmp-m20261224-07 | case-m20261224-13 | case-m20261224-14 | No |
| cmp-m20261224-08 | case-m20261224-15 | case-m20261224-16 | No |
| cmp-m20261224-09 | case-m20261224-17 | case-m20261224-18 | No |
| cmp-m20261224-10 | case-m20261224-19 | case-m20261224-20 | No |
| cmp-m20261224-11 | case-m20261224-21 | case-m20261224-22 | No |
| cmp-m20261224-12 | case-m20261224-23 | case-m20261224-24 | No |
| cmp-e20261225-01 | case-e20261225-01 | case-e20261225-02 | No |
| cmp-e20261225-02 | case-e20261225-03 | case-e20261225-04 | No |
| cmp-e20261225-03 | case-e20261225-05 | case-e20261225-06 | No |
| cmp-e20261225-04 | case-e20261225-07 | case-e20261225-08 | No |
| cmp-e20261225-05 | case-e20261225-09 | case-e20261225-10 | No |
| cmp-e20261225-06 | case-e20261225-11 | case-e20261225-12 | No |
| cmp-e20261225-07 | case-e20261225-13 | case-e20261225-14 | No |
| cmp-e20261225-08 | case-e20261225-15 | case-e20261225-16 | No |
| cmp-e20261225-09 | case-e20261225-17 | case-e20261225-18 | No |
| cmp-e20261225-10 | case-e20261225-19 | case-e20261225-20 | No |
| cmp-p20261225-01 | case-p20261225-01 | case-p20261225-02 | No |
| cmp-p20261225-02 | case-p20261225-03 | case-p20261225-04 | No |
| cmp-p20261225-03 | case-p20261225-05 | case-p20261225-06 | No |
| cmp-p20261225-04 | case-p20261225-07 | case-p20261225-08 | No |
| cmp-p20261225-05 | case-p20261225-09 | case-p20261225-10 | No |
| cmp-p20261225-06 | case-p20261225-11 | case-p20261225-12 | No |
| cmp-p20261225-07 | case-p20261225-13 | case-p20261225-14 | No |
| cmp-p20261225-08 | case-p20261225-15 | case-p20261225-16 | No |

## Biggest gaps to consider next

- Inflammatory/infectious mimics: 19 inflammatory-mimic cases and 23 infectious cases; expand source-verified mimics before adding more near-duplicate melanoma images.
- Balance: 68 melanoma-spectrum cases versus 69 explicitly benign teaching cases and 47 benign-or-inflammatory condition cases. This is case-library balance, not a clinical frequency estimate.
- Special-site depth: acral 23, nail 11, face 18; assess independent benign/malignant contrasts at these sites and preserve uncertain or missing site metadata. A source simply saying head/neck cannot fill a facial gap.
- Underrepresented recorded diagnoses (at most two cases): Alopecia Areata (1); Angiokeratoma (1); Contact Dermatitis (1); Cutaneous larva migrans (1); Cutaneous Rosai-Dorfman disease (1); Darier disease (1); Dermatofibrosarcoma Protuberans (1); Discoid Lupus Erythematosus (1); Drug reaction with eosinophilia and systemic symptoms (DRESS) (1); Eczema herpeticum (1); Erysipelas (1); Erythema annulare centrifugum (1); Erythema migrans (1); Erythema multiforme (1); Perforating granuloma annulare (1); Herpes Simplex (1); Hyperkeratotic hand eczema (1); Ink spot lentigo (1); Keratoacanthoma (1); Lentigo Maligna Melanoma (1); Lentigo, type not specified (1); Leukocytoclastic vasculitis (1); Lichenoid drug eruption (1); Lymphangioma (1); Malignant melanocytic matricoma (1); Mammary Paget disease (1); Melanoacanthoma (1); Membranous aplasia cutis congenita (1); Necrotizing fasciitis (1); Nodular Melanoma (1); Mycobacterial cellulitis (1); Oral mucosal melanoma (1); Oral squamous papilloma (1); Palmoplantar psoriasis (1); Pemphigus Vulgaris (1); Pigmented demodicosis (1); Pityriasis rosea-like eruption (1); Pityriasis Versicolor (1); Pyoderma gangrenosum (1); Pyogenic granuloma (1); Reticulated acanthoma with sebaceous differentiation (1); Scabies (1); Sebaceous hyperplasia (1); Spider telangiectasia (1); Pigmented Spitz nevus (1); Subcorneal haemorrhage (1); Toxic epidermal necrolysis (1); Venous leg ulcer (1); Vitiligo (1); Blue nevus (2); Bullous Pemphigoid (2); Cherry angioma (2); Herpes Zoster (2); Kaposi Sarcoma (2); Lichen Planus (2); Plaque Psoriasis (2); Secondary syphilis (2); Solar lentigo (2); Squamous Cell Carcinoma in Situ (2); Subungual haemorrhage (2); Subungual melanosis (2); Tinea Capitis (2); Trichoblastoma (2). Additional independent cases may be more useful than repeating a source cohort.
- Equivocal examples: only 6 same-lesion pairs explicitly record that dermoscopy remains equivocal. Seek auditable paired examples whose limitations are documented, without inventing distinguishing findings.
- Verification depth: 28 clinical-only labels and 21 dataset-diagnosis labels remain separate from 157 recorded histopathology methods. Strengthen provenance only when the source explicitly supports it.

These are editorial priorities for owner review, not acquisition authorization or an arbitrary priority score. Every proposed addition must meet the value gate, compatible licensing and same-lesion provenance rules and remain review required. No new cases were added.

## Condition records without a case

Reference-guide coverage is not case coverage. The following 35 condition records currently have no case; not every monograph necessarily warrants a dermoscopy case.

| Condition | diseaseId |
| --- | --- |
| Acne Vulgaris | acne-vulgaris |
| Actinic Cheilitis | actinic-cheilitis |
| Androgenetic Alopecia | androgenetic-alopecia |
| Atopic Dermatitis | atopic-dermatitis |
| Atypical Fibroxanthoma | atypical-fibroxanthoma |
| Bacterial Folliculitis | bacterial-folliculitis |
| Chronic Paronychia | chronic-paronychia |
| Chronic Urticaria | chronic-urticaria |
| Cutaneous Angiosarcoma | cutaneous-angiosarcoma |
| Cutaneous Candidiasis | cutaneous-candidiasis |
| Cutaneous Warts | cutaneous-warts |
| Dermatitis Herpetiformis | dermatitis-herpetiformis |
| Dermatomyositis | dermatomyositis |
| Desmoplastic Melanoma | desmoplastic-melanoma |
| Eccrine Porocarcinoma | eccrine-porocarcinoma |
| Erythrasma | erythrasma |
| Extramammary Paget Disease | extramammary-paget-disease |
| Impetigo | impetigo |
| Merkel Cell Carcinoma | merkel-cell-carcinoma |
| Microcystic Adnexal Carcinoma | microcystic-adnexal-carcinoma |
| Molluscum Contagiosum | molluscum-contagiosum |
| Mucous Membrane Pemphigoid | mucous-membrane-pemphigoid |
| Mycosis Fungoides | mycosis-fungoides |
| Nail Lichen Planus | nail-lichen-planus |
| Nail Psoriasis | nail-psoriasis |
| Onychomycosis | onychomycosis |
| Pleomorphic Dermal Sarcoma | pleomorphic-dermal-sarcoma |
| Porokeratosis | porokeratosis |
| Primary Cutaneous Anaplastic Large-Cell Lymphoma | primary-cutaneous-anaplastic-large-cell-lymphoma |
| Rosacea | rosacea |
| Sebaceous Carcinoma | sebaceous-carcinoma |
| Seborrheic Dermatitis | seborrheic-dermatitis |
| Sézary Syndrome | sezary-syndrome |
| Tinea Cruris | tinea-cruris |
| Tinea Pedis | tinea-pedis |
