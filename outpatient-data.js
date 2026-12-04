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
