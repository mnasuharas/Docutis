/* Outpatient dermatology reference records (lazy-loaded).
   Educational drafts requiring clinician review. */
(function () {
  "use strict";
  const data = window.DOCUTIS_DATA;
  if (!data || !Array.isArray(data.diseases)) return;

  const existingIds = new Set(data.diseases.map(d => d.id));

  const outpatientRecords = [
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "common-acquired-melanocytic-nevus",
      name: "Common Acquired Melanocytic Nevus",
      alternative: "Acquired melanocytic naevus; common mole; junctional, compound or intradermal nevus",
      category: "melanocytic",
      subcategory: "benign-pigmented-lesion",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "D22", label: "Melanocytic naevi", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A benign proliferation of melanocytes arising after birth, classified histologically as junctional, compound, or intradermal.",
      clinical: "Typically a small, symmetric, well-circumscribed macule, papule, or soft dome-shaped nodule with uniform tan-to-dark-brown or skin-coloured pigmentation. Common acquired nevi appear from childhood through early adulthood and may gradually elevate and lighten with age. Assess in the context of total nevus count, phototype, and stability; a changing or outlier lesion ('ugly duckling') in an adult warrants closer evaluation rather than assumption of benignity.",
      dermoscopy: "Usually demonstrates a symmetric, organised architecture: regular pigment network (reticular), uniform globules (cobblestone or peripheral rim in growing nevi of younger patients), homogeneous pigmentation, or on acral skin a parallel furrow or fibrillar pattern. Look for symmetry of colour and structure.",
      differential: "Consider dysplastic (atypical) nevus, early cutaneous melanoma, seborrheic keratosis, solar lentigo, dermatofibroma, and pigmented basal cell carcinoma. Any asymmetric structure, atypical network, regression, or progressive change warrants excisional biopsy to exclude melanoma.",
      treatment: "Reassurance and no active intervention are appropriate for typical, stable lesions. If excision is performed for diagnostic uncertainty or recurrent irritation, complete excision with histopathology is preferred over superficial shave or ablative destruction so margins and architecture can be assessed.",
      followup: "Routine self-monitoring and periodic full-body skin examination in patients with high nevus counts or melanoma risk factors; prompt reassessment of any new, growing, bleeding, or changing pigmented lesion.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Symmetric, well-circumscribed tan-to-brown macule or dome-shaped papule with uniform colour.",
          commonSites: "Sun-exposed and intermittently exposed skin of trunk, limbs, and head/neck; acral sites show distinct ridge/furrow anatomy."
        },
        diagnostics: {
          confirmation: "Provisional clinical and dermoscopic diagnosis; complete excisional biopsy with histopathology when melanoma cannot be excluded.",
          stagingOrWorkup: "Full-body skin examination and comparison against the patient's overall nevus signature ('ugly duckling' check)."
        },
        management: {
          firstLine: "Observation and patient education on warning signs for typical stable lesions.",
          alternatives: "Complete surgical excision with histopathological examination if diagnostically uncertain or symptomatic."
        },
        redFlags: [
          "New or changing pigmented lesion in adulthood",
          "Marked asymmetry, multiple colours, or irregular border (ABCDE / ugly duckling)",
          "Spontaneous bleeding, ulceration, or nodular elevation"
        ]
      },
      crossLinks: {
        cases: ["case-g21-01", "case-g26-02"],
        patterns: ["small-brown-macule", "parallel-furrow-pattern", "fibrillar-pattern", "longitudinal-nail-plate-lines"],
        contrast: ["contrast-01", "contrast-02", "contrast-acral-02"],
        praxis: ["1.27"],
        handouts: ["1.27"]
      },
      references: [
        {
          title: "Melanocytic naevus",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/melanocytic-naevus",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "dysplastic-nevus",
      name: "Dysplastic Nevus",
      alternative: "Atypical melanocytic nevus; Clark nevus; atypical mole",
      category: "melanocytic",
      subcategory: "benign-pigmented-lesion",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "D22", label: "Melanocytic naevi", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "An acquired melanocytic nevus showing clinical, dermoscopic, or histologic atypia; benign in itself, while multiple atypical nevi mark elevated melanoma risk.",
      clinical: "Often larger than common nevi (typically >5 mm) with ill-defined or irregular borders, variegated tan, brown, or pink hues, and a macular peripheral component ('fried-egg' appearance) commonly on the trunk. Document personal and family history of melanoma, as multiple atypical nevi identify patients at higher baseline melanoma risk.",
      dermoscopy: "May show an atypical pigment network, irregular globules, multifocal hypopigmentation, or peripheral streaks, while maintaining overall organisation compared with melanoma. Because dermoscopic features overlap with thin melanoma, compare against the patient's other nevi and serial images.",
      differential: "Consider superficial spreading melanoma, melanoma arising in a nevus, common acquired nevus, pigmented basal cell carcinoma, and seborrheic keratosis. Any progressive change or strong melanoma suspicion warrants complete excisional biopsy.",
      treatment: "Prophylactic excision of stable atypical nevi is generally not recommended. Perform complete excisional biopsy with narrow margins for any lesion that cannot be confidently distinguished from melanoma on clinical and dermoscopic grounds.",
      followup: "Structured skin surveillance—including total-body photography and sequential digital dermoscopy in high-risk individuals—along with sun-protection counselling and prompt review of changing lesions.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Macular or partly raised pigmented lesion >5 mm with irregular borders and variable brown or pink tones.",
          commonSites: "Trunk (especially upper back) and proximal extremities."
        },
        diagnostics: {
          confirmation: "Provisional clinical and dermoscopic impression; complete excisional biopsy with histopathology when melanoma is in the differential.",
          stagingOrWorkup: "Assess personal and family melanoma history and total atypical nevus count."
        },
        management: {
          firstLine: "Observation with serial dermoscopic monitoring for stable lesions; sun protection.",
          alternatives: "Complete excisional biopsy for changing, symptomatic, or dermoscopically suspicious lesions."
        },
        redFlags: [
          "Interval growth, darkening, or new focal nodularity",
          "Melanoma-specific dermoscopic structures (atypical blotches, blue-white veil, regression)",
          "Personal or family history of melanoma with numerous atypical nevi"
        ]
      },
      crossLinks: {
        cases: ["case-g25-02", "case-g18-07"],
        patterns: ["atypical-pigment-network", "color-variegation", "irregular-brown-patch"],
        contrast: ["contrast-trunk-05", "contrast-trunk-06"],
        praxis: ["1.27"],
        handouts: ["1.27"]
      },
      references: [
        {
          title: "Atypical melanocytic naevus",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/atypical-melanocytic-naevus",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "congenital-melanocytic-nevus",
      name: "Congenital Melanocytic Nevus",
      alternative: "Congenital pigmented nevus; CMN; giant congenital nevus",
      category: "melanocytic",
      subcategory: "benign-pigmented-lesion",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "D22", label: "Melanocytic naevi", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A benign melanocytic proliferation present at birth or appearing in early infancy, stratified by projected adult size.",
      clinical: "Classified by projected adult diameter into small (<1.5 cm), medium (1.5–20 cm), and large or giant (≥20 cm). Lesions are light-to-dark brown, often slightly thickened, verrucous, or hairy (hypertrichosis), and may show satellite nevi. Larger and multiple CMN carry a higher lifetime risk of melanoma and potential neurocutaneous melanocytosis.",
      dermoscopy: "Frequently exhibits a globular, reticular, or cobblestoned pattern with perifollicular hypopigmentation or hyperpigmentation and terminal hairs. Rapidly emerging focal nodules or asymmetric colour shifts require close inspection and palpation.",
      differential: "Consider acquired melanocytic nevus, Becker nevus, epidermal nevus, café-au-lait macule, and melanoma arising within a congenital nevus.",
      treatment: "Individualised by projected size, anatomical location, cosmetic/psychosocial impact, and melanoma risk. Small and uncomplicated medium CMN are often managed with observation; complex, large, or giant CMN benefit from multidisciplinary specialist care.",
      followup: "Regular clinical and dermoscopic surveillance (lifelong for large/giant CMN), baseline photography, and prompt biopsy of any new, firm, ulcerated, or rapidly growing nodule within the lesion.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Well-demarcated brown plaque or patch present at birth, often with coarse hairs or cobblestoned surface.",
          commonSites: "Any cutaneous site; large/giant CMN frequently involve the posterior trunk ('bathing-trunk' distribution) or scalp."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis supported by dermoscopy; targeted biopsy of suspicious focal nodules rather than blind sampling.",
          stagingOrWorkup: "Evaluate projected adult size, satellite nevus count, and neurological signs (MRI when neurocutaneous melanocytosis is suspected in high-risk CMN)."
        },
        management: {
          firstLine: "Structured clinical and dermoscopic monitoring for small/medium uncomplicated lesions.",
          alternatives: "Multidisciplinary surgical or dermatological management for large/giant, functionally impairing, or diagnostically suspicious lesions."
        },
        redFlags: [
          "New firm, amelanotic, or pigmented nodule arising within the nevus",
          "Ulceration, spontaneous bleeding, or rapid asymmetric enlargement",
          "Neurological symptoms or multiple satellites with large/giant CMN (neurocutaneous melanocytosis)"
        ]
      },
      references: [
        {
          title: "Krengel S. — Current recommendations for congenital melanocytic nevi",
          organization: "Dermatologie (Heidelberg)",
          type: "peer-reviewed review",
          year: 2023,
          version: null,
          url: "https://pubmed.ncbi.nlm.nih.gov/37017731/",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "Melanocytic naevus",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/melanocytic-naevus",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "blue-nevus",
      name: "Blue Nevus",
      alternative: "Common blue nevus; cellular blue nevus; dermal melanocytoma",
      category: "melanocytic",
      subcategory: "benign-pigmented-lesion",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "D22", label: "Melanocytic naevi", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A benign dermal melanocytic proliferation whose blue-grey colour arises from deep dermal melanin (Tyndall effect).",
      clinical: "Common blue nevus typically presents as a small (<1 cm), well-circumscribed, firm, dome-shaped steel-blue or blue-black papule or macule, often on the dorsum of the hands or feet, scalp, or face. Cellular blue nevi are larger (>1 cm) and may occur on the buttocks or sacrococcygeal area.",
      dermoscopy: "Classically shows a homogeneous, structureless steel-blue to blue-grey pigmentation without a pigment network. Any polychromasia, whitish veil, peripheral streaks, or vascular atypia makes distinction from nodular melanoma or cutaneous melanoma metastasis unreliable on dermoscopy alone.",
      differential: "Consider nodular melanoma, cutaneous melanoma metastasis, pigmented basal cell carcinoma, thrombosed hemangioma, dermatofibroma, and traumatic tattoo. A newly appearing or changing blue nodule in an adult requires excision to exclude melanoma.",
      treatment: "Long-standing, stable, small lesions with classic homogeneous dermoscopy may be observed. Complete surgical excision with histopathology is indicated for newly onset, enlarging, large (>1 cm), or dermoscopically atypical lesions.",
      followup: "Reassess promptly if a presumed blue nevus enlarges, ulcerates, changes colour, or develops satellite papules.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Well-circumscribed, firm steel-blue to blue-black papule or nodule (<1 cm in common type).",
          commonSites: "Dorsum of hands and feet, scalp, face; cellular variant often sacrococcygeal/gluteal."
        },
        diagnostics: {
          confirmation: "Provisional clinical/dermoscopic impression for stable typical lesions; complete excisional biopsy for new, enlarging, or atypical nodules.",
          stagingOrWorkup: "Verify duration and stability from history to distinguish from melanoma metastasis or nodular melanoma."
        },
        management: {
          firstLine: "Observation when small, long-standing, and homogeneously blue on dermoscopy.",
          alternatives: "Complete surgical excision with histopathology for new, growing, or atypical lesions."
        },
        redFlags: [
          "New blue-black nodule appearing in adulthood without confirmed long-term stability",
          "Size >1 cm, rapid growth, or ulceration",
          "Multicoloured or non-homogeneous dermoscopic structures"
        ]
      },
      crossLinks: {
        cases: ["case-g21-06", "case-b20261202-08"],
        patterns: ["blue-papule"]
      },
      references: [
        {
          title: "Blue naevus",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/blue-naevus",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "spitz-reed-nevus",
      name: "Spitz and Reed Nevus",
      alternative: "Spitz nevus; pigmented spindle cell nevus of Reed; Spitzoid nevus",
      category: "melanocytic",
      subcategory: "benign-pigmented-lesion",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "D22", label: "Melanocytic naevi", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A benign melanocytic tumour of epithelioid or spindle melanocytes, typically arising in children and young adults, that can mimic melanoma clinically and histologically.",
      clinical: "Classic Spitz nevus presents as a rapidly growing, dome-shaped, pink-red papule or nodule, often on the face or limbs in children. The pigmented Reed variant presents as a sharply demarcated, darkly pigmented papule or plaque, commonly on the extremities of young adults. Because of rapid growth and overlapping features with Spitzoid melanoma, age and clinical context are critical.",
      dermoscopy: "Pigmented Reed/Spitz nevi classically show a symmetric 'starburst' pattern (radial peripheral streaks or pseudopods) or regular globular/homogeneous dark patterns. Non-pigmented Spitz nevi often show dotted vessels and inverse white network. Asymmetric Spitzoid patterns cannot safely exclude melanoma.",
      differential: "Consider Spitzoid melanoma, amelanotic melanoma, pyogenic granuloma, juvenile xanthogranuloma, dermatofibroma, and molluscum contagiosum.",
      treatment: "In adults—or at any age when asymmetric, nodular, ulcerated, or atypical—complete surgical excision with histopathology is generally recommended to exclude melanoma. In young children with classic, symmetric, flat-to-slightly-raised pigmented Reed nevi, specialist dermoscopic monitoring is sometimes considered.",
      followup: "If monitored in a paediatric specialist setting, schedule short-term sequential dermoscopic follow-up until growth stabilises; excise any lesion showing asymmetric evolution.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Rapidly appearing pink dome-shaped papule (Spitz) or dark brown-black symmetric plaque/papule (Reed).",
          commonSites: "Face, head/neck, and extremities in children and young adults."
        },
        diagnostics: {
          confirmation: "Histopathological evaluation by complete excision is frequently required, especially in adults or atypical lesions.",
          stagingOrWorkup: "Specialist dermatopathology review for atypical Spitzoid tumours."
        },
        management: {
          firstLine: "Complete surgical excision with histopathology for adult-onset, nodular, or asymmetric Spitzoid lesions.",
          alternatives: "Close specialist dermoscopic follow-up only in selected classic paediatric cases."
        },
        redFlags: [
          "Spitzoid lesion presenting in an adult",
          "Asymmetric starburst, irregular vessels, or ulceration",
          "Ongoing rapid growth or nodular change"
        ]
      },
      references: [
        {
          title: "Spitz naevus",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/spitz-naevus",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "halo-nevus",
      name: "Halo Nevus",
      alternative: "Sutton nevus; leukoderma acquisitum centrifugum",
      category: "melanocytic",
      subcategory: "benign-pigmented-lesion",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "D22", label: "Melanocytic naevi", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A melanocytic nevus surrounded by a symmetric ring of depigmentation caused by an immune-mediated lymphocytic response.",
      clinical: "Most common in children and young adults, especially on the trunk. A uniform, sharply demarcated white halo surrounds a central brown or pink nevus, which often gradually fades and may involute completely over months to years before gradual repigmentation. Multiple halo nevi may be associated with vitiligo.",
      dermoscopy: "The central nevus typically shows a benign globular or homogeneous pattern surrounded by a structureless white halo; regression-like grey dots may appear as the nevus involutes. Confirm symmetry of both the central nevus and the surrounding halo.",
      differential: "Consider melanoma with a halo-like depigmented rim (especially if asymmetric or in older adults), vitiligo, and regressed basal cell carcinoma.",
      treatment: "Reassurance and observation are appropriate when the central nevus and halo are symmetric in a young person. Excise the central lesion for histopathology if the nevus or halo is asymmetric, irregular, or presents in an older adult.",
      followup: "Full-body skin examination to exclude a primary melanoma elsewhere (which can occasionally trigger halo phenomena) and assess for vitiligo; review if the central lesion becomes irregular.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Central pigmented nevus encircled by a symmetric, sharply bordered depigmented white ring.",
          commonSites: "Back and trunk in children and young adults."
        },
        diagnostics: {
          confirmation: "Provisional clinical and dermoscopic diagnosis when symmetric in young patients; full-body skin check is advisable.",
          stagingOrWorkup: "Excisional biopsy if the central lesion or halo is asymmetric or arises in older adulthood."
        },
        management: {
          firstLine: "Observation, reassurance, and photoprotection of the depigmented halo.",
          alternatives: "Complete excision of the central lesion if atypical features are present."
        },
        redFlags: [
          "Asymmetric central nevus or irregular, eccentric white halo",
          "New halo phenomenon in an older adult",
          "Concurrent suspicious pigmented lesion elsewhere on full-body exam"
        ]
      },
      references: [
        {
          title: "Halo naevus",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/halo-naevus",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "infantile-hemangioma",
      name: "Infantile Hemangioma",
      alternative: "Infantile haemangioma; strawberry hemangioma; IH",
      category: "other",
      subcategory: "vascular-neoplasm",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "D18.0", label: "Haemangioma, any site", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "The most common benign vascular tumour of infancy, characterised by rapid early proliferation followed by slow spontaneous involution.",
      clinical: "Usually appears in the first weeks of life, proliferates most rapidly during the first 3–5 months, and involutes over years. Superficial lesions are bright red plaques or nodules; deep lesions are skin-coloured to bluish subcutaneous masses. Screen for ulceration, airway or visual obstruction, and segmental distribution (e.g. PHACE or LUMBAR associations).",
      dermoscopy: "Superficial lesions may display clustered red-to-purple vascular lacunae or polymorphous/tortuous vessels on a red background; dermoscopy is supportive and does not replace clinical assessment of growth phase, depth, and functional risk.",
      differential: "Consider congenital hemangioma (RICH/NICH), vascular malformations (capillary, venous, lymphatic), pyogenic granuloma, tufted angioma, and kaposiform hemangioendothelioma.",
      treatment: "Uncomplicated, low-risk lesions are managed with active observation. High-risk or complicated infantile hemangiomas (periocular, airway, periorificial, ulcerated, or disfiguring) warrant prompt specialist referral for systemic propranolol (oral beta-blocker) or, for small superficial lesions, topical timolol per paediatric dermatology/guideline protocols.",
      followup: "Early and frequent review during the proliferative phase (first months of life) so systemic therapy can be started before irreversible complications or scarring occur.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Bright red plaque/nodule (superficial) or bluish subcutaneous swelling (deep) appearing shortly after birth.",
          commonSites: "Head and neck, trunk, and perineal/diaper area."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis based on postnatal onset and proliferative course; Doppler ultrasound if deep or diagnostically uncertain.",
          stagingOrWorkup: "Assess for multifocal lesions (≥5 cutaneous hemangiomas: screen for hepatic involvement) and segmental syndromes."
        },
        management: {
          firstLine: "Active observation for small, uncomplicated, low-risk lesions.",
          alternatives: "Early specialist referral for oral propranolol (first-line systemic therapy for complicated IH) or topical beta-blocker in selected superficial cases."
        },
        redFlags: [
          "Periocular, nasal tip, lip, or beard-area involvement (visual or airway risk)",
          "Ulceration, bleeding, or secondary infection",
          "Five or more cutaneous hemangiomas (risk of hepatic hemangiomas)"
        ]
      },
      references: [
        {
          title: "AWMF S2k Guideline: Infantile Hämangiome im Säuglings- und Kleinkindesalter (006/100)",
          organization: "AWMF / DDG / DGKCH",
          type: "guideline",
          year: 2020,
          version: "006/100",
          url: "https://register.awmf.org/de/leitlinien/detail/006-100",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "Infantile haemangioma",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/infantile-haemangioma-complications-and-treatment",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "cherry-angioma",
      name: "Cherry Angioma",
      alternative: "Campbell de Morgan spot; senile angioma; cherry haemangioma",
      category: "other",
      subcategory: "vascular-neoplasm",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "D18.0", label: "Haemangioma, any site", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A very common benign vascular proliferation of dilated capillaries in the superficial dermis, increasing in number with age.",
      clinical: "Small (1–5 mm), well-circumscribed, dome-shaped bright-red, violaceous, or dark-red papules, most numerous on the trunk and proximal limbs in adults. Thrombosed lesions can appear suddenly dark or nearly black.",
      dermoscopy: "Characteristically displays well-demarcated round-to-oval red, maroon, or blue-black vascular lacunae separated by fibrous septa, without pigment network or ulceration. Thrombosed lacunae appear dark black-purple; confirm absence of melanoma-specific features.",
      differential: "Consider amelanotic or nodular melanoma, pigmented basal cell carcinoma, angiokeratoma, pyogenic granuloma, and bacillary angiomatosis (in eruptive/immunocompromised cases).",
      treatment: "No treatment is medically required. Symptomatic, bleeding, or cosmetically undesired lesions can be removed by vascular laser, electrocautery, or shave excision; submit atypical or thrombosed lesions for histopathology.",
      followup: "Routine reassurance; reassess any rapidly growing, ulcerated, or dermoscopically atypical lesion.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Well-demarcated 1–5 mm bright-red or violaceous dome-shaped papules.",
          commonSites: "Trunk and proximal extremities in adults."
        },
        diagnostics: {
          confirmation: "Clinical and dermoscopic diagnosis (red/purple lacunae); histopathology if thrombosed and atypical.",
          stagingOrWorkup: "No routine workup; consider eruptive causes only if sudden widespread onset occurs."
        },
        management: {
          firstLine: "Reassurance and observation.",
          alternatives: "Electrocautery, vascular laser, or excision for bleeding or irritated lesions."
        },
        redFlags: [
          "Polymorphous or arborising vessels instead of discrete lacunae",
          "Ulceration or rapid enlargement",
          "Dark thrombosed lesion that cannot be distinguished from melanoma"
        ]
      },
      crossLinks: {
        cases: ["case-g21-05"],
        patterns: ["bright-red-papule"]
      },
      references: [
        {
          title: "Cherry angioma",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/cherry-angioma",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "pyogenic-granuloma",
      name: "Pyogenic Granuloma",
      alternative: "Lobular capillary hemangioma; granuloma teleangiectaticum",
      category: "other",
      subcategory: "vascular-neoplasm",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L98.0", label: "Pyogenic granuloma", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A benign, rapidly growing lobular capillary vascular proliferation that bleeds easily after minor trauma.",
      clinical: "Presents as a solitary, rapidly enlarging, bright-red, moist, sessile or pedunculated papule or nodule with a basal epidermal collarette, frequently on fingers, lips, face, or oral mucosa. Often triggered by minor trauma, pregnancy, or medications (such as retinoids or targeted therapies).",
      dermoscopy: "Typically shows reddish homogeneous areas, white rail lines intersecting the lesion, a peripheral white collarette, and sometimes ulceration or vascular structures. Because amelanotic melanoma can closely mimic pyogenic granuloma, dermoscopy never excludes malignancy on its own.",
      differential: "Consider amelanotic melanoma, squamous cell carcinoma, Kaposi sarcoma, bacillary angiomatosis, Spitz nevus, and cherry angioma.",
      treatment: "Complete removal with histopathological examination—typically surgical excision or deep shave/curettage with cautery of the base to reduce recurrence—is preferred over blind destructive therapy so amelanotic melanoma is not missed.",
      followup: "Review histopathology and monitor for local recurrence after incomplete removal.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Friable, bright-red, easily bleeding papule or nodule with a surrounding scale collarette.",
          commonSites: "Fingers, hands, face, lips, and gingiva (including during pregnancy)."
        },
        diagnostics: {
          confirmation: "Histopathological confirmation is strongly recommended on removal to exclude amelanotic melanoma.",
          stagingOrWorkup: "Ask about recent trauma, pregnancy, and medications (retinoids, EGFR/BRAF inhibitors)."
        },
        management: {
          firstLine: "Excision or curettage with electrocautery of the base and mandatory histopathology.",
          alternatives: "Topical timolol or observation in selected small paediatric or pregnancy-associated lesions when clinically clear."
        },
        redFlags: [
          "Any rapidly growing, bleeding pink/red nodule in an adult (exclude amelanotic melanoma)",
          "Recurrence after removal (consider malignancy or satellitosis)",
          "Multiple lesions in an immunocompromised patient (bacillary angiomatosis / Kaposi sarcoma)"
        ]
      },
      crossLinks: {
        patterns: ["shiny-red-papule"]
      },
      references: [
        {
          title: "Pyogenic granuloma",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/pyogenic-granuloma",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "sebaceous-hyperplasia",
      name: "Sebaceous Hyperplasia",
      alternative: "Senile sebaceous hyperplasia; enlarged facial sebaceous glands",
      category: "acneiform-sebaceous",
      subcategory: "seborrheic-disorder",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L73.8", label: "Other specified follicular disorders", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A benign enlargement of normal sebaceous glands, most often on sun-exposed facial skin in middle-aged and older adults.",
      clinical: "Presents as 2–5 mm soft, yellowish-to-skin-coloured papules with a characteristic central umbilication, usually on the forehead, cheeks, or nose. Multiple lesions are common and may be more prominent in solid-organ transplant recipients on ciclosporin.",
      dermoscopy: "Shows aggregated yellow-white lobules ('cumulus cloud' or popcorn-like structures) around a central follicular opening, surrounded by non-arborising crown vessels that do not cross the centre of the lesion.",
      differential: "Consider nodular basal cell carcinoma (pearly border, arborising vessels crossing the lesion, ulceration), molluscum contagiosum, intradermal nevus, and sebaceous adenoma/carcinoma (consider Muir–Torre syndrome if numerous or atypical).",
      treatment: "No medical treatment is required. For cosmetic concern, options include electrocautery, cryotherapy, laser ablation, or topical/oral retinoids in specialist settings; biopsy any solitary, enlarging, or ulcerated lesion to exclude basal cell carcinoma.",
      followup: "Reassess any lesion that bleeds, ulcerates, enlarges rapidly, or loses its typical lobular architecture.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "2–5 mm yellowish, centrally umbilicated papules.",
          commonSites: "Forehead, cheeks, temples, and nose."
        },
        diagnostics: {
          confirmation: "Provisional clinical and dermoscopic diagnosis (yellow lobules with crown vessels); biopsy if atypical.",
          stagingOrWorkup: "Exclude basal cell carcinoma on solitary or changing lesions; consider Muir–Torre syndrome if true sebaceous neoplasms are present."
        },
        management: {
          firstLine: "Reassurance; no treatment required.",
          alternatives: "Targeted electrocautery, cryotherapy, or laser for cosmetic removal after confirming benign features."
        },
        redFlags: [
          "Arborising vessels crossing the centre, pearly translucent rim, or ulceration (basal cell carcinoma)",
          "Rapid growth or bleeding",
          "Numerous true sebaceous neoplasms (screen for Muir–Torre syndrome)"
        ]
      },
      crossLinks: {
        cases: ["case-g21-08"],
        patterns: ["grouped-skin-colored-papules", "yellow-white-lobules"],
        praxis: ["1.46"]
      },
      references: [
        {
          title: "Sebaceous hyperplasia",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/sebaceous-hyperplasia",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "epidermoid-cyst",
      name: "Epidermoid Cyst",
      alternative: "Epidermal cyst; follicular infundibular cyst; atheroma",
      category: "other",
      subcategory: "benign-epidermal-tumour",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L72.0", label: "Epidermal cyst", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A common benign keratin-filled cyst lined by stratified squamous epithelium resembling the follicular infundibulum.",
      clinical: "Presents as a slow-growing, round, mobile, firm subcutaneous nodule tethered to the overlying skin, classically with a visible central punctum. Rupture of the cyst wall into the dermis causes acute painful erythema, swelling, and fluctuance that mimics bacterial abscess. Scalp cysts without a punctum are often pilar (trichilemmal) cysts.",
      dermoscopy: "Dermoscopy is of limited value for subcutaneous nodules; it may highlight the central keratin-filled punctum or pore, while palpation, mobility, and ultrasound guide evaluation.",
      differential: "Consider pilar (trichilemmal) cyst, lipoma, abscess, dermatofibroma, pilomatricoma, and cutaneous metastasis or sarcoma if fixed or rapidly growing.",
      treatment: "Uninflamed asymptomatic cysts need no treatment. Acutely inflamed or fluctuant cysts are managed with incision and drainage (or intralesional triamcinolone if non-infected); complete elective excision including the entire cyst wall is performed once inflammation subsides to prevent recurrence.",
      followup: "Review persistent drainage, repeated recurrence, induration, or rapid enlargement; submit excised cysts for histopathology when atypical.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Round, mobile subcutaneous nodule with a central punctum and cheesy keratinous contents.",
          commonSites: "Face, neck, upper back, and chest."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis (central punctum, mobility); ultrasound if deep or uncertain.",
          stagingOrWorkup: "Histopathology of excised tissue if rapid growth, fixation, or ulceration is present."
        },
        management: {
          firstLine: "Observation for asymptomatic cysts; incision and drainage if acutely inflamed/fluctuant.",
          alternatives: "Complete elective surgical excision of the intact cyst wall after resolution of acute inflammation."
        },
        redFlags: [
          "Rapid growth, firm fixation to deep tissues, or ulceration",
          "Repeated recurrence after excision",
          "Multiple epidermoid cysts with osteomas or GI polyps (consider Gardner syndrome)"
        ]
      },
      crossLinks: {
        praxis: ["1.11"]
      },
      references: [
        {
          title: "Epidermoid cyst",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/epidermoid-cyst",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "lipoma",
      name: "Lipoma",
      alternative: "Subcutaneous lipoma; solitary lipoma",
      category: "other",
      subcategory: "fibrohistiocytic-tumor",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "D17", label: "Benign lipomatous neoplasm", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A benign, slow-growing subcutaneous tumour composed of mature adipocytes.",
      clinical: "Presents as a soft, doughy, lobulated, painless, freely mobile subcutaneous mass with normal overlying skin, most commonly on the trunk, shoulders, neck, or proximal extremities. Painful multiple lipomas occur in angiolipoma or adiposis dolorosa (Dercum disease).",
      dermoscopy: "Dermoscopy is not useful because the tumour lies in the subcutis beneath normal epidermis; diagnosis relies on palpation, ultrasound, and imaging when indicated.",
      differential: "Consider epidermoid cyst, angiolipoma, liposarcoma (especially in deep, subfascial, >5 cm, or rapidly enlarging masses), neurofibroma, and schwannoma.",
      treatment: "Asymptomatic typical lipomas require no treatment. Symptomatic, enlarging, or cosmetically bothersome lesions may be surgically excised; any mass >5 cm, deep/subfascial, firm, fixed, or rapidly growing warrants imaging (ultrasound/MRI) and specialist surgical evaluation before excision.",
      followup: "Reassess if the mass enlarges rapidly, becomes firm or fixed, or develops pain.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Soft, doughy, painless, mobile subcutaneous nodule with normal overlying skin.",
          commonSites: "Upper back, neck, shoulders, trunk, and proximal limbs."
        },
        diagnostics: {
          confirmation: "Clinical palpation; ultrasound or MRI if deep, >5 cm, firm, or atypical.",
          stagingOrWorkup: "Exclude liposarcoma in large (>5 cm), subfascial, or rapidly growing masses."
        },
        management: {
          firstLine: "Observation and reassurance for typical, small, painless lipomas.",
          alternatives: "Complete surgical excision with histopathology for symptomatic, enlarging, or diagnostically uncertain masses."
        },
        redFlags: [
          "Size >5 cm, deep/subfascial location, or firm fixation",
          "Rapid growth or new pain",
          "Recurrence after excision"
        ]
      },
      references: [
        {
          title: "Lipoma",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/lipoma",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "keloid-hypertrophic-scar",
      name: "Keloid and Hypertrophic Scar",
      alternative: "Pathological scar; keloid scar; hypertrophic cicatrix",
      category: "other",
      subcategory: "fibrohistiocytic-tumor",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L91.0", label: "Hypertrophic scar", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "Fibroproliferative pathological scars following skin injury: hypertrophic scars stay within the original wound margins, whereas keloids extend beyond them.",
      clinical: "Hypertrophic scars develop soon after trauma or surgery, remain confined to the wound border, and often regress partially over time. Keloids are firm, shiny, sometimes pruritic or painful nodules/plaques that invade adjacent normal skin—commonly on the sternum, shoulders, upper back, and earlobes—and rarely regress spontaneously.",
      dermoscopy: "May show linear, arborising, or hairpin-like vessels on a pink-white fibrotic background; dermoscopy mainly helps exclude pigmented or keratinocytic tumours when a scar-like lesion has no clear trauma history.",
      differential: "Consider dermatofibrosarcoma protuberans (DFSP), morpheaform basal cell carcinoma, cutaneous sarcoidosis, lobomycosis, and foreign-body granuloma. Biopsy any atypical, ulcerated, or spontaneously enlarging scar-like plaque.",
      treatment: "Per AWMF S2k scar guidelines, first-line options include intralesional triamcinolone acetonide (often combined with contact cryotherapy) and silicone sheets/gels or pressure therapy. Avoid standalone surgical excision of keloids because recurrence rates are high unless combined with adjuvant intralesional corticosteroids, pressure, or radiotherapy.",
      followup: "Monitor treatment response and steroid-related atrophy or telangiectasia across repeated sessions; biopsy atypical or ulcerating lesions.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Firm, raised erythematous or hyperpigmented scar tissue confined to (hypertrophic) or extending beyond (keloid) the original wound.",
          commonSites: "Sternum, shoulders, upper back, jawline, and earlobes."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis from trauma/piercing history and border extension; biopsy if atypical, ulcerated, or without trauma history.",
          stagingOrWorkup: "Distinguish hypertrophic scar from keloid and exclude DFSP in expanding scar-like plaques."
        },
        management: {
          firstLine: "Intralesional corticosteroids (triamcinolone acetonide), cryotherapy, and silicone gel/sheeting.",
          alternatives: "Combination multimodal therapy (5-fluorouracil, laser, pressure earrings, or excision plus adjuvant therapy) for refractory keloids."
        },
        redFlags: [
          "Ulceration, bleeding, or rapid disproportionate growth",
          "Expanding scar-like plaque without preceding trauma (exclude DFSP or morpheaform BCC)",
          "Functional contracture over a joint"
        ]
      },
      crossLinks: {
        praxis: ["1.21"]
      },
      references: [
        {
          title: "Nast et al. — S2k guidelines for the therapy of pathological scars (hypertrophic scars and keloids), Update 2020",
          organization: "J Dtsch Dermatol Ges / AWMF 013-030",
          type: "guideline",
          year: 2021,
          version: "013-030",
          url: "https://pubmed.ncbi.nlm.nih.gov/33015930/",
          doi: "10.1111/ddg.14279",
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "Keloid and hypertrophic scar",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/keloid-and-hypertrophic-scar",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "milia",
      name: "Milia",
      alternative: "Milium; primary milia; secondary milia",
      category: "other",
      subcategory: "benign-epidermal-tumour",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L72.0", label: "Epidermal cyst", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "Tiny, superficial, keratin-filled subepidermal cysts occurring either spontaneously (primary) or after skin injury or blistering (secondary).",
      clinical: "Present as firm, dome-shaped, 1–2 mm pearly-white or yellowish papules, most commonly on the cheeks, eyelids, and periorbital skin. Neonatal milia resolve spontaneously; secondary milia can follow burns, dermabrasion, potent topical corticosteroids, or blistering disorders such as epidermolysis bullosa or porphyria cutanea tarda.",
      dermoscopy: "Displays a well-circumscribed, homogeneous white-to-yellowish globule or clod without vascular atypia; clinical inspection is usually sufficient.",
      differential: "Consider closed comedones, sebaceous hyperplasia, syringomas, molluscum contagiosum, xanthelasma, and calcinosis cutis.",
      treatment: "Reassurance is sufficient, especially in neonates where lesions clear spontaneously. Persistent adult lesions causing cosmetic concern can be nicked with a sterile needle or blade and expressed; address any underlying blistering disease or topical steroid overuse in secondary milia.",
      followup: "Evaluate for underlying blistering disorders (e.g. porphyria cutanea tarda, bullous pemphigoid) if secondary milia appear with skin fragility or dorsum-of-hand blisters.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "1–2 mm firm, pearly-white superficial papules.",
          commonSites: "Periorbital skin, eyelids, cheeks, and forehead."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis; investigate underlying blistering disease if secondary milia occur with blisters or scars.",
          stagingOrWorkup: "Ask about topical corticosteroid use, prior procedures, and skin fragility."
        },
        management: {
          firstLine: "Observation and reassurance (spontaneous resolution in neonates).",
          alternatives: "Sterile needle/blade incision and expression for persistent symptomatic or cosmetically undesired lesions."
        },
        redFlags: [
          "Secondary milia accompanied by blisters and skin fragility on sun-exposed hands (exclude porphyria cutanea tarda)",
          "Extensive milia en plaque or atypical enlarging nodule"
        ]
      },
      crossLinks: {
        praxis: ["1.29"]
      },
      references: [
        {
          title: "Milium",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/milium",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "perioral-dermatitis",
      name: "Perioral Dermatitis",
      alternative: "Periorificial dermatitis; steroid-induced perioral dermatitis",
      category: "acneiform-sebaceous",
      subcategory: "rosacea",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L71.0", label: "Perioral dermatitis", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A benign, chronic inflammatory facial eruption of clustered monomorphic papules and papulopustules around the mouth, nostrils, or eyes, often triggered by topical corticosteroids.",
      clinical: "Typically affects young women and children, presenting with 1–2 mm erythematous papules, papulovesicles, or papulopustules on erythematous or slightly scaly skin around the mouth, nasolabial folds, or periocularly, characteristically sparing a narrow zone immediately adjacent to the vermilion border. Ask specifically about all topical, inhaled, or nasal corticosteroids and occlusive facial cosmetics.",
      dermoscopy: "Dermoscopy is supportive rather than diagnostic, showing diffuse erythema, follicular-centred papules, fine scaling, and occasional linear vessels without comedones.",
      differential: "Consider rosacea, acne vulgaris, allergic or irritant contact dermatitis, seborrheic dermatitis, and granulomatous periorificial dermatitis (especially in children) or sarcoidosis.",
      treatment: "Discontinue topical corticosteroids and unnecessary facial cosmetics ('zero therapy'), warning the patient that a temporary rebound flare can occur for 1–2 weeks after stopping steroids. For persistent or moderate-to-severe disease, topical metronidazole, azelaic acid, erythromycin, or pimecrolimus—or oral tetracyclines (doxycycline/minocycline in adults and adolescents >8 years; oral erythromycin in younger children/pregnancy)—may be considered.",
      followup: "Review after 4–6 weeks to assess rebound resolution and adherence to steroid cessation; re-evaluate if granulomatous nodules or systemic signs appear.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Clustered 1–2 mm erythematous papules and papulopustules sparing the vermilion border.",
          commonSites: "Perioral, nasolabial, perinasal, and periocular facial skin."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis supported by history of topical corticosteroid or heavy cosmetic exposure.",
          stagingOrWorkup: "Exclude steroid-induced rosacea and granulomatous variants; biopsy only if atypical or refractory."
        },
        management: {
          firstLine: "Cessation of topical corticosteroids and occlusive facial products ('zero therapy').",
          alternatives: "Topical metronidazole, azelaic acid, pimecrolimus, or short-course oral doxycycline (when age/pregnancy permits)."
        },
        redFlags: [
          "Granulomatous nodules in children (granulomatous periorificial dermatitis vs sarcoidosis)",
          "Severe rebound flare after abrupt potent topical steroid withdrawal",
          "Ocular involvement or systemic symptoms"
        ]
      },
      crossLinks: {
        praxis: ["1.35"]
      },
      references: [
        {
          title: "Periorificial dermatitis",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/periorificial-dermatitis",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "hidradenitis-suppurativa",
      name: "Hidradenitis Suppurativa",
      alternative: "Acne inversa; Verneuil disease; HS",
      category: "acneiform-sebaceous",
      subcategory: "acneiform-disorder",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L73.2", label: "Hidradenitis suppurativa", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A chronic, recurrent inflammatory follicular disease of apocrine-bearing intertriginous skin causing painful nodules, abscesses, sinus tracts, and scarring.",
      clinical: "Diagnosed clinically by typical lesions (deep-seated painful nodules, abscesses, draining sinus tracts/tunnels, bridged scars, and double-ended comedones) in characteristic sites (axillae, groins, inframammary, perineal/gluteal) with chronicity (≥2 recurrences in 6 months). Stage severity using Hurley staging and IHS4, and assess pain, quality of life, smoking, obesity, and metabolic or spondyloarthritis comorbidities.",
      dermoscopy: "May demonstrate double-ended pseudocomedones, follicular widening, keratin plugs, and violaceous/erythematous halos; high-frequency ultrasound is more informative for mapping deep sinus tracts and fluid collections.",
      differential: "Consider bacterial furunculosis/carbuncle, epidermoid cyst, Crohn disease (perianal/cutaneous), actinomycosis, lymphogranuloma venereum, and squamous cell carcinoma arising in chronic sinus tracts.",
      treatment: "Per AWMF S2k guidelines, combine smoking cessation/weight management and wound care with stage-adapted therapy: topical clindamycin (1%) for mild localised disease; systemic tetracyclines (doxycycline) or clindamycin-rifampicin for moderate inflammatory disease; and biologics (adalimumab, secukinumab, bimekizumab per current approvals) plus wide surgical excision/deroofing of chronic sinus tracts and scars.",
      followup: "Regular monitoring of inflammatory activity (IHS4), pain, metabolic/cardiovascular risk, and vigilance for squamous cell carcinoma in long-standing perianal or gluteal tracts.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Recurrent painful deep nodules, abscesses, draining sinus tracts, bridged scars, and double-ended comedones.",
          commonSites: "Axillae, inguinal folds, inframammary creases, perineal, and gluteal regions."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis based on lesion morphology, intertriginous distribution, and chronic/recurrent course; ultrasound maps tunnels.",
          stagingOrWorkup: "Hurley stage and IHS4 score; screen for smoking, metabolic syndrome, depression, and inflammatory bowel or joint disease."
        },
        management: {
          firstLine: "Mild: topical clindamycin 1% and antiseptics; moderate-to-severe: oral tetracyclines or clindamycin-rifampicin plus deroofing/surgery.",
          alternatives: "Approved biologics (adalimumab, secukinumab, bimekizumab) and specialist surgical reconstruction for refractory/Hurley II–III disease."
        },
        redFlags: [
          "Non-healing ulcerating mass in chronic gluteal/perianal tracts (exclude squamous cell carcinoma)",
          "Acute fluctuant abscess with systemic fever or spreading cellulitis",
          "Severe pain, depression, or rapid progression of scarring"
        ]
      },
      crossLinks: {
        praxis: ["2.13"]
      },
      references: [
        {
          title: "AWMF S2k Guideline: Therapie der Hidradenitis suppurativa / Acne inversa (013/019)",
          organization: "AWMF / DDG",
          type: "guideline",
          year: 2024,
          version: "013/019",
          url: "https://register.awmf.org/de/leitlinien/detail/013-019",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "Hidradenitis suppurativa",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/hidradenitis-suppurativa",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "lichen-sclerosus",
      name: "Lichen Sclerosus",
      alternative: "Lichen sclerosus et atrophicus; LS; balanitis xerotica obliterans",
      category: "autoimmune-connective-immunobullous",
      subcategory: "lichenoid-disorder",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L90.0", label: "Lichen sclerosus et atrophicus", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A chronic, lymphocyte-mediated inflammatory dermatosis predominantly affecting anogenital skin, causing ivory-white atrophy, scarring, and elevated risk of squamous cell carcinoma.",
      clinical: "Presents with porcelain-white, atrophic, wrinkled ('cigarette-paper') or sclerotic plaques, purpura, fissures, and progressive architectural loss (labial fusion/resorption, clitoral phimosis, or male phimosis/meatal stenosis), accompanied by intense pruritus, soreness, or dyspareunia. Extragenital lesions occur on the trunk or neck as ivory-white macules with follicular plugging.",
      dermoscopy: "Shows bright white-to-ivory structureless areas, comedo-like follicular openings (in extragenital lesions), linear/dotted vessels, and purpuric globules; dermoscopy supports assessment but does not replace biopsy when dysplasia or carcinoma is suspected.",
      differential: "Consider genital lichen planus, vitiligo, candidiasis, contact dermatitis, psoriasis, and differentiated vulval/penile intraepithelial neoplasia (dVIN/PeIN) or invasive squamous cell carcinoma.",
      treatment: "Per European/AWMF S3 guidelines, first-line treatment for anogenital lichen sclerosus is an ultrapotent topical corticosteroid (such as clobetasol propionate 0.05% ointment) applied in a structured induction course followed by individualised maintenance, alongside bland emollients and soap substitutes. Topical calcineurin inhibitors are second-line; surgical intervention is reserved for symptomatic scarring/phimosis or malignancy.",
      followup: "Long-term follow-up is essential to maintain remission, preserve anatomy, and detect early squamous cell carcinoma; biopsy any persistent hyperkeratotic plaque, indurated nodule, or non-healing erosion/ulcer.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Porcelain-white atrophic or sclerotic plaques with ecchymoses, fissures, and scarring.",
          commonSites: "Vulvar, perianal ('figure-of-eight'), and penile (glans/prepuce) skin; less commonly extragenital trunk."
        },
        diagnostics: {
          confirmation: "Often clinical when classic; biopsy mandatory for atypical, treatment-resistant, hyperkeratotic, or ulcerated areas to exclude dVIN/SCC.",
          stagingOrWorkup: "Document anatomical architecture, urinary/sexual symptoms, and screen for associated autoimmune thyroid disease if clinically indicated."
        },
        management: {
          firstLine: "Ultrapotent topical corticosteroid (e.g. clobetasol propionate 0.05% ointment) induction plus maintenance and barrier emollients.",
          alternatives: "Topical calcineurin inhibitors (second-line); circumcision or surgical adhesiolysis for irreversible phimosis/scarring."
        },
        redFlags: [
          "Persistent hyperkeratosis, indurated nodule, or non-healing ulcer/erosion (exclude SCC/dVIN)",
          "Progressive anatomical fusion or urinary outflow obstruction",
          "Failure to respond to adherent potent topical corticosteroid therapy"
        ]
      },
      crossLinks: {
        praxis: ["2.22"]
      },
      references: [
        {
          title: "AWMF S3 Guideline: Lichen sclerosus (013/105)",
          organization: "AWMF / DDG / DGGG",
          type: "guideline",
          year: 2023,
          version: "013/105",
          url: "https://register.awmf.org/de/leitlinien/detail/013-105",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "Lichen sclerosus",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/lichen-sclerosus",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "pityriasis-rosea",
      name: "Pityriasis Rosea",
      alternative: "Gibert disease; PR",
      category: "inflammatory-eczematous",
      subcategory: "papulosquamous-disorder",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L42", label: "Pityriasis rosea", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "An acute, self-limiting papulosquamous eruption—associated with HHV-6/HHV-7 reactivation—classically starting with a herald patch followed by a 'Christmas-tree' trunk rash.",
      clinical: "Often begins with a single 2–5 cm oval salmon-coloured herald patch with a trailing collarette of scale, followed 1–2 weeks later by smaller oval plaques aligned along Langer skin cleavage lines on the trunk and proximal limbs ('Christmas-tree' pattern). Usually resolves spontaneously within 6–8 weeks.",
      dermoscopy: "May show yellowish-orange background with peripheral whitish collarette scaling and scattered dotted vessels; useful mainly to support exclusion of guttate psoriasis or tinea.",
      differential: "Consider secondary syphilis (mandatory serology if palmar/plantar lesions, mucosal involvement, lymphadenopathy, or atypical course), drug-induced pityriasis rosea-like eruption, guttate psoriasis, tinea corporis, and nummular eczema.",
      treatment: "Reassurance and emollients are sufficient for most patients because the condition is self-limiting. For bothersome pruritus, mild-to-moderate topical corticosteroids and oral antihistamines may provide symptomatic relief; refer or co-manage if occurring during pregnancy.",
      followup: "Re-evaluate and perform syphilis serology (plus drug review or biopsy) if the eruption persists beyond 10–12 weeks or involves palms, soles, or mucosae.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Oval salmon-coloured plaques with an inner collarette of fine scale following a larger herald patch.",
          commonSites: "Trunk ('Christmas-tree' distribution) and proximal extremities; face, palms, and soles typically spared."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis; perform syphilis serology in any atypical, persistent, mucosal, or palmoplantar presentation.",
          stagingOrWorkup: "Review recent medications (pityriasis rosea-like drug eruption) and pregnancy status."
        },
        management: {
          firstLine: "Reassurance (spontaneous resolution in 6–8 weeks) and bland emollients.",
          alternatives: "Mild-to-moderate topical corticosteroids or oral antihistamines for significant pruritus."
        },
        redFlags: [
          "Palmar, plantar, or mucosal lesions (exclude secondary syphilis)",
          "Persistence beyond 10–12 weeks without resolution",
          "Onset during pregnancy (obstetric/specialist assessment)"
        ]
      },
      crossLinks: {
        praxis: ["2.30"]
      },
      references: [
        {
          title: "Pityriasis rosea",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/pityriasis-rosea",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "granuloma-annulare",
      name: "Granuloma Annulare",
      alternative: "GA; localised granuloma annulare; generalised granuloma annulare",
      category: "inflammatory-eczematous",
      subcategory: "papulosquamous-disorder",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L92.0", label: "Granuloma annulare", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A benign, non-infectious granulomatous dermatosis presenting most often as annular, non-scaly dermal plaques on the dorsal hands and feet.",
      clinical: "Localised GA presents as smooth, skin-coloured, pink, or violaceous firm papules coalescing into annular rings with a normal, non-scaly epidermal surface—characteristically over knuckles, dorsal hands, or feet. Generalised, subcutaneous, and perforating variants also occur; spontaneous resolution is common in localised disease.",
      dermoscopy: "May show unfocussed vessels on a pinkish-reddish background with yellowish-orange structureless areas reflecting dermal granulomas, without surface scaling.",
      differential: "Consider tinea corporis (has surface scale and positive KOH), annular lichen planus, subacute cutaneous lupus erythematosus, necrobiosis lipoidica, cutaneous sarcoidosis, and erythema annulare centrifugum.",
      treatment: "Asymptomatic localised GA can be observed given high rates of spontaneous resolution. For symptomatic or cosmetically distressing lesions, potent topical or intralesional corticosteroids (or cryotherapy) may be used; generalised refractory disease may require phototherapy or specialist systemic immunomodulators.",
      followup: "Reassess atypical, scaly, ulcerating, or rapidly progressive lesions with biopsy; in generalised GA, review metabolic/lipid history as clinically appropriate.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Annular rings of firm, smooth, non-scaly skin-coloured to violaceous dermal papules.",
          commonSites: "Dorsum of hands and feet, knuckles, ankles, and elbows (localised); trunk/limbs (generalised)."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis supported by absence of scale (KOH negative); biopsy (palisading granulomas with mucin) if atypical.",
          stagingOrWorkup: "Distinguish localised from generalised GA; exclude tinea and sarcoidosis."
        },
        management: {
          firstLine: "Observation and reassurance for asymptomatic localised lesions; potent topical or intralesional corticosteroids if treated.",
          alternatives: "Cryotherapy for small localised rings; phototherapy or specialist systemic therapy for widespread refractory disease."
        },
        redFlags: [
          "Surface scaling, ulceration, or facial involvement (exclude tinea, sarcoidosis, or mycosis fungoides)",
          "Deep subcutaneous nodules mimicking rheumatoid nodules or sarcoma",
          "Rapidly progressive generalised eruption in older adults"
        ]
      },
      crossLinks: {
        praxis: ["2.12"]
      },
      references: [
        {
          title: "Granuloma annulare",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/granuloma-annulare",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "prurigo-nodularis",
      name: "Prurigo Nodularis",
      alternative: "Chronic nodular prurigo; CNPG; Picker nodules",
      category: "inflammatory-eczematous",
      subcategory: "eczematous-dermatitis",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L28.1", label: "Prurigo nodularis", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A chronic, intensely pruritic neuro-inflammatory skin disease characterised by multiple firm, hyperkeratotic or excoriated nodules driven by the itch–scratch cycle.",
      clinical: "Presents with numerous symmetric, discrete, firm, dome-shaped hyperkeratotic, crusted, or excoriated nodules on the extensor limbs and accessible trunk, classically sparing the unreachable mid-upper back ('butterfly sign'). Screen for underlying causes of chronic pruritus including atopic dermatitis, chronic kidney or liver disease, iron deficiency, HIV, diabetes, and occult malignancy.",
      dermoscopy: "Typically shows a central pearly-white starburst/fibrotic pattern with peripheral hyperpigmentation and haemorrhagic crusts; dermoscopy helps distinguish nodules from squamous cell carcinoma or hypertrophic lichen planus.",
      differential: "Consider hypertrophic lichen planus, nodular pemphigoid, perforating dermatoses, multiple keratoacanthomas/squamous cell carcinoma, and nodular scabies.",
      treatment: "Combine gentle barrier care and itch–scratch interruption with potent-to-ultrapotent topical corticosteroids (often under occlusion) or intralesional triamcinolone for thicker nodules. Moderate-to-severe refractory disease may benefit from phototherapy (NB-UVB) or specialist systemic therapy (including approved biologics such as dupilumab or nemolizumab, or neuromodulators per chronic prurigo guidelines).",
      followup: "Monitor itch intensity, sleep quality, and underlying systemic workup; biopsy solitary enlarging, ulcerating, or treatment-refractory nodules to exclude squamous cell carcinoma or nodular pemphigoid.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Multiple symmetric, firm, hyperkeratotic, excoriated nodules with sparing of the mid-upper back ('butterfly sign').",
          commonSites: "Extensor arms and legs, upper back, shoulders, and buttocks."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis; biopsy if atypical, solitary, or to exclude nodular pemphigoid/hypertrophic lichen planus.",
          stagingOrWorkup: "Targeted chronic pruritus screen (FBC, renal/liver function, TSH, fasting glucose, ferritin, HIV/age-appropriate malignancy screen as indicated)."
        },
        management: {
          firstLine: "Potent/ultrapotent topical corticosteroids (including occlusive dressings) or intralesional steroids plus emollients.",
          alternatives: "NB-UVB phototherapy, systemic neuromodulators/immunosuppressants, or approved biologics (dupilumab, nemolizumab) in refractory disease."
        },
        redFlags: [
          "Systemic symptoms (weight loss, night sweats, lymphadenopathy) suggesting lymphoma or internal malignancy",
          "Solitary rapidly growing or ulcerating nodule (exclude squamous cell carcinoma)",
          "Severe sleep deprivation or depression"
        ]
      },
      crossLinks: {
        praxis: ["2.33"]
      },
      references: [
        {
          title: "Nodular prurigo",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/nodular-prurigo",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "nummular-eczema",
      name: "Nummular Eczema",
      alternative: "Discoid eczema; nummular dermatitis",
      category: "inflammatory-eczematous",
      subcategory: "eczematous-dermatitis",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L30.0", label: "Nummular dermatitis", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "An eczematous dermatosis characterised by sharply demarcated, coin-shaped, weeping or crusted itchy plaques, often on dry skin of the extremities.",
      clinical: "Presents as 1–5 cm round or oval ('coin-shaped') erythematous plaques studded with papulovesicles, serous oozing, and crusting—or dry scaly plaques in chronic stages—most commonly on the lower legs, extensor arms, and trunk, frequently worsened by xerosis in winter.",
      dermoscopy: "Shows clustered dotted vessels, yellowish crusts/serous exudate ('yellow clod sign'), and patchy white scaling; dermoscopy helps exclude Bowen disease (glomerular vessels) or tinea.",
      differential: "Consider tinea corporis (KOH/culture), plaque psoriasis, allergic contact dermatitis, Bowen disease (squamous cell carcinoma in situ for a solitary refractory plaque), and stasis dermatitis.",
      treatment: "Restore the skin barrier with frequent bland emollients and gentle soap-free cleansing, combined with potent topical corticosteroids during flares (or topical calcineurin inhibitors for maintenance). Treat secondary bacterial impetiginisation when clinically evident, and patch test if chronic or recurrent.",
      followup: "Review response after 2–4 weeks; if a solitary plaque persists despite potent topical corticosteroids, perform KOH/mycology and consider biopsy to exclude Bowen disease.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Sharply demarcated, coin-shaped (1–5 cm) weeping, crusted, or scaly erythematous plaques.",
          commonSites: "Lower legs, extensor forearms, dorsum of hands, and trunk."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis; KOH/fungal culture to exclude tinea; patch testing if recurrent or refractory.",
          stagingOrWorkup: "Biopsy any solitary, treatment-resistant plaque to exclude Bowen disease."
        },
        management: {
          firstLine: "Potent topical corticosteroids for acute flares alongside liberal emollients and trigger avoidance.",
          alternatives: "Topical calcineurin inhibitors for maintenance; NB-UVB phototherapy for widespread refractory disease."
        },
        redFlags: [
          "Solitary plaque failing to clear with potent topical steroids (exclude Bowen disease or tinea)",
          "Honey-coloured crusting, spreading warmth, or purulence (secondary bacterial infection)",
          "Generalised exfoliative spread"
        ]
      },
      crossLinks: {
        praxis: ["1.32"]
      },
      references: [
        {
          title: "Discoid eczema",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/discoid-eczema",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "dyshidrotic-hand-eczema",
      name: "Dyshidrotic Hand Eczema",
      alternative: "Pompholyx; acute and recurrent vesicular hand eczema; dyshidrosis",
      category: "inflammatory-eczematous",
      subcategory: "eczematous-dermatitis",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L30.1", label: "Dyshidrosis [pompholyx]", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "An intensely pruritic vesicular eczema of the palms, lateral fingers, and soles characterised by deep-seated 'tapioca-like' vesicles.",
      clinical: "Presents acutely with symmetric crops of deep-seated, tense, clear vesicles along the lateral aspects of the fingers, palms, and sometimes soles, followed by desquamation and painful fissures. Evaluate for atopy, wet-work/irritant exposure, allergic contact dermatitis (metals, fragrances, preservatives), and concomitant tinea pedis (which can trigger a vesicular 'id' reaction on the hands).",
      dermoscopy: "Dermoscopy is of limited value; it may visualise clear deep-seated vesicles beneath thick stratum corneum and excludes palmar warts or scabies burrows.",
      differential: "Consider bullous tinea pedis/manuum (perform KOH/culture), palmoplantar pustulosis, allergic contact dermatitis, herpes simplex, and scabies.",
      treatment: "Per AWMF S2k hand eczema guidelines, start with potent-to-ultrapotent topical corticosteroids (ointment or cream under short-term occlusion if needed), cool compresses for acute weeping/bullae, soap substitutes, and protective gloves with cotton liners. Refractory chronic cases may require phototherapy (PUVA/NB-UVB) or oral alitretinoin/systemic immunomodulators.",
      followup: "Arrange patch testing and mycological exclusion if recurrent or lasting >3 months; monitor for secondary bacterial infection (pustules, increasing pain, cellulitis).",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Intensely itchy, deep-seated 'tapioca-like' vesicles on palms and lateral fingers, evolving to scaling and fissures.",
          commonSites: "Lateral fingers, palms, and soles."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis; examine feet and perform KOH/culture to exclude tinea or an id reaction.",
          stagingOrWorkup: "Patch testing for allergic contact dermatitis in chronic or recurrent courses; assess occupational wet work."
        },
        management: {
          firstLine: "Potent-to-ultrapotent topical corticosteroids, barrier emollients, and irritant/allergen avoidance.",
          alternatives: "Topical calcineurin inhibitors, phototherapy (PUVA/UVB), or oral alitretinoin in severe chronic hand eczema."
        },
        redFlags: [
          "Increasing pain, purulence, honey-coloured crusting, or ascending erythema (secondary infection)",
          "Occupational disability or fissuring preventing hand use",
          "Unilateral vesicular/bullous eruption (exclude bullous tinea or herpes)"
        ]
      },
      crossLinks: {
        praxis: ["1.10"]
      },
      references: [
        {
          title: "AWMF S2k Guideline: Diagnostik, Prävention und Therapie des Handekzems (013-053)",
          organization: "AWMF / DDG",
          type: "guideline",
          year: 2023,
          version: "013-053",
          url: "https://register.awmf.org/de/leitlinien/detail/013-053",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "Dyshidrotic eczema",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/dyshidrotic-eczema",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "stasis-dermatitis",
      name: "Stasis Dermatitis",
      alternative: "Venous eczema; gravitational dermatitis; stasis eczema",
      category: "inflammatory-eczematous",
      subcategory: "eczematous-dermatitis",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "I83.1", label: "Varicose veins of lower extremities with inflammation", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "An inflammatory eczematous dermatosis of the lower legs caused by chronic venous hypertension and impaired venous return.",
      clinical: "Presents with pruritic erythema, scaling, weeping, and haemosiderin brown pigmentation around the medial malleolus and lower shins, accompanied by pitting oedema, varicosities, atrophie blanche, or lipodermatosclerosis. Bilateral warm red legs are frequently misdiagnosed as cellulitis/erysipelas.",
      dermoscopy: "May show glomerular or dotted vessels, haemosiderin brownish-orange dots/globules, and white scaling; vascular duplex ultrasound and ankle-brachial index (ABI) are the key diagnostic tests.",
      differential: "Consider cellulitis/erysipelas (usually unilateral, acute, tender, febrile), deep vein thrombosis (acute unilateral swelling/pain), allergic contact dermatitis (very common from topical leg treatments), and asteatotic eczema.",
      treatment: "Address underlying venous hypertension with leg elevation and graduated compression therapy—only after excluding significant peripheral arterial disease (check pulses/ABI). Treat active eczema flares with mild-to-moderate or potent topical corticosteroids and bland emollients, avoiding common sensitising topical antibiotics or lanolin.",
      followup: "Monitor for skin breakdown into venous leg ulcers, secondary infection, or superimposed contact allergy (patch test if worsening despite compression and topical steroids).",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Erythema, scaling, oedema, and brown haemosiderin pigmentation around the lower leg and medial malleolus.",
          commonSites: "Distal lower legs, especially gaiter area and medial malleolus (often bilateral)."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis supported by venous duplex ultrasound; measure ABI before initiating compression.",
          stagingOrWorkup: "Patch testing if dermatitis worsens with topical leg dressings/creams; exclude DVT in acute unilateral swelling."
        },
        management: {
          firstLine: "Graduated compression therapy (once arterial inflow confirmed) + leg elevation + emollients + topical corticosteroids for flares.",
          alternatives: "Vascular/phlebology referral for superficial venous ablation when indicated."
        },
        redFlags: [
          "Acute unilateral painful leg swelling (exclude deep vein thrombosis)",
          "Fever, chills, or rapidly spreading tender erythema (cellulitis/erysipelas)",
          "Absent pedal pulses or low ABI (contraindication to standard compression)"
        ]
      },
      crossLinks: {
        praxis: ["1.45"]
      },
      references: [
        {
          title: "Venous eczema",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/venous-eczema",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "intertrigo",
      name: "Intertrigo",
      alternative: "Intertriginous dermatitis; skin-fold dermatitis",
      category: "inflammatory-eczematous",
      subcategory: "eczematous-dermatitis",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L30.4", label: "Erythema intertrigo", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "An inflammatory dermatitis of opposing skin folds driven by moisture, friction, and heat, frequently complicated by secondary Candida, dermatophyte, or bacterial colonisation.",
      clinical: "Presents as symmetric erythematous, macerated, or fissured plaques in warm skin folds (inframammary, inguinal, axillary, abdominal pannus, or interdigital spaces) with burning or itching. Satellite papules/pustules suggest secondary Candida; coral-red Wood's lamp fluorescence suggests erythrasma; a sharp scaly border suggests tinea.",
      dermoscopy: "Dermoscopy is of limited value; clinical inspection, Wood's lamp examination, and KOH/microbiology swabs guide differentiation from candidiasis, erythrasma, and inverse psoriasis.",
      differential: "Consider cutaneous candidiasis, tinea cruris/pedis, erythrasma, inverse psoriasis, seborrheic dermatitis, Hailey–Hailey disease, and extramammary Paget disease (for persistent unilateral anogenital/axillary plaques).",
      treatment: "Core management is keeping folds clean, dry, and separated (moisture-wicking cotton/gauze barriers, zinc oxide barrier paste, breathable clothing, and addressing obesity/hyperhidrosis). Treat confirmed secondary infection with targeted topical antifungals or antibacterials, and use short courses of mild topical corticosteroids only for non-infectious inflammation.",
      followup: "Re-evaluate any fold plaque that fails to respond to barrier and antimicrobial measures with biopsy to exclude inverse psoriasis, Hailey–Hailey disease, or extramammary Paget disease.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Symmetric erythematous, macerated, or fissured patches in opposing skin folds.",
          commonSites: "Inframammary, inguinal, axillary, abdominal pannus, and toe webs."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis; Wood's lamp (erythrasma) and KOH/swab when secondary fungal or bacterial infection is suspected.",
          stagingOrWorkup: "Biopsy persistent, unilateral, or refractory plaques to exclude inverse psoriasis or extramammary Paget disease."
        },
        management: {
          firstLine: "Skin-fold separation, moisture reduction, gentle cleansing, and zinc oxide or barrier pastes.",
          alternatives: "Targeted topical antifungal/antibacterial therapy if secondarily infected; mild topical corticosteroid for pure inflammatory intertrigo."
        },
        redFlags: [
          "Persistent unilateral, oozing, or eczematous fold plaque (exclude extramammary Paget disease)",
          "Spreading warmth, pain, or fever (cellulitis)",
          "Recalcitrant fissured plaques with family history (exclude Hailey–Hailey disease)"
        ]
      },
      references: [
        {
          title: "Intertrigo",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/intertrigo",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "maculopapular-drug-exanthem",
      name: "Maculopapular Drug Exanthem",
      alternative: "Morbilliform drug eruption; drug-induced exanthem",
      category: "inflammatory-eczematous",
      subcategory: "urticarial-disorder",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L27.0", label: "Generalized skin eruption due to drugs and medicaments", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "The most common cutaneous adverse drug reaction, presenting as a symmetric morbilliform eruption of erythematous macules and papules typically 4–14 days after starting a culprit medication.",
      clinical: "Presents with symmetric, pruritic, blanching erythematous macules and papules starting on the trunk and spreading centrifugally to the limbs. Construct a precise drug timeline covering the preceding 8 weeks (including over-the-counter and herbal agents). Always examine mucosae, palms/soles, lymph nodes, and vital signs to exclude severe cutaneous adverse reactions (SCARs) such as DRESS, SJS/TEN, or AGEP.",
      dermoscopy: "Dermoscopy is not diagnostic; clinical morphology, drug timeline, and exclusion of SCAR danger signs govern evaluation.",
      differential: "Consider viral exanthem (EBV, enterovirus, HIV seroconversion), DRESS syndrome (facial oedema, fever, eosinophilia, transaminitis), early SJS/TEN (skin pain, mucosal erosions, dusky/atypical targets, Nikolsky sign), secondary syphilis, and graft-versus-host disease.",
      treatment: "Identify and discontinue the suspected culprit drug whenever clinically safe (arranging a safe alternative for essential therapy). Uncomplicated exanthems are managed symptomatically with bland emollients, moderate-to-potent topical corticosteroids, and oral antihistamines; any SCAR warning sign requires immediate cessation of all non-essential drugs and urgent hospital/specialist assessment.",
      followup: "Reassess within 48–72 hours for progression; document the confirmed/suspected culprit drug clearly in the patient's medical record and allergy alert.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Symmetric blanching erythematous macules and papules coalescing on the trunk.",
          commonSites: "Trunk and proximal extremities, spreading distally; mucosae spared in simple exanthem."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis based on drug exposure timeline (typically 4–14 days; up to 6–8 weeks for DRESS) and exclusion of SCARs.",
          stagingOrWorkup: "Check FBC (eosinophilia), liver/renal function if fever, facial oedema, lymphadenopathy, or extensive rash is present."
        },
        management: {
          firstLine: "Prompt withdrawal of the culprit drug plus symptomatic topical corticosteroids and oral antihistamines.",
          alternatives: "Urgent inpatient/specialist care and systemic therapy if SCAR features (DRESS, SJS/TEN) are suspected."
        },
        redFlags: [
          "Mucosal erosions, skin pain, blistering, or positive Nikolsky sign (SJS/TEN)",
          "Facial oedema, high fever, lymphadenopathy, eosinophilia, or elevated transaminases (DRESS)",
          "Widespread pustules (AGEP)"
        ]
      },
      crossLinks: {
        praxis: ["2.2"]
      },
      references: [
        {
          title: "Morbilliform drug reaction",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/morbilliform-drug-reaction",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "fixed-drug-eruption",
      name: "Fixed Drug Eruption",
      alternative: "FDE; localised fixed drug reaction; generalised bullous fixed drug eruption",
      category: "inflammatory-eczematous",
      subcategory: "urticarial-disorder",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L27.0", label: "Generalized skin eruption due to drugs and medicaments", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A distinctive cell-mediated drug reaction that recurs at the exact same anatomical site(s) upon each re-exposure to the culprit drug, healing with residual hyperpigmentation.",
      clinical: "Presents hours to days after drug intake as one or a few sharply demarcated, round-to-oval dusky-red or violaceous plaques—sometimes with central blistering—on the lips, genitalia, hands, feet, or trunk, leaving persistent slate-grey or brown post-inflammatory hyperpigmentation. Common culprits include NSAIDs, sulfonamides, tetracyclines, and paracetamol.",
      dermoscopy: "May show brownish-grey dots/globules over a violaceous-erythematous background corresponding to dermal melanophages; clinical history of site-specific recurrence is key.",
      differential: "Consider erythema multiforme, herpes simplex (especially on lips or genitalia), bullous pemphigoid, arthropod bite reaction, and—for generalised bullous FDE—SJS/TEN.",
      treatment: "Discontinue and strictly avoid the culprit drug (and cross-reacting agents). Localised lesions are treated symptomatically with potent topical corticosteroids and bland wound care for erosions; generalised bullous FDE requires urgent specialist/inpatient evaluation to distinguish from SJS/TEN.",
      followup: "Provide written drug-avoidance documentation; patch testing on the previously involved site may help confirm the culprit when multiple drugs are implicated.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Sharply demarcated, round-to-oval dusky-red/violaceous plaques (± central blister) recurring at identical sites.",
          commonSites: "Lips, oral mucosa, genitalia, hands, feet, and trunk."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis from characteristic morphology and site-specific recurrence after drug exposure.",
          stagingOrWorkup: "Detailed medication history (including intermittent OTC analgesics); biopsy if bullous or atypical."
        },
        management: {
          firstLine: "Immediate cessation and permanent avoidance of the culprit drug plus potent topical corticosteroids.",
          alternatives: "Urgent specialist care for generalised bullous fixed drug eruption or mucosal involvement."
        },
        redFlags: [
          "Widespread blistering or mucosal erosions (generalised bullous FDE vs SJS/TEN)",
          "Repeated recurrences from unrecognised intermittent OTC analgesic use",
          "Fever or systemic toxicity"
        ]
      },
      references: [
        {
          title: "Fixed drug eruption",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/fixed-drug-eruption",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "erythema-multiforme",
      name: "Erythema Multiforme",
      alternative: "EM; erythema multiforme minor; erythema multiforme major",
      category: "inflammatory-eczematous",
      subcategory: "urticarial-disorder",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L51.9", label: "Erythema multiforme, unspecified", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "An acute, immune-mediated mucocutaneous reaction characterised by typical acrally distributed three-zone 'target' lesions, most commonly triggered by herpes simplex virus or Mycoplasma pneumoniae.",
      clinical: "Presents with symmetrically distributed, sharply demarcated typical target ('iris') lesions with three concentric zones (dark/vesicular centre, pale oedematous middle ring, erythematous outer ring) favouring the dorsal hands, palms, soles, elbows, and knees. Distinguish EM minor (minimal/no mucosal involvement) from EM major (≥1 mucosal site—oral, ocular, or genital—with systemic symptoms).",
      dermoscopy: "Dermoscopy is not routinely required; clinical recognition of typical three-zone targets and mucosal examination are central.",
      differential: "Consider Stevens–Johnson syndrome / toxic epidermal necrolysis (flat atypical targets on trunk, widespread epidermal detachment), urticaria, fixed drug eruption, viral exanthem, and bullous pemphigoid.",
      treatment: "Identify and treat underlying triggers (such as HSV or Mycoplasma pneumoniae) and stop any suspected culprit drug. Mild cutaneous EM is managed supportively with potent topical corticosteroids and oral antihistamines; EM major with painful oral/ocular erosions warrants prompt specialist assessment for systemic corticosteroids, hydration, and ophthalmology review. Recurrent HSV-associated EM may benefit from prophylactic oral antivirals.",
      followup: "Monitor mucosal hydration and eye symptoms closely in EM major; evaluate frequent recurrences for subclinical HSV reactivation.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Typical raised three-zone concentric target lesions (± central vesicle/crust) and mucosal erosions in EM major.",
          commonSites: "Dorsal hands, palms, soles, extensor limbs; oral, ocular, and genital mucosae in EM major."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis; HSV/Mycoplasma testing as indicated; biopsy if atypical to exclude SJS or autoimmune blistering disease.",
          stagingOrWorkup: "Assess mucosal involvement (oral, ocular, genital) and systemic status to distinguish EM minor from EM major and SJS."
        },
        management: {
          firstLine: "Treat underlying trigger (e.g. HSV/Mycoplasma) + potent topical corticosteroids and supportive care for EM minor.",
          alternatives: "Systemic corticosteroids, specialist/ophthalmology care for EM major; suppressive oral aciclovir/valaciclovir for recurrent HSV-triggered EM."
        },
        redFlags: [
          "Ocular pain, conjunctival injection, or visual symptoms (urgent ophthalmology)",
          "Severe oral erosions impairing fluid intake",
          "Atypical flat targets with trunk predominance or skin detachment (exclude SJS/TEN)"
        ]
      },
      references: [
        {
          title: "Erythema multiforme",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/erythema-multiforme",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "erythema-migrans",
      name: "Erythema Migrans",
      alternative: "Cutaneous Lyme borreliosis; erythema chronicum migrans; EM",
      category: "infectious-infestation",
      subcategory: "bacterial-infection",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "A69.2", label: "Lyme disease", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "The hallmark early localised cutaneous manifestation of Lyme borreliosis (Borrelia burgdorferi sensu lato), presenting as an expanding erythematous patch 3–30 days after a tick bite.",
      clinical: "Presents as a slowly centrifugally expanding, sharply demarcated erythematous macule or patch ≥5 cm in diameter (often with central clearing—'bull's-eye' appearance—or homogeneous erythema) 3–30 days after a tick bite. Serology is NOT required for typical erythema migrans and is frequently negative in early disease; treat promptly on clinical grounds.",
      dermoscopy: "Dermoscopy is not diagnostic; clinical diameter (≥5 cm), centrifugal expansion, and exposure history guide diagnosis.",
      differential: "Consider immediate arthropod bite hypersensitivity (<48 hours, <5 cm, pruritic), tinea corporis (has peripheral scale and positive KOH), granuloma annulare, fixed drug eruption, and erysipelas/cellulitis.",
      treatment: "Per European/AWMF cutaneous Lyme borreliosis guidelines, treat clinically confirmed erythema migrans promptly with oral doxycycline (typically 100 mg twice daily for 10–14 days in non-pregnant adults and children ≥9 years) or oral amoxicillin (in young children and pregnancy) or cefuroxime axetil.",
      followup: "Confirm resolution of erythema and monitor for disseminated signs (multiple erythema migrans, facial palsy, radiculitis, AV block, Lyme arthritis).",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Slowly expanding, sharply demarcated erythematous patch ≥5 cm (± central clearing) days to weeks after tick bite.",
          commonSites: "Lower extremities, groin, axillae, trunk; head/neck in children."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis; do not wait for or rely on serology in typical early erythema migrans.",
          stagingOrWorkup: "Screen for multiple lesions or neurological, cardiac, or articular symptoms."
        },
        management: {
          firstLine: "Oral doxycycline (non-pregnant adults/≥9 years) or oral amoxicillin (pregnancy/<9 years) per guideline duration.",
          alternatives: "Oral cefuroxime axetil if first-line agents are contraindicated."
        },
        redFlags: [
          "Multiple erythema migrans lesions (early disseminated borreliosis)",
          "Facial nerve palsy, radicular pain, or meningitis signs (neuroborreliosis)",
          "Syncope, palpitations, or AV conduction block (Lyme carditis)"
        ]
      },
      crossLinks: {
        praxis: ["2.9"]
      },
      references: [
        {
          title: "Lyme disease",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/lyme-disease",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "secondary-syphilis",
      name: "Secondary Syphilis",
      alternative: "Lues II; Treponema pallidum secondary stage",
      category: "infectious-infestation",
      subcategory: "bacterial-infection",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "A51.3", label: "Other secondary syphilis of skin and mucous membranes", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "The systemic haematogenous dissemination stage of Treponema pallidum infection, known as 'the great imitator', presenting with polymorphous mucocutaneous eruptions.",
      clinical: "Develops weeks to months after primary chancre with a non-pruritic (occasionally pruritic) symmetric maculopapular or papulosquamous rash classically involving the palms and soles, alongside generalised lymphadenopathy, condylomata lata in moist folds, oral 'mucous patches', and 'moth-eaten' alopecia. Always screen for HIV and other STIs and ask about neurological, ocular, or otological symptoms.",
      dermoscopy: "May show brownish-red macules/papules with a peripheral collarette of scale (Biett sign) and dotted/linear vessels on palmar/plantar lesions; diagnosis always requires serological confirmation.",
      differential: "Consider pityriasis rosea, guttate psoriasis, drug exanthem, viral exanthem, lichen planus, and tinea.",
      treatment: "Per AWMF S2k/STI guidelines, first-line treatment for early syphilis (primary, secondary, early latent) is a single intramuscular dose of benzathine benzylpenicillin 2.4 million IU (1.2 million IU in each buttock). Warn about the Jarisch–Herxheimer reaction; manage penicillin allergy, pregnancy, or neuro-/ocular syphilis per specialist STI protocols, and arrange partner notification/testing.",
      followup: "Quantitative non-treponemal serology (RPR/VDRL) at 3, 6, and 12 months to document ≥4-fold titre decline; urgent CSF/specialist assessment if neuro-ocular/otological symptoms exist.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Symmetric copper-coloured maculopapular/papulosquamous rash with palmar/plantar lesions, condylomata lata, and mucous patches.",
          commonSites: "Trunk, palms, soles, oral/genital mucosae, and scalp ('moth-eaten' alopecia)."
        },
        diagnostics: {
          confirmation: "Combined treponemal (TPPA/FTA-ABS/ELISA) and quantitative non-treponemal (RPR/VDRL) serology.",
          stagingOrWorkup: "Mandatory HIV and STI screening; assess for neurological, ocular, or otological involvement."
        },
        management: {
          firstLine: "Single-dose intramuscular benzathine benzylpenicillin 2.4 million IU per STI guidelines.",
          alternatives: "Doxycycline (non-pregnant penicillin-allergic adults) or desensitisation in pregnancy; IV penicillin for neurosyphilis."
        },
        redFlags: [
          "Visual changes, uveitis, hearing loss, headache, or cranial nerve palsy (ocular/neurosyphilis)",
          "Syphilis in pregnancy (risk of congenital syphilis; specialist management)",
          "HIV co-infection"
        ]
      },
      crossLinks: {
        praxis: ["2.35"]
      },
      references: [
        {
          title: "AWMF S2k Guideline: Diagnostik und Therapie der Syphilis (059-002)",
          organization: "AWMF / DSTIG / DDG",
          type: "guideline",
          year: 2021,
          version: "059-002",
          url: "https://register.awmf.org/de/leitlinien/detail/059-002",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "Syphilis",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/syphilis",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "pediculosis-capitis",
      name: "Pediculosis Capitis",
      alternative: "Head lice infestation; Pediculus humanus capitis",
      category: "infectious-infestation",
      subcategory: "parasitic-infestation",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "B85.0", label: "Pediculosis due to Pediculus humanus capitis", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "An ectoparasitic scalp infestation caused by the human head louse (Pediculus humanus capitis), transmitted primarily by direct head-to-head contact.",
      clinical: "Causes scalp pruritus (from sensitisation to louse saliva), excoriations, and occasional occipital/cervical lymphadenopathy or secondary impetiginisation, particularly behind the ears and at the nape of the neck. Active infestation requires finding live moving lice—most reliably via wet combing with conditioner and a fine-toothed nit comb—because empty egg cases (nits) alone may reflect past treated infestation.",
      dermoscopy: "Entodermoscopy clearly distinguishes viable oval brown nits containing embryos from empty translucent egg cases and hair casts (pseudonits), and can visualise live lice.",
      differential: "Consider seborrheic dermatitis (dandruff scales slide freely along the hair shaft), hair casts (pseudonits), piedra, and impetigo.",
      treatment: "Treat only confirmed active infestation (live lice) using an approved pediculicide—such as physical-acting dimeticone or topical permethrin/pyrethrin per product label—combined with systematic wet combing, and repeat treatment on day 7–10 (typically day 8–10) to eliminate newly hatched nymphs. Screen close household contacts simultaneously and treat only those with live lice.",
      followup: "Re-comb wet hair after completing the two-application cycle to confirm clearance; evaluate for resistance or re-infestation from untreated contacts if live lice persist.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Scalp pruritus, nape/postauricular excoriations, live lice, and firmly attached oval nits.",
          commonSites: "Scalp, especially retroauricular and occipital areas."
        },
        diagnostics: {
          confirmation: "Detection of live moving lice by wet combing with a fine-toothed nit comb (nits alone are insufficient).",
          stagingOrWorkup: "Check household/close contacts; inspect for secondary bacterial impetiginisation."
        },
        management: {
          firstLine: "Dimeticone or topical pediculicide per label + systematic wet combing, repeated after 7–10 days.",
          alternatives: "Mechanical wet combing every 3–4 days for ≥2 weeks when chemical pediculicides are avoided."
        },
        redFlags: [
          "Extensive scalp crusting, purulence, or fever (secondary bacterial infection)",
          "Eyelash involvement (consider Pthirus pubis and assess context in children)",
          "Persistent live lice despite adherent two-step treatment"
        ]
      },
      crossLinks: {
        praxis: ["2.27"]
      },
      references: [
        {
          title: "Head lice",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/head-lice",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "melasma",
      name: "Melasma",
      alternative: "Chloasma; mask of pregnancy",
      category: "pigmentary",
      subcategory: "benign-pigmented-lesion",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L81.1", label: "Chloasma", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A common acquired, chronic disorder of facial hyperpigmentation presenting as symmetric brown-to-grey-brown patches driven by UV/visible light, hormones, and genetic predisposition.",
      clinical: "Presents as symmetric, irregularly bordered light-to-dark brown or grey-brown patches on the centrofacial (cheeks, forehead, upper lip, nose), malar, or mandibular areas, commonly triggered or worsened by sun exposure, pregnancy, or combined oral contraceptives. Ask about phototoxic drugs and irritating cosmetics.",
      dermoscopy: "Shows a diffuse light-to-dark brown reticular or pseudo-reticular network sparing follicular openings and sweat-gland ostia, often with telangiectasia; absence of asymmetric follicular pigmentation helps distinguish from lentigo maligna.",
      differential: "Consider post-inflammatory hyperpigmentation, solar lentigo, lentigo maligna (especially if unilateral or asymmetric), drug-induced pigmentation, and exogenous ochronosis.",
      treatment: "Strict, daily broad-spectrum photoprotection covering UVA, UVB, and visible light (tinted sunscreens with iron oxides) is foundational. First-line topical lightening options include triple-combination cream (hydroquinone, tretinoin, mild corticosteroid) or azelaic acid, kojic acid, cysteamine, or thiamidol; avoid hydroquinone and retinoids in pregnancy.",
      followup: "Set realistic expectations (chronic tendency to relapse with UV exposure) and reassess any unilateral, growing, or dermoscopically atypical facial macule to exclude lentigo maligna.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Symmetric, irregular light-to-dark brown or grey-brown macules and patches.",
          commonSites: "Centrofacial (cheeks, forehead, upper lip, nose) and malar regions."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis supported by Wood's lamp and dermoscopy (sparing of follicular openings).",
          stagingOrWorkup: "Review pregnancy, hormonal contraception, phototoxic drugs, and cosmetic irritation."
        },
        management: {
          firstLine: "Strict daily broad-spectrum + visible-light (tinted iron-oxide) photoprotection.",
          alternatives: "Topical depigmenting agents (e.g. triple-combination cream, azelaic acid, thiamidol, cysteamine); pregnancy-safe regimens only when pregnant."
        },
        redFlags: [
          "Unilateral, asymmetric, or rapidly changing pigmented facial patch (exclude lentigo maligna)",
          "Blue-black slate discolouration after prolonged unsupervised hydroquinone (exogenous ochronosis)"
        ]
      },
      crossLinks: {
        praxis: ["1.28"]
      },
      references: [
        {
          title: "Melasma",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/melasma",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "morphea",
      name: "Morphea",
      alternative: "Localised scleroderma; circumscribed scleroderma",
      category: "autoimmune-connective-immunobullous",
      subcategory: "connective-tissue-disorder",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "L94.0", label: "Localized scleroderma [morphea]", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "An idiopathic fibrosing disorder of the skin and subcutaneous tissue—distinct from systemic sclerosis—causing indurated ivory-white plaques with an active violaceous border.",
      clinical: "Circumscribed morphea presents with one or more oval, indurated, hairless, shiny ivory-white plaques surrounded by a violaceous-erythematous 'lilac ring' during the active inflammatory phase. Linear morphea ('en coup de sabre' on the scalp/forehead or across extremity joints) and generalised/deep subtypes can cause limb-length discrepancy, joint contractures, facial hemiatrophy, or ocular/CNS involvement.",
      dermoscopy: "May show whitish fibrotic beams, structureless ivory areas, loss of follicular openings, and linear vessels; deep/linear extent is assessed clinically and with ultrasound or MRI.",
      differential: "Consider systemic sclerosis (assess for Raynaud phenomenon, sclerodactyly, nailfold capillaroscopy, visceral involvement), lichen sclerosus, lipodermatosclerosis, erythema migrans, and radiation fibrosis.",
      treatment: "Per AWMF S2k guidelines, active superficial circumscribed plaques are treated with potent topical corticosteroids (or topical calcineurin inhibitors) and/or UVA1/NB-UVB phototherapy. Active linear, deep, generalised, or functionally threatening morphea requires early systemic therapy—typically methotrexate (often with an initial systemic corticosteroid bridge)—plus physiotherapy to prevent contractures.",
      followup: "Monitor disease activity (lilac ring, new/expanding lesions) versus residual damage (atrophy, dyspigmentation); involve neurology, ophthalmology, or orthopaedics for craniofacial or periarticular linear disease.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Indurated ivory-white plaques with a violaceous ('lilac') active border; linear bands in linear morphea.",
          commonSites: "Trunk (circumscribed); limbs or forehead/scalp ('en coup de sabre' in linear subtype)."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis supported by deep skin biopsy (including subcutis) when uncertain; ultrasound/MRI for deep/linear disease.",
          stagingOrWorkup: "Exclude systemic sclerosis (Raynaud, nailfold capillaroscopy); ophthalmology/neurology MRI if craniofacial linear morphea."
        },
        management: {
          firstLine: "Potent topical corticosteroids or phototherapy (UVA1/NB-UVB) for limited active plaque morphea.",
          alternatives: "Early systemic methotrexate (± systemic corticosteroid bridge) for active linear, deep, or generalised morphea."
        },
        redFlags: [
          "Linear plaque crossing a joint (risk of contracture or limb growth disturbance)",
          "Craniofacial 'en coup de sabre' lesion (risk of ocular or CNS involvement)",
          "Raynaud phenomenon, sclerodactyly, or dysphagia (exclude systemic sclerosis)"
        ]
      },
      crossLinks: {
        praxis: ["2.39"]
      },
      references: [
        {
          title: "AWMF S2k Guideline: Diagnostik und Therapie der zirkumskripten Sklerodermie (013-066)",
          organization: "AWMF / DDG",
          type: "guideline",
          year: 2016,
          version: "013-066",
          url: "https://register.awmf.org/de/leitlinien/detail/013-066",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "Morphoea",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/morphoea",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "cutaneous-sarcoidosis",
      name: "Cutaneous Sarcoidosis",
      alternative: "Skin sarcoidosis; lupus pernio; scar sarcoidosis",
      category: "autoimmune-connective-immunobullous",
      subcategory: "connective-tissue-disorder",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "D86.3", label: "Sarcoidosis of skin", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "Cutaneous manifestations of sarcoidosis—a multisystem non-caseating granulomatous disorder—presenting with polymorphous red-brown papules, plaques, or infiltrated scars.",
      clinical: "Specific lesions (containing non-caseating granulomas) include red-brown or violaceous papules/plaques on the face, trunk, or old scars/tattoos, and violaceous nose/cheek plaques (lupus pernio, associated with upper airway/pulmonary disease). Erythema nodosum is the most common non-specific reactive skin sign (Löfgren syndrome with hilar lymphadenopathy and arthritis).",
      dermoscopy: "Classically shows translucent yellowish-orange ('apple-jelly') globules or structureless areas with linear/branching vessels; biopsy is required to confirm non-caseating granulomas and exclude infections.",
      differential: "Consider cutaneous tuberculosis (lupus vulgaris), granuloma annulare, rosacea/granulomatous rosacea, cutaneous lymphoma, foreign-body granuloma, and leprosy.",
      treatment: "Screen all patients for systemic involvement (chest imaging, pulmonary function, ECG, serum calcium/ACE, liver/renal tests, and ophthalmology). Limited cutaneous lesions may respond to potent/intralesional corticosteroids or topical tacrolimus; disfiguring (lupus pernio) or systemic disease requires oral corticosteroids and steroid-sparing agents (methotrexate, hydroxychloroquine, or anti-TNF therapy).",
      followup: "Regular multidisciplinary follow-up for pulmonary, ocular, cardiac, and calcium monitoring, as systemic disease can evolve over time.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Red-brown or violaceous 'apple-jelly' papules, plaques, infiltrated old scars, or lupus pernio.",
          commonSites: "Face (nose, cheeks, eyelids), old scars/tattoos, neck, and upper back."
        },
        diagnostics: {
          confirmation: "Skin biopsy showing non-caseating ('naked') epithelioid granulomas with exclusion of mycobacterial/fungal infection.",
          stagingOrWorkup: "Mandatory systemic screen: chest X-ray/CT, ECG, ophthalmology exam, serum calcium, renal/liver panel, and pulmonary assessment."
        },
        management: {
          firstLine: "Potent topical or intralesional corticosteroids for limited cutaneous lesions.",
          alternatives: "Hydroxychloroquine, methotrexate, or systemic corticosteroids (plus anti-TNF in refractory lupus pernio/systemic disease)."
        },
        redFlags: [
          "Visual symptoms or uveitis (ocular sarcoidosis)",
          "Palpitations, syncope, or conduction block (cardiac sarcoidosis)",
          "Dyspnoea, hypercalcaemia, or lupus pernio (upper airway involvement)"
        ]
      },
      references: [
        {
          title: "Sarcoidosis",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/sarcoidosis",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "primary-hyperhidrosis",
      name: "Primary Hyperhidrosis",
      alternative: "Primary focal hyperhidrosis; idiopathic focal hyperhidrosis",
      category: "other",
      subcategory: "seborrheic-disorder",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "R61.0", label: "Localized hyperhidrosis", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "Idiopathic, bilateral symmetric excessive sweating exceeding thermoregulatory needs, most commonly affecting the axillae, palms, soles, or craniofacial skin.",
      clinical: "Diagnostic criteria include focal, visible, excessive sweating for ≥6 months without an apparent secondary cause, plus at least two of: bilateral symmetry, impairment of daily activities, ≥1 episode/week, onset before age 25, positive family history, and cessation during sleep. Assess severity with the Hyperhidrosis Disease Severity Scale (HDSS).",
      dermoscopy: "Dermoscopy is not useful for primary hyperhidrosis; diagnosis is clinical, supported by Minor starch–iodine test or gravimetry when mapping treatment fields.",
      differential: "Always exclude secondary hyperhidrosis (hyperthyroidism, diabetes/hypoglycaemia, phaeochromocytoma, lymphoma/malignancy, chronic infection, medications such as SSRIs/antidepressants, or neurological causes if asymmetric/unilateral).",
      treatment: "Per AWMF S1 guidelines, first-line treatment is topical aluminium chloride hexahydrate antiperspirants (applied to dry skin at night). Second-line options by site include tap-water iontophoresis (palms/soles), intradermal botulinum toxin A (axillae/palms), topical anticholinergics (glycopyrronium), or oral anticholinergics/microwave thermolysis; surgical sympathectomy is reserved for severe refractory cases.",
      followup: "Review efficacy and local irritation; investigate promptly if night sweats, weight loss, fever, or unilateral sweating develop.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Bilateral symmetric excessive focal sweating with normal skin (or secondary maceration), absent during sleep.",
          commonSites: "Axillae, palms, soles, and forehead/scalp."
        },
        diagnostics: {
          confirmation: "Clinical diagnosis using focal diagnostic criteria and HDSS; Minor starch–iodine test if mapping.",
          stagingOrWorkup: "Exclude secondary hyperhidrosis if late-onset, generalised, asymmetric, or accompanied by night sweats."
        },
        management: {
          firstLine: "Topical aluminium chloride antiperspirants applied to dry skin at bedtime.",
          alternatives: "Tap-water iontophoresis (palms/soles), intradermal botulinum toxin A (axillae), topical/oral anticholinergics."
        },
        redFlags: [
          "Nocturnal sweating (night sweats), unexplained weight loss, or fever",
          "Asymmetric or unilateral sweating (neurological/thoracic lesion)",
          "Late onset in adulthood or generalised sweating"
        ]
      },
      crossLinks: {
        praxis: ["1.18"],
        handouts: ["1.18"]
      },
      references: [
        {
          title: "AWMF S1 Guideline: Definition und Therapie der primären Hyperhidrose (013-044)",
          organization: "AWMF / DDG",
          type: "guideline",
          year: 2023,
          version: "013-044",
          url: "https://register.awmf.org/de/leitlinien/detail/013-044",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "Hyperhidrosis",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/hyperhidrosis",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    },
    {
      reviewStatus: "clinician review required",
      clinicalReview: null,
      id: "venous-leg-ulcer",
      name: "Venous Leg Ulcer",
      alternative: "Ulcus cruris venosum; venous stasis ulcer",
      category: "other",
      subcategory: "vascular-neoplasm",
      coding: {
        diagnoses: [
          { system: "ICD-10 WHO", version: "2019", code: "I83.0", label: "Varicose veins of lower extremities with ulcer", note: null }
        ],
        icdo: null,
        icdoApplicability: "not established",
        verificationNote: null
      },
      description: "A chronic, full-thickness skin defect of the lower leg—most often around the medial malleolus—caused by sustained ambulatory venous hypertension.",
      clinical: "Typically presents as a shallow, irregularly shaped, granulating or fibrinous ulcer over the medial gaiter area, surrounded by stasis dermatitis, haemosiderin pigmentation, lipodermatosclerosis, or atrophie blanche. Always assess arterial perfusion (pedal pulses and ankle-brachial index, ABI) and venous duplex ultrasound before initiating compression.",
      dermoscopy: "Dermoscopy is not the primary tool for venous ulcers, though it may help inspect wound-edge atypia when Marjolin ulcer (squamous cell carcinoma) or basal cell carcinoma is suspected; biopsy any refractory or rolled-edge ulcer.",
      differential: "Consider arterial or mixed arteriovenous ulcer, diabetic/neuropathic ulcer, pyoderma gangrenosum (violaceous undermined border, pathergy), vasculitic ulcer, and ulcerated squamous or basal cell carcinoma.",
      treatment: "Per AWMF S2k venous leg ulcer guidelines, cornerstone therapy is medical compression therapy (multi-component bandages or ulcer stocking systems) once significant peripheral arterial disease is excluded, paired with moist wound care, debridement, periwound skin protection, and early superficial venous intervention (endovenous ablation/sclerotherapy) to accelerate healing and prevent recurrence.",
      followup: "Monitor ulcer size every 4 weeks; biopsy any ulcer failing to improve after 6–12 weeks of adequate compression or showing raised/rolled margins to exclude malignancy.",
      clinicalProfile: {
        schemaVersion: 1,
        presentation: {
          typicalLesions: "Shallow irregular ulcer with surrounding stasis changes (haemosiderin, lipodermatosclerosis, atrophie blanche).",
          commonSites: "Medial malleolus and lower gaiter area of the leg."
        },
        diagnostics: {
          confirmation: "Clinical evaluation + venous duplex ultrasound + mandatory ABI/arterial assessment before compression.",
          stagingOrWorkup: "Biopsy non-healing (>6–12 weeks) or atypical ulcers to exclude SCC, BCC, or pyoderma gangrenosum."
        },
        management: {
          firstLine: "Medical compression therapy (after excluding critical arterial ischaemia) + moist wound dressings + periwound barrier care.",
          alternatives: "Vascular/phlebology referral for superficial venous ablation; modified light compression in mixed arterial-venous disease."
        },
        redFlags: [
          "Severe pain, cold/pale foot, absent pulses, or ABI <0.5 (critical limb ischaemia)",
          "Spreading cellulitis, fever, or systemic sepsis",
          "Rolled/exophytic border or failure to heal after 3 months (biopsy to exclude Marjolin ulcer / SCC)"
        ]
      },
      crossLinks: {
        praxis: ["2.37"]
      },
      references: [
        {
          title: "AWMF S2k Guideline: Diagnostik und Therapie des Ulcus cruris venosum (091-001)",
          organization: "AWMF / DGP / DDG",
          type: "guideline",
          year: 2024,
          version: "091-001",
          url: "https://register.awmf.org/de/leitlinien/detail/091-001",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "Leg ulcer",
          organization: "DermNet",
          type: "clinical reference",
          year: null,
          version: null,
          url: "https://dermnetnz.org/topics/leg-ulcer",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        },
        {
          title: "ICD-10 Version: 2019",
          organization: "World Health Organization",
          type: "official classification",
          year: null,
          version: "2019",
          url: "https://icd.who.int/browse10/2019/en",
          doi: null,
          metadataCheckedAt: "2026-12-05"
        }
      ]
    }
  ];

  const added = outpatientRecords.filter(r => !existingIds.has(r.id));
  if (added.length) {
    window.DOCUTIS_DATA = Object.freeze({
      ...data,
      diseases: Object.freeze([...data.diseases, ...added])
    });
  }
  window.DOCUTIS_OUTPATIENT_IDS = Object.freeze(outpatientRecords.map(r => r.id));
  if (typeof window.DOCUTIS_REFRESH_REFERENCE === "function") window.DOCUTIS_REFRESH_REFERENCE();
}());
