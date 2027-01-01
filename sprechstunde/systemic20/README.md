# Systemic disease visits · sim-871 to sim-890

Twenty complete V2 visits in German, Turkish and English on skin signs of systemic disease. All of them carry the status `clinician review required`. Nothing here is registered in the waiting room, no clinician has approved a case, and no picture is stored in this folder.

| ID | Diagnosis at the end | Teaching decision | Level |
| --- | --- | --- | --- |
| 871 | Discoid lupus | Biopsy and treat the active edge before hair is lost for good | resident |
| 872 | Amyopathic dermatomyositis, anti-MDA5 | Normal muscle enzymes, short of breath: admit today | advanced |
| 873 | Systemic sclerosis with renal crisis | Lower prednisolone, measure blood pressure at home, start an ACE inhibitor in the crisis | advanced |
| 874 | Scleromyxoedema | Ask for mucin and immunofixation, recognise the brain warning signs | advanced |
| 875 | Relapsing polychondritis | The spared ear lobe, then the airway | resident |
| 876 | Linear IgA dermatosis after vancomycin | Read the drug chart by date, stop the right antibiotic | advanced |
| 877 | Mucous membrane pemphigoid | Sample beside the lesion for immunofluorescence, eye clinic within days | advanced |
| 878 | Peristomal pyoderma gangrenosum | Cancel the surgery | resident |
| 879 | Behçet syndrome | Not herpes, and a red eye is seen today | resident |
| 880 | Generalised pustular psoriasis | Flare after stopping prednisolone, admit | resident |
| 881 | Necrolytic migratory erythema | The name comes at the second visit, then the pancreas | advanced |
| 882 | Zinc deficiency of a preterm infant | Keep breastfeeding, give the infant zinc | resident |
| 883 | Eruptive xanthomas | Same-day triglycerides before pancreatitis | foundation |
| 884 | Systemic amyloidosis | Sample, then type the amyloid before treatment | advanced |
| 885 | Fabry disease in a woman | A normal enzyme does not exclude it | resident |
| 886 | Mastocytosis with wasp anaphylaxis | Two adrenaline pens before anything else | resident |
| 887 | Acquired ichthyosis, Hodgkin lymphoma | New fish scales at 42, whole node, no prednisolone | resident |
| 888 | Livedoid vasculopathy | A plug and not an inflammation | resident |
| 889 | Antiphospholipid syndrome | A laser request that ends in the stroke unit | advanced |
| 890 | Schnitzler syndrome | Leave the diagnosis open at the first visit | advanced |

## Topics left out

The 87 existing visits were checked first. Subacute cutaneous lupus, lupus tumidus, Sweet syndrome, dermatitis herpetiformis, epidermolysis bullosa acquisita, pityriasis rubra pilaris, Wells syndrome and cutaneous polyarteritis nodosa were left out because the same disease, the same mimic or the same decision is already taught there or in this package. Degos disease, chilblain lupus, POEMS syndrome, scleredema and cryoglobulinaemic vasculitis appear at most as a comparison because the evidence for a decision was thinner.

## Files

| File | Content |
| --- | --- |
| `sim-871.mjs` to `sim-890.mjs` | One visit per file |
| `publications.mjs`, `source-sections.json`, `check-sources.mjs` | Source register, article headings, check of every cited place |
| `EVIDENCE.md`, `evidence.mjs` | Evidence map, generated |
| `spoilers.mjs` | Words that may not appear before the discussion |
| `physician-review-queue.md` | Questions for the clinician, most dangerous first (Turkish) |
| `images/candidates.json`, `images/README.md` | Picture candidates without the pictures, gaps and rejections |
| `INTEGRATION.md` | What an integrator has to change outside this folder |
| `visits.test.mjs` | `node --test sprechstunde/systemic20/visits.test.mjs` |

Passing tests show structure, leakage, language parity and source mapping. They do not show that the medicine is right.
