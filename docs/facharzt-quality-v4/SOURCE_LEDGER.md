# Source verification ledger

Readable view of `verification-ledger.json`. Access date for all entries: 2026-12-30.

Pages were read through a text extraction service that returned quoted passages. Page numbers appear only where the extract contained them. A source marked "passages read" supports the claim behind the correct answer. Explanations of wrong options, learning points and pitfalls partly rest on general textbook knowledge.

| | Passage compared | Partial |
| --- | ---: | ---: |
| Replacements | 140 | 2 |
| New drafts | 20 | 1 |

15 items were completed in round v4.1: `bp-check-ag-healing-morph`, `pv-check-plane`, `bcc-pathway`, `bcc-scar`, `scc-check-dermal`, `scc-check-bowen`, `ak-check-transplant`, `seb-check-scalp`, `mel-check-duet-node-first-immunotherapy`, `mel-check-duet-clear-node-ultrasound`, `dfsp-check-duet-undermining-growth`, `mcc-check-duet-after-clear-excision`, `fifth-check-adult`, `ich-check-ag-xli-vs-iv-dx`, `qv4-pct-tx`.

## Explanation sets for unchanged questions

The 292 sets keep the references of the live questions. `explanation-verification.json` records every one. Answers and wrong options are counted apart.

| Round | Claims | Found in a source | Partly | Clinical knowledge only | Source not reopened | Abstract |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| v4, 65 sets | answers (65) | 61 | 2 | 1 | 1 | 0 |
| v4, 65 sets | wrong options (130) | 48 | 9 | 73 | 0 | 0 |
| v4.1, 227 sets | answers (227) | 216 | 0 | 0 | 4 | 7 |
| v4.1, 227 sets | wrong options (454) | not counted singly | | | | |

"Clinical knowledge only" does not mean wrong. It means that no passage in the sources read states it, so a physician should look at it.

## Conflicts and corrections

| Question | Finding |
| --- | --- |
| `ad-check-ag-pregnancy-systemic` | Correction candidate cleared. The S3 guideline 2026 still names ciclosporin first in pregnancy (off-label) and advises against dupilumab, JAK inhibitors and methotrexate. Answer unchanged. |
| `bk-check-ag-unterlassungszwang-counsel` | Live German explanation cites § 9 Abs. 8 SGB VII for the duty to take part in prevention. The statute places it in Abs. 4. Answer unchanged. |
| `pso-check-ag-biologic-goals` | Live text accepts PASI 50–75 with DLQI up to 5. The guideline text read names PASI 75 as minimum and PASI 90 or PASI below 2 as goal. Answer changed in scope. |
| `em-check-targets` | Live text says evolution over about two days. One source confirms that targets form over 48 hours, another that each lesion stays for at least seven days. The proposal asks about the feature that separates them from wheals. |
| `ros-check-ag-erythema-vasoconstrictor-tx` | Live answer lists oxymetazoline beside brimonidine. Oxymetazoline has no approval in Germany and is off-label there. |
| `mel-check-duet-node-first-immunotherapy` | Guideline recommendation without a matching EU approval: neither Keytruda nor Opdivo lists neoadjuvant melanoma treatment. |
| `mel-check-duet-thin-tumour-imaging` | German S3 text: no cross-sectional imaging up to stage IIB without symptoms. European update recommends imaging in stages IIB and IIC. |
| `mel-check-duet-clear-node-ultrasound` | Sentinel node threshold differs: German 1.0 mm (0.75 mm with risk factors), European 0.8 mm with risk factors. |
| `dfsp-check-duet-undermining-growth` | Margins if micrographic surgery is not available: German S1 1–2 cm, European update 2–3 cm. |
| `mcc-check-duet-after-clear-excision` | Omission in low-risk tumours is discussed abroad. The German S2k guideline currently advises against it. The stem names risk factors. |
| `pv-check-ag-pdai-severity-class` | German S2k 2026 uses 15 as cut-off, EADV uses 15 and 45. The stem names the German guideline. |
| `scc-check-duet-low-risk-margin` | EADO 2026: 4–6 mm for low risk, 6–10 mm for high risk. |
| `ak-check-duet-transplant-field` | EDF: PDT, 5-FU and diclofenac grade B, imiquimod grade C in immunosuppressed patients. |
| `tss-check-peeling` | Sources give 3–7 days and one to two weeks for desquamation. |
| `qv4-gc-test-of-cure` | Dose and azithromycin combination under revision in Germany, therefore not asked. |
| `qv4-ih-periocular` | German guideline expired; propranolol remains the licensed first choice in the source read. |
| `qv4-urt-updosing` | Fourfold dose is off-label. Guideline validity expired in January 2025. |
| `pso-check-ag-mtx-folic-route` | One guideline schedule. Other schedules are in use. |
| `patch-check-ag-allergic-vs-irritant-dx` | Two plus requires papules and vesicles under the DKG scoring. |

## Incomplete verification

| Question | Reason |
| --- | --- |
| `mel-check-duet-specific-structure` | Abstract only (specificity 97.3%). Sensitivity of pseudopods not read at source |
| `nlp-check-ag-isolated-dd-clinical` | Consensus supports biopsy at a site chosen by the clinical findings. That thin, ridged plates point to the matrix is textbook knowledge |
| `qv4-gc-test-of-cure` | Lecture slides of 2025 call the test of cure necessary. The revised German guideline was not available |

## Sources

| Key | Source | Section or passage | Type | Read | Limitation |
| --- | --- | --- | --- | --- | --- |
| `acne` | [MSD Professional · Acne Vulgaris](https://www.msdmanuals.com/professional/dermatologic-disorders/acne-and-related-disorders/acne-vulgaris) | Pathophysiology, lesion types, endocrine testing, steroid acne | secondary | passages read | secondary reference, not a guideline |
| `ad` | [AFP · Atopic Dermatitis: Diagnosis and Treatment (2020)](https://www.aafp.org/afp/2020/0515/p590) | Colonisation, proactive tacrolimus, differential diagnosis | secondary | passages read | secondary reference, not a guideline |
| `afpHair` | [Am Fam Physician · Hair Loss: Common Causes and Treatment](https://www.aafp.org/pubs/afp/issues/2017/0915/p371.html) | Anagen effluvium | secondary | passages read | secondary reference, not a guideline |
| `afpNail` | [Am Fam Physician · Evaluation of Nail Abnormalities](https://www.aafp.org/pubs/afp/issues/2012/0415/p779.html) | Koilonychia in infants, chronic paronychia | secondary | passages read | secondary reference, not a guideline |
| `afpRash` | [Am Fam Physician · The Generalized Rash: Part I. Differential Diagnosis](https://www.aafp.org/pubs/afp/issues/2010/0315/p726.html) | Tables 1 to 4 | secondary | passages read | secondary reference, not a guideline |
| `afpTinea` | [Am Fam Physician · Diagnosis and Management of Tinea Infections](https://www.aafp.org/pubs/afp/issues/2014/1115/p702.html) | Steroid effect, one hand two feet, kerion, scrotum, Wood lamp | secondary | passages read | secondary reference, not a guideline; does not state the active border as sampling site |
| `ag352AadBpo` | [AAD • Acne guidelines, antibiotic stewardship](https://www.aad.org/news/updated-guidelines-acne-management) |  | guideline | not read again | Not re-read; German S2k 2026 is the main source |
| `ag352AcneFulm` | [StatPearls · Acne Fulminans (Saleh & Zito, updated 2025-01-19)](https://www.ncbi.nlm.nih.gov/books/NBK459326/) |  | secondary | not read again | German S2k 2026 is the main source |
| `ag352AdS3` | [AWMF 013-027 · S3-Leitlinie Atopische Dermatitis (Update Systemtherapie & Schwangerschaft, Werfel et al., Allergol Select 2026)](https://pmc.ncbi.nlm.nih.gov/articles/PMC13276969/) | Systemic therapy recommendations, pregnancy table, treat-to-target section | guideline | passages read | Ciclosporin and the JAK/MTX statements in pregnancy describe off-label use |
| `ag352AfTable` | [Eur J Dermatol • Management of acne fulminans, supplementary table 1](https://stm.cairn.info/article/EJD_294_0438/pdf?lang=en#page=4) | Address failed on the access date | secondary | not read again | German S2k 2026 is the main source |
| `ag352BadRos` | [BAD • Rosacea 2021, recommendation R9](https://academic.oup.com/bjd/article/185/4/725/6599936) | Recommendations R9 and R10 | guideline | passages read | UK guideline |
| `ag352Bim` | [EMA • Bimzelx, infections (4.4 and 4.8)](https://www.ema.europa.eu/en/documents/product-information/bimzelx-epar-product-information_en.pdf) | SmPC section 4.8, infections | regulatory | passages read | Final part of the document not read |
| `ag352Bk5101` | [Der Hautarzt · Das Hautarztverfahren nach Aufhebung des Unterlassungszwangs im Berufskrankheitenrecht (Elsner, 2021)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8169502/) | Abolition of the job-cessation requirement | secondary | passages read | The article prints paragraph 8 for the duty to cooperate; the statute places it in paragraph 4 |
| `ag352BpEadv` | [EADV · Updated S2k guidelines for the management of bullous pemphigoid (Borradori et al., JEADV 2022)](https://pubmed.ncbi.nlm.nih.gov/35766904/) | Abstract | guideline | abstract only | Abstract only |
| `ag352DhRev` | [American Journal of Clinical Dermatology · Dermatitis Herpetiformis: An Update on Diagnosis and Management (Reunala et al., 2021)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8068693/) | Biopsy site, serology, linear IgA | secondary | passages read |  |
| `ag352EbClass` | [Anais Brasileiros de Dermatologia · Inherited epidermolysis bullosa: 2020 international consensus reclassification review (Mariath et al., 2020)](https://pmc.ncbi.nlm.nih.gov/articles/PMC7563003/) | Major types by cleavage plane; severe RDEB | consensus | passages read |  |
| `ag352EmaRet` | [EMA · Retinoid-containing medicinal products Article 31 referral (Pregnancy Prevention Programme & neuropsychiatric warning)](https://www.ema.europa.eu/en/medicines/human/referrals/retinoid-containing-medicinal-products) | Pregnancy prevention measures for oral and topical retinoids | regulatory | passages read |  |
| `ag352HandS2k` | [AWMF 013-053 · S2k-Leitlinie Diagnostik, Prävention und Therapie des Handekzems (2023)](https://register.awmf.org/de/leitlinien/detail/013-053) | Register entry | guideline | passages read |  |
| `ag352HsS2k` | [AWMF 013-012 · S2k-Leitlinie Therapie der Hidradenitis suppurativa / Acne inversa, Version 6.0 (2024)](https://www.awmf.org/aktuelles/awmf-aktuell/therapie-der-hidradenitis-suppurativa-/-acne-inversa) | Diagnosis, comorbidity and follow-up; IHS4 formula | guideline | passages read |  |
| `ag352IchGuide` | [Clinical, Cosmetic and Investigational Dermatology · Congenital Ichthyosis: A Practical Clinical Guide (2023)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10503504/) | Table 1: newborn management | consensus | passages read |  |
| `ag352LpRev` | [Frontiers in Medicine · Lichen Planus: clinical, nail, and European S1 guideline management review (Boch et al., 2021)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8591129/) | Drug eruption, mucosa, nail disease and treatment | secondary | passages read | No nail-specific biopsy technique described |
| `ag352Melasma` | [Journal of Cosmetic Dermatology · Melasma Management: A Comprehensive Review of Treatment Strategies (Kania et al., 2024)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11845932/) | Visible light and iron oxides | secondary | passages read |  |
| `ag352MmpEadv` | [EADV · European guidelines (S3) on diagnosis and management of mucous membrane pemphigoid, Part I (Rashid et al., JEADV 2021)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8457055/) | Risk groups and ocular, laryngeal disease | guideline | passages read |  |
| `ag352MmpRisk` | [Brazilian Society of Dermatology • Mucous membrane pemphigoid risk classification](https://pmc.ncbi.nlm.nih.gov/articles/PMC6544032/) | Ocular, laryngeal and oesophageal involvement; high-risk sites | secondary | passages read | Referral advice is general, not specific to the eye |
| `ag352Mtx` | [EMA • Nordimet, pulmonary symptoms (4.4)](https://www.ema.europa.eu/en/documents/product-information/nordimet-epar-product-information_en.pdf) | SmPC sections 4.4, 4.5 and 4.8 | regulatory | passages read | Final part of the document not read |
| `ag352PatchDkg` | [DKG / AWMF 013-018 · Durchführung des Epikutantests mit Kontaktallergenen (Arbeitsanweisung / S3-Leitlinie)](https://dkg.ivdk.org/dok/Arbeitsanweisung_Epikutantestung_Allgemein_2019-02-25.pdf) | Reading times, scoring, late reading | guideline | passages read |  |
| `ag352PsoS3` | [AWMF 013-001 · S3-Leitlinie Therapie der Psoriasis vulgaris (Update 2025/2026, Nast et al., JDDG)](https://pmc.ncbi.nlm.nih.gov/articles/PMC12800871/) | Treatment goals, upgrade criteria, methotrexate and folic acid, IL-17 safety | guideline | passages read |  |
| `ag352PvEadv` | [EADV · Updated S2k guidelines on the management of pemphigus vulgaris and foliaceus (Joly et al., JEADV 2020)](https://pubmed.ncbi.nlm.nih.gov/32830877/) | Abstract | guideline | abstract only | Abstract only |
| `ag352SpongEo` | [Anais Brasileiros de Dermatologia · Diagnostic approach of eosinophilic spongiosis (Morais et al., 2019)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6939072/) | Pre-bullous pemphigoid, pemphigus herpetiformis, immunofluorescence | secondary | passages read |  |
| `ag352Stiko` | [STIKO • Epidemiologisches Bulletin 45/2025, Indikationsimpfung ab 18](https://www.rki.de/DE/Aktuelles/Publikationen/Epidemiologisches-Bulletin/2025/45_25.pdf?__blob=publicationFile&v=3) | Only the landing page and title were reachable | guideline | not read again | Age and timing taken from the S3 AD guideline 2026 |
| `ag352VitS2k` | [AWMF 013-093 · S2k-Leitlinie Diagnostik und Therapie der Vitiligo, Version 2.0 (2026)](https://derma.de/fileadmin/derma/1_derma.de_WebRoot/Leitlinien/013-093l_S2k_Diagnostik-Therapie-Vitiligo_2026-08_kl.pdf) | Topical and phototherapy recommendations | guideline | passages read |  |
| `ag352Xli` | [StatPearls · X-Linked Ichthyosis (updated 2024-01-25)](https://www.ncbi.nlm.nih.gov/books/NBK448149/) | Blocked by a human check | secondary | not read again | Not read; DermNet page used |
| `ak` | [GGPO · Actinic keratosis and squamous cell carcinoma of the skin, S3 v2.0](https://www.leitlinienprogramm-onkologie.de/fileadmin/user_upload/Downloads/Leitlinien/Aktinische_Keratosen_und_PEK/Version_2/GGPO_AK_and_SCC_Longversion_2.0.pdf) | S3 AK/SCC: PRO grading, histology of lip lesions, excision | guideline | passages read | Read through the guideline hub |
| `ana` | [Resuscitation Council UK · Emergency treatment of anaphylaxis (2021)](https://www.resus.org.uk/media/337/download) | Discharge, auto-injectors, training | guideline | passages read | UK guidance |
| `bcc` | [AWMF 032-021 · S2k Basalzellkarzinom der Haut, Version 9.0](https://register.awmf.org/assets/guidelines/032-021l_S2k_Basalzellkarzinom-der-Haut_2024-07.pdf) | S2k 2024: p. 9 (PTCH, SMO), p. 15 (sclerosing type), p. 28 table 2 (risk), pp. 18, 20, 37 | guideline | passages read |  |
| `bp` | [MSD Professional · Bullous Pemphigoid](https://www.msdmanuals.com/professional/dermatologic-disorders/bullous-diseases/bullous-pemphigoid) | Pathophysiology and associations | secondary | passages read | secondary reference, not a guideline; does not discuss scarring |
| `cc352Cle` | [Cutaneous lupus erythematosus review · An Bras Dermatol](https://pmc.ncbi.nlm.nih.gov/articles/PMC10173173/) | Smoking and antimalarials | secondary | passages read |  |
| `cc352ClePath` | [Cutaneous lupus pathogenesis and therapy · Nat Rev Rheumatol](https://pmc.ncbi.nlm.nih.gov/articles/PMC12616405/) | Histology by subtype, lupus band | secondary | passages read |  |
| `cc352Jak` | [EMA · Measures for JAK inhibitors in chronic inflammatory disorders](https://www.ema.europa.eu/en/news/ema-confirms-measures-minimise-risk-serious-side-effects-janus-kinase-inhibitors-chronic-inflammatory-disorders) | Risk minimisation groups | regulatory | passages read |  |
| `cdcLyme` | [CDC · Signs and Symptoms of Untreated Lyme Disease](https://www.cdc.gov/lyme/signs-symptoms/index.html) | Erythema migrans | secondary | passages read | US public health source |
| `cdcMeasles` | [CDC · Clinical Overview of Measles](https://www.cdc.gov/measles/hcp/clinical-overview/index.html) | Prodrome, isolation and reporting | secondary | passages read | US source; German reporting duty taken from the Infektionsschutzgesetz |
| `cdcScarlet` | [CDC · Clinical Guidance for Scarlet Fever](https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/scarlet-fever.html) | Rash and features | secondary | passages read | US public health source |
| `cdcVaricella` | [CDC · Clinical Features of Chickenpox](https://www.cdc.gov/chickenpox/hcp/clinical-signs/index.html) | Complications | secondary | passages read | US public health source |
| `cdcZoster` | [CDC · Clinical Features of Shingles](https://www.cdc.gov/shingles/hcp/clinical-signs/index.html) | Prodrome | secondary | passages read | US public health source |
| `drugs` | [Australian Prescriber · The assessment of severe cutaneous adverse drug reactions](https://australianprescriber.tg.org.au/articles/the-assessment-of-severe-cutaneous-adverse-drug-reactions.html) | Warning signs, urgent referral | secondary | passages read | No DRESS latency given |
| `duet352DfspEu` | [European interdisciplinary DFSP guideline, update 2024](https://pubmed.ncbi.nlm.nih.gov/39904126/) | Recommendations 3, 7, 8, 11, 12 and 15 | guideline | passages read | Author copy in a university repository; margin differs from German S1 (1–2 cm) |
| `duet352EadoAk` | [EADO/EDF/EADV/UEMS · Actinic keratoses and field cancerization guideline](https://www.guidelines.edf.one/files/guideline-26.pdf) | Recommendations for immunosuppressed patients | guideline | passages read |  |
| `duet352EadoMel1` | [EADO/EDF/EORTC · Melanoma guideline, Part 1: Diagnostics (update 2024)](https://pubmed.ncbi.nlm.nih.gov/39700658/) | Section 6: node ultrasound from pT1b, no substitute for sentinel biopsy; cross-sectional imaging in high-risk stages (IIB and IIC) | guideline | passages read | Author copy in a university repository |
| `duet352EadoMel2` | [EADO/EDF/EORTC · Melanoma guideline, Part 2: Treatment (update 2024)](https://pubmed.ncbi.nlm.nih.gov/39709737/) | Recommendations 6 (sentinel biopsy) and 17 (neoadjuvant therapy) | guideline | passages read | Author copy in a university repository |
| `duet352EadoScc1` | [EADO/EDF · Invasive cutaneous SCC, Part 1: Diagnostics and prevention (update 2026)](https://www.guidelines.edf.one/files/guideline-part-i-epidemiology-diagnostics-and-prevention.pdf) | Section 5: definition of perineural invasion | guideline | passages read |  |
| `duet352EadoScc2` | [EADO/EDF · Invasive cutaneous SCC, Part 2: Treatment (update 2026)](https://guidelines.edf.one//uploads/attachments/cmqj4w2ot3eweqtjre6t416l8-stratigos-dessinioti-ejc-cscc-2026-part2.pdf) | Margins 4–6 mm and 6–10 mm, systemic therapy, adjuvant cemiplimab | guideline | passages read |  |
| `duet352Mcc` | [EADO · Merkel cell carcinoma guideline (update 2022)](https://pubmed.ncbi.nlm.nih.gov/35732101/) | Abstract: adjuvant radiotherapy | guideline | abstract only | Abstract only; German S2k position read separately |
| `duet352Mcs` | [JDDG · S1 guideline microscopically controlled surgery](https://pubmed.ncbi.nlm.nih.gov/36448272/) | Abstract | guideline | abstract only | Abstract only |
| `duet352MelS3` | [GGPO · S3 Melanom, Version 3.3, Kapitel 4](https://hub.leitlinienprogramm-onkologie.de/leitlinie/malignes-melanom/copy_of_diagnostik-und-therapie-in-der-primaerversorgung) | Chapter 4: margins, sentinel node, staging in stages up to IIB | guideline | passages read | Hub page; no newer version found on the access date |
| `duet352SccS3Bowen` | [GGPO · S3 Actinic keratosis and SCC, chapter 7: Bowen’s disease](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/test) | Chapter 7: biopsy before treatment, 5-FU, PDT, imiquimod off-label, surgery | guideline | passages read | Read through the guideline hub |
| `duet352SccS3Dx` | [GGPO · S3 Actinic keratosis and SCC, chapter 4: Diagnostics](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/diagnostik) | Chapter 4: imaging and staging | guideline | passages read |  |
| `duet352SccS3Tx` | [GGPO · S3 Actinic keratosis and SCC, chapter 8: Invasive SCC](https://hub.leitlinienprogramm-onkologie.de/leitlinie/actinic-keratosis-and-squamous-cell-carcinoma-of-the-skin/therapie-des-pek) | Chapter 8: surgery, sentinel node | guideline | passages read |  |
| `gpt352EczemaHerpeticum` | [DermNet · Eczema herpeticum](https://dermnetnz.org/topics/eczema-herpeticum) | Morphology and treatment | secondary | passages read | secondary reference, not a guideline |
| `gpt352EczemaPCDS` | [PCDS · Eczema herpeticum](https://www.pcds.org.uk/clinical-guidance/eczema-eczema-herpeticum) | Morphology and immediate aciclovir | secondary | passages read | secondary reference, not a guideline |
| `gpt352Erythrasma` | [DermNet · Erythrasma](https://dermnetnz.org/topics/erythrasma) | Fluorescence and topical treatment | secondary | passages read | secondary reference, not a guideline |
| `hs` | [Journal of Wound Care · Hidradenitis suppurativa consensus (2025)](https://www.stjames.ie/media/Hidradenitis%20Supurativa%20-%20JWC%20Consensus%202025.pdf) | JWC consensus 2025: sites, diagnosis, wound care | consensus | passages read |  |
| `le` | [BAD · Guidelines for the management of people with cutaneous lupus erythematosus (2021)](https://academic.oup.com/bjd/article/185/6/1112/6599926?login=false) | Acute cutaneous lupus, chilblain lupus, autoantibodies | guideline | passages read | UK guideline |
| `mel` | [NCI · Melanoma Treatment (PDQ), health professional version](https://www.cancer.gov/types/skin/hp/melanoma-treatment-pdq) | Pathology agreement; prognosis and late relapse | secondary | passages read | PDQ page truncated; second primaries not seen there |
| `msdVers` | [MSD Manual Professional · Tinea Versicolor](https://www.msdmanuals.com/professional/dermatologic-disorders/fungal-skin-infections/tinea-versicolor) | Commensal flora, contagiousness, risk factors | secondary | passages read | secondary reference, not a guideline |
| `onych` | [AFP · Onychomycosis: Rapid Evidence Review (2021)](https://www.aafp.org/afp/2021/1000/p359) | Table 1, nail psoriasis | secondary | passages read | secondary reference, not a guideline |
| `oral-ad` | [DermNet · Atopic dermatitis](https://dermnetnz.org/topics/atopic-dermatitis) | Distribution by age | secondary | passages read | secondary reference, not a guideline |
| `oral-bcc` | [DermNet · Basal cell carcinoma](https://dermnetnz.org/topics/basal-cell-carcinoma) | Subtypes and dermoscopy | secondary | passages read | secondary reference, not a guideline |
| `oral-ddg` | [DDG · S2k 013-071 · April 2026](https://derma.de/fileadmin/user_upload/Leitlinien_Handouts_und_LL/013-071l_S2k_Diagnostik-Therapie-Pemphigus-vulgaris-foliacea-komp.pdf) | S2k April 2026: PDAI cut-off, diagnostics, gliptins, first-line therapy | guideline | passages read | EADV uses other severity cut-offs |
| `oral-drug` | [DermNet · Drug hypersensitivity syndrome](https://dermnetnz.org/topics/drug-hypersensitivity-syndrome) | DRESS latency and features | secondary | passages read | secondary reference, not a guideline |
| `oral-le` | [DermNet · Cutaneous lupus erythematosus](https://dermnetnz.org/topics/cutaneous-lupus-erythematosus) | Acute cutaneous lupus | secondary | passages read | secondary reference, not a guideline |
| `oral-syph` | [DermNet · Syphilis](https://dermnetnz.org/topics/syphilis) | Secondary syphilis | secondary | passages read | secondary reference, not a guideline |
| `pso` | [AFP · Psoriasis: Recognition and Management Strategies (2023)](https://www.aafp.org/afp/2023/1200/psoriasis) | Koebner, inverse, erythrodermic, comorbidity, triggers | secondary | passages read | Final part not read |
| `pv` | [MSD Professional · Pemphigus Vulgaris](https://www.msdmanuals.com/professional/dermatologic-disorders/bullous-diseases/pemphigus-vulgaris) | Pathophysiology and clinical picture | secondary | passages read | secondary reference, not a guideline; says lower epidermis, not suprabasal |
| `qaV3Eczema` | [DermNet · Eczema pathology](https://dermnetnz.org/topics/eczema-pathology) | Acute and chronic histology | secondary | passages read | secondary reference, not a guideline |
| `qaV3Ten` | [DermNet · Stevens Johnson Syndrome / Toxic Epidermal Necrolysis. SJS/TEN](https://dermnetnz.org/topics/stevens-johnson-syndrome-toxic-epidermal-necrolysis) | SCORTEN criteria and mortality | secondary | passages read | secondary reference, not a guideline |
| `qv4AcneS2k` | [AWMF 013-017 · S2k Therapie der Akne, Version 3.0 (1 August 2026)](https://register.awmf.org/assets/guidelines/013-017l_S2k_Therapie-Akne_2026-08.pdf) | Antibiotics, isotretinoin, acne fulminans pp. 35–36, pregnancy pp. 37–38 | guideline | passages read |  |
| `qv4Bk5103` | [DGUV · Hautkrebserkrankungen, BK 5103](https://publikationen.dguv.de/media/pdf/a1/d3/f5/12510_Hautkrebserkrankungen.pdf) | Definition: more than five AK a year or field above 4 cm² | regulatory | passages read |  |
| `qv4BpHeal` | [Ruggiero et al. 2022 · Bullous pemphigoid, doi 10.2147/CCID.S267573](https://pmc.ncbi.nlm.nih.gov/articles/PMC9014958/) | Blisters commonly heal without scars; milia possible | secondary | passages read |  |
| `qv4CacnesTlr` | [Huang et al. 2023 · Cell Biosci, doi 10.1186/s13578-023-01072-w](https://pmc.ncbi.nlm.nih.gov/articles/PMC10283232/) | TLR2 signalling | primary | passages read |  |
| `qv4Chilblain` | [DermNet · Chilblain lupus erythematosus](https://dermnetnz.org/topics/chilblain-lupus-erythematosus) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4Collodion` | [DermNet · Collodion baby](https://dermnetnz.org/topics/collodion-baby) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4Ctcl` | [DermNet · Cutaneous T-cell lymphoma](https://dermnetnz.org/topics/cutaneous-t-cell-lymphoma) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4DrugPso` | [DermNet · Drug-induced psoriasis](https://dermnetnz.org/topics/drug-induced-psoriasis) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4EmAfp` | [Am Fam Physician 2019 · Erythema multiforme](https://www.aafp.org/afp/2019/0715/p82.html) | Lesion duration of at least seven days | secondary | passages read | secondary reference, not a guideline |
| `qv4EmDn` | [DermNet · Erythema multiforme](https://dermnetnz.org/topics/erythema-multiforme) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4EnDn` | [DermNet · Erythema nodosum](https://dermnetnz.org/topics/erythema-nodosum) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4EryPso` | [DermNet · Erythrodermic psoriasis](https://dermnetnz.org/topics/erythrodermic-psoriasis) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4GcDstig` | [DSTIG spezial 2025 · Therapie der Gonorrhoe (Buder, lecture slides)](https://www.dstig.de/wp-content/uploads/2025/12/Therapie-der-Gonorrhoe_DSTIG_spezial-2025_Buder.pdf) | Therapy and test-of-cure slides | consensus | passages read | Lecture slides; German guideline under revision |
| `qv4HandS2k` | [AWMF 013-053 · S2k Handekzem, full text (2023)](https://register.awmf.org/assets/guidelines/013-053l_S2k_Diagnostik-Praevention-Therapie-Handekzem_2023-05.pdf) | Definition of chronic hand eczema, diagnostics | guideline | passages read |  |
| `qv4Ifsg` | [IfSG § 6 Meldepflichtige Krankheiten](https://www.gesetze-im-internet.de/ifsg/__6.html) | Section 6(1), first sentence, no. 1 letter i: suspected measles | law | passages read |  |
| `qv4IhAwmf` | [AWMF 006-100 · S2k Infantile Hämangiome (2020, expired)](https://register.awmf.org/assets/guidelines/006-100l_S2k_Infantile-Haemangiome-Saeuglinge-Kleinkinder_2020-12-abgelaufen.pdf) | Indications, propranolol dosing, five or more haemangiomas, PHACE | guideline | passages read | Expired; review was due in October 2023 |
| `qv4Ihs4` | [Zouboulis et al. 2017 · IHS4 development and validation (abstract record)](https://repub.eur.nl/pub/102810) | Abstract with formula and bands | primary | abstract only | Abstract only; formula also seen in the German guideline |
| `qv4IraeDn` | [DermNet · Cutaneous adverse effects of checkpoint inhibitors](https://dermnetnz.org/topics/cutaneous-adverse-effects-of-checkpoint-inhibitors) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4IsoFI` | [Fachinformation · Isotiorga 10 mg/20 mg Weichkapseln (March 2026)](https://www.fachinfo.de/fi/detail/025080/isotiorga-10-mg-20-mg-weichkapseln) | Fachinformation 4.3, 4.4 and 4.6 | regulatory | passages read |  |
| `qv4ItchDn` | [DermNet · Pruritus](https://dermnetnz.org/topics/pruritus) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4KaDn` | [DermNet · Keratoacanthoma](https://dermnetnz.org/topics/keratoacanthoma) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4Kawa` | [CDC · Clinical overview of Kawasaki disease](https://www.cdc.gov/kawasaki/hcp/clinical-overview/) | Case definition and treatment | secondary | passages read | US public health source; aspirin dose differs between protocols |
| `qv4Kerion` | [DermNet · Kerion](https://dermnetnz.org/topics/kerion) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4KeyInd` | [EMA/CHMP · Keytruda, positive opinion with full indications (21 May 2026)](https://www.ema.europa.eu/en/documents/smop/chmp-summary-post-authorisation-positive-opinion-keytruda-vr-0000316576_en.pdf) | Full list of indications | regulatory | passages read | No neoadjuvant melanoma indication listed |
| `qv4LgvCdc` | [CDC · STI Treatment Guidelines, Lymphogranuloma venereum](https://cdc.gov/std/treatment-guidelines/lgv.htm) | Recommended regimen, proctocolitis | guideline | passages read | US guideline |
| `qv4LiverTox` | [LiverTox · Hydroxychloroquine](https://www.ncbi.nlm.nih.gov/books/NBK548738/) | Acute hepatic injury in porphyria cutanea tarda at higher doses | secondary | passages read |  |
| `qv4LsDn` | [DermNet · Lichen sclerosus](https://dermnetnz.org/topics/lichen-sclerosus) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4MccS2k` | [Vordermark & Höller 2023 · Radiotherapy in the German S2k Merkel cell guideline, doi 10.1007/s00066-023-02068-8](https://pmc.ncbi.nlm.nih.gov/articles/PMC10133063/) | Adjuvant radiotherapy after complete resection; omission not recommended | secondary | passages read | Commentary on the German S2k guideline |
| `qv4Melasma` | [DermNet · Melasma](https://dermnetnz.org/topics/melasma) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4Mf` | [DermNet · Mycosis fungoides](https://dermnetnz.org/topics/mycosis-fungoides) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4MtxTmp` | [Medsafe Prescriber Update 2022 · Methotrexate with trimethoprim or co-trimoxazole](https://www.medsafe.govt.nz/profs/PUArticles/March2022/Bone-marrow-suppression-methotrexate-and-trimethoprim-or-co-trimoxazole.html) | Interaction and case reports | regulatory | passages read | New Zealand regulator |
| `qv4NailPso` | [DermNet · Nail psoriasis](https://dermnetnz.org/topics/nail-psoriasis) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4Nf1Crit` | [Legius et al. 2021 · Revised NF1 criteria, doi 10.1038/s41436-021-01170-5](https://pmc.ncbi.nlm.nih.gov/articles/PMC8354850/) | Revised criteria for NF1 and Legius syndrome | consensus | passages read |  |
| `qv4NlpCons` | [Iorizzo et al. 2020 · Isolated nail lichen planus, expert consensus, doi 10.1016/j.jaad.2020.02.056](https://pubmed.ncbi.nlm.nih.gov/32112995/) | Diagnosis, first-line triamcinolone, non-response of scarred nails | consensus | passages read | Read as an accepted manuscript in a university repository |
| `qv4OpdInd` | [EMA · Opdivo EPAR, therapeutic indications](https://www.ema.europa.eu/en/medicines/human/EPAR/opdivo) | Therapeutic indications | regulatory | passages read | No neoadjuvant melanoma indication listed |
| `qv4OpzDe` | [EMA · Opzelura (ruxolitinib) product information, German](https://www.ema.europa.eu/de/documents/product-information/opzelura-epar-product-information_de.pdf) | SmPC 4.1, 4.2, 4.3 and 4.6 | regulatory | passages read |  |
| `qv4OralLp` | [DermNet · Oral lichen planus](https://dermnetnz.org/topics/oral-lichen-planus) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4OtrScc` | [Review · Skin cancer in organ transplant recipients (PMC5711582)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5711582/) | 65 to 100-fold incidence of squamous cell carcinoma; follow-up intervals | secondary | passages read |  |
| `qv4Paronychia` | [MSD Manual Professional · Chronic paronychia](https://www.msdmanuals.com/professional/dermatologic-disorders/nail-disorders/chronic-paronychia) | Aetiology and treatment | secondary | passages read | secondary reference, not a guideline |
| `qv4Parvo` | [Creswell et al. 2025 · Parvovirus in pregnancy, doi 10.1111/aogs.70055](https://pmc.ncbi.nlm.nih.gov/articles/PMC12575175/) | Abstract: serology, serial ultrasound | secondary | abstract only | Abstract only |
| `qv4ParvoIe` | [HSE/RCPI Guideline No. 31 · Parvovirus B19 in pregnancy (2014)](https://www.hse.ie/eng/services/publications/clinical-strategy-and-programmes/parvovirus-b19-exposure-infection-during-pregnancy.pdf) | Recommendations 1 to 4 and section 6.3: IgG and IgM, serial ultrasound for 8 to 12 weeks | guideline | passages read | Irish guideline, version of 2014, revision was due in 2017 |
| `qv4PctAsh` | [Leaf & Dickey 2024 · Porphyria cutanea tarda, doi 10.1182/hematology.2024000664](https://pmc.ncbi.nlm.nih.gov/articles/PMC11665602/) | Abstract | secondary | abstract only | Abstract only; hepatotoxicity of standard-dose hydroxychloroquine not read at source |
| `qv4PctDn` | [DermNet · Porphyria cutanea tarda](https://dermnetnz.org/topics/porphyria-cutanea-tarda) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4PctTrial` | [Randomised comparison of low-dose hydroxychloroquine and phlebotomy in PCT (PMID 22985607)](https://pubmed.ncbi.nlm.nih.gov/22985607/) | 100 mg twice weekly against phlebotomy | primary | abstract only | Abstract; too small to prove non-inferiority |
| `qv4PgestDn` | [DermNet · Pemphigoid gestationis](https://dermnetnz.org/topics/pemphigoid-gestationis) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4PregTop` | [Putra et al. 2022 · Topical treatments in pregnancy](https://pmc.ncbi.nlm.nih.gov/articles/PMC8884185/) | Azelaic acid, hydroquinone and retinoids in pregnancy | secondary | passages read |  |
| `qv4PrpDn` | [DermNet · Pityriasis rubra pilaris](https://dermnetnz.org/topics/pityriasis-rubra-pilaris) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4PvModels` | [Review · Pemphigus models and desmogleins (PMC9205406)](https://pmc.ncbi.nlm.nih.gov/articles/PMC9205406/) | Suprabasal split in pemphigus vulgaris, granular layer in pemphigus foliaceus | secondary | passages read |  |
| `qv4PvPath` | [Lim et al. 2022 · Front Mol Biosci, doi 10.3389/fmolb.2021.808536](https://pmc.ncbi.nlm.nih.gov/articles/PMC8855930/) | IgG4 and desmoglein | primary | passages read |  |
| `qv4RingelBund` | [gesund.bund.de · Ringelröteln (13 June 2025)](https://gesund.bund.de/ringelroeteln) | Adults, pregnancy, infectious period | secondary | passages read | Patient information of the Federal Ministry of Health |
| `qv4RosS2k` | [AWMF 013-065 · S2k Rosazea (2022, valid to 31 December 2026)](https://register.awmf.org/assets/guidelines/013-065l_S2k_Rosazea_2022-02.pdf) | Topical therapy of erythema and papulopustular disease | guideline | passages read | Valid to 31 December 2026; oxymetazoline is not licensed in Germany |
| `qv4ScalpPso` | [Review · Scalp psoriasis and seborrhoeic dermatitis (PMC4969470)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4969470/) | Scale, sites and nail signs of both diseases | secondary | passages read | Spread beyond the hairline is not stated |
| `qv4SebInf` | [DermNet · Infantile seborrhoeic dermatitis (cradle cap)](https://dermnetnz.org/topics/cradle-cap) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4Sgb7` | [SGB VII § 9 Berufskrankheit](https://www.gesetze-im-internet.de/sgb_7/__9.html) | Section 9, paragraphs 4 and 8 | law | passages read | Paragraph 8 governs research, paragraph 4 individual prevention |
| `qv4SweetDn` | [DermNet · Acute febrile neutrophilic dermatosis](https://dermnetnz.org/topics/acute-febrile-neutrophilic-dermatosis) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4TinInc` | [DermNet · Tinea incognita](https://dermnetnz.org/topics/tinea-incognita) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `qv4Tss` | [MSD Manual Professional · Toxic shock syndrome](https://www.msdmanuals.com/professional/infectious-diseases/gram-positive-cocci/toxic-shock-syndrome-tss) | Diagnosis and treatment | secondary | passages read | secondary reference, not a guideline; gives 3–7 days for desquamation, other sources up to two weeks |
| `qv4UrtS3` | [AWMF 013-028 · S3 Urtikaria (2022, validity expired 31 January 2025)](https://register.awmf.org/assets/guidelines/013-028l_S3_Klassifikation-Diagnostik-Therapie-Urtikaria_2022-04.pdf) | pp. 27, 42 and 43–45 | guideline | passages read | Validity expired on 31 January 2025; fourfold dose is off-label |
| `qv4XliCase` | [Harnett et al. 2023 · Delayed diagnosis of a scaling genodermatosis, doi 10.1136/bcr-2022-253838](https://pmc.ncbi.nlm.nih.gov/articles/PMC10193083/) | Flexures spared, palms not hyperlinear, corneal opacities, cryptorchidism | secondary | passages read | Case report with review |
| `qv4XliDn` | [DermNet · Recessive X-linked ichthyosis](https://dermnetnz.org/topics/recessive-x-linked-ichthyosis) | Topic page | secondary | passages read | secondary reference, not a guideline |
| `skin` | [JAMA Dermatology · Assessment of Diagnostic Accuracy of Dermoscopic Structures and Patterns Used in Melanoma Detection (2021)](https://pubmed.ncbi.nlm.nih.gov/34347005/) | Abstract of the 2021 meta-analysis | primary | abstract only | Abstract only |
| `syph` | [CDC · Syphilis, STI Treatment Guidelines (US)](https://www.cdc.gov/std/treatment-guidelines/syphilis.htm) | Secondary syphilis, two-test requirement | guideline | passages read | US guideline |

## Not accessible on 2026-12-30

- S3 guideline epidermal necrolysis (AWMF 013-103): the PDF refused automated reading. Its passages come from round v4.
- StatPearls X-linked ichthyosis: blocked by a human check. A case review was read instead.
- Dermoscopy terminology consensus and the dermatofibroma review: the reading service was limited for this address on every try.
- STIKO bulletin 45/2025: only the landing page. Age limit and timing come from the S3 atopic dermatitis guideline 2026.
- European Journal of Dermatology table on acne fulminans: address failed. The German S2k guideline 2026 is used instead.
- German gonorrhoea guideline: under revision, no new version available.
- Merkel cell guideline 2022 (European): abstract only. The German S2k position was read in full in a commentary.
