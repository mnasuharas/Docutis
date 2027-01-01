# Clinical hardening V3

Date: 2027-01-01. Editorial pass with AI support, **not a clinical approval**. All 205 visits keep "clinician review required". No visit, option or scene id was removed.

Numbers are generated and stored with the changed places in [clinical-hardening-v3.json](clinical-hardening-v3.json). Both columns use the same rule: a source is expired by date, or when its own version text says so. The older rule missed expired guidelines without an exact date, so the start values are higher than in earlier notes.

| | Start (`0dffca1`) | End |
|---|---|---|
| Visits read in full | | 205 |
| Visits changed (grades, wording or sources) | | 128 |
| Grades changed, of these raised to unsafe | | 186, 131 |
| Statements resting only on expired or abstract-only sources | 639 in 48 visits | 563 in 43 visits |
| of these abstract only | 246 | 196 |
| Medication or safety fields among them | 1 | 0 |
| Links to abstract-only sources | 68 in 32 visits | 52 in 27 visits |
| Links to expired sources | 43 in 38 visits | 47 in 41 visits |
| Statements without a source, marked as interpretation or open | 2294 | 2290 |

Links to expired sources went up because three expired German guidelines were now read in full and added next to an abstract or a foreign source. They stay visible as expired. From 2027-01-11 the laser guideline (013-095) joins them.

"Read in full" means the whole text of a visit was read against general dermatological knowledge. Only statements that looked wrong, risky or weakly sourced were checked against the source again. The other citations were not reopened in this pass.

## Most important corrections

| Visit | Problem | Now | Source |
|---|---|---|---|
| 010, 876 | Stopping the wrong drug, or only one of several suspects, counted as incomplete | Unsafe | Visit sources |
| 808, 896, 877, 879 | Waiting with a threatened eye counted as incomplete | Unsafe | Visit sources |
| 714, 755, 872, 880, 889, 891, 898 | Outpatient waiting in an emergency counted as incomplete | Unsafe | 891: PMC13406476, PMC7893616 |
| 011, 744, 810, 812, 851, 853, 854, 867, 887 | Photo or ultrasound in months for a suspected malignancy | Unsafe | 032-024OL, ESMO 2024 |
| 759, 921 | Isotretinoin today without contraception, isotretinoin together with doxycycline | Unsafe | Product information |
| 705, 714 | Pemphigoid and pemphigus on an older version | 2026 guideline: clobetasol plus a systemic drug from 10 % skin, doses and vaccines updated | 013-071, version 3.0 |
| 709 | Vitiligo from abstracts | 2026 guideline in full text | 013-093, version 2.0 |
| 011 | Apixaban advice from the 2014 guideline | 2021 text: continue or leave out one tablet | 013-085, p. 15 to 18 |
| 762, 871 | Hydroxychloroquine 6.5 mg/kg as the German limit | 5 mg/kg actual weight | 060-008, p. 89 |
| 939 | Sacubitril/valsartan after ACE inhibitor angioedema not mentioned | Contraindication named | Product information |
| 717 | Negative fungal culture after lacquer taken as proof | False negative explained, repeat after a break or PCR | 013-003 |

Downgrades are as deliberate: 29 options without foreseeable harm are no longer called unsafe.

## Important sources without full text

- European guidelines: syphilis 2020, adult IgA vasculitis, DFSP 2024, mycosis fungoides 2023, early nail melanoma.
- German S1 guidelines: atypical fibroxanthoma 2026, sebaceous carcinoma, micrographic surgery. German review on surgery in pregnancy.
- Older dermoscopy papers in 851 to 864.

No open copy was found for those searched, or the host is not reachable from this environment. Nothing beyond the abstract is claimed.

Expired without a replacement found on 2027-01-01: 013-002, 013-023, 013-038, 013-052, 013-060, 013-065, 013-085, 013-091, 032-024OL, 032-026, 082-006, 007-100OL. The AWMF register pages themselves could not be read, so a newer version cannot be excluded.

## Remaining risks

- 2290 statements are clinical interpretation without a citation. They are marked, not proven.
- 563 statements still rest on expired or abstract-only sources.
- A grade is a judgement. The change of 186 grades needs a second clinical look, first of all the 131 raised to unsafe.
- Doses in rare and inpatient situations are orientation and are decided by the treating centre.

## Chosen by the product owner on 2027-01-01, not a formal approval

1. **705**, pemphigoid at 81 with HbA1c 8.1 %: clobetasol by a care service plus doxycycline 200 mg off label stays `supported`. Clobetasol alone, prednisolone 0.5 mg/kg and doxycycline alone stay `alternative`. The guideline also supports prednisolone as the usual systemic drug.
2. **870** d01.a03, resuming aspirin alone and leaving out clopidogrel until after the operation, seven weeks after a stent, stays `unsafe`.
3. **914** d05.a02, only watching a bleeding, hardened papule, stays `unsafe`.

All three visits keep "clinician review required".

The earlier owner decisions on 718, 802, 822, 864, 870, 886, 914 and 944 were otherwise left as they are.
