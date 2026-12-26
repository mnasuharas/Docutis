/* Two optional assessment levels. STANDARD asks for the disease group (taxonomy.js). ADVANCED also asks for the specific
   documented diagnosis, but only where something visible in the images can support it.
   A label is not asked for when it rests on tissue, history or course, when the source itself is unspecific, or when it overlaps its neighbour.
   DRAFT: proposed mapping, no clinician has approved it. Reasons for each row: review/clinical-review-data.js. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory();
  else (root.DLE = root.DLE || {}).levels = factory();
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  const LEVELS = Object.freeze(["standard", "advanced"]);
  const STATUS = "draft_not_clinician_approved";
  // Why a recorded label may or may not be asked for. Only "site" and "morphology" can be asked.
  const SUPPORT = Object.freeze(["site", "morphology", "tissue", "history", "unspecified", "overlap", "reference"]);
  // Specific diagnoses that can be offered: [id, group, names en / tr / de]
  const ENTITIES = [
    ["acral-melanoma", "melanoma", ["Acral melanoma (palm or sole)", "Akral melanom (avuç içi veya ayak tabanı)", "Akrales Melanom (Handfläche oder Fußsohle)"]],
    ["nail-unit-melanoma", "melanoma", ["Nail-unit melanoma", "Tırnak ünitesi melanomu", "Melanom der Nageleinheit"]],
    ["amelanotic-melanoma", "melanoma", ["Amelanotic melanoma", "Amelanotik melanom", "Amelanotisches Melanom"]],
    ["oral-mucosal-melanoma", "melanoma", ["Oral mucosal melanoma", "Oral mukozal melanom", "Orales Schleimhautmelanom"]],
    ["acral-nevus", "melanocytic-nevus", ["Acral melanocytic nevus (palm or sole)", "Akral melanositik nevüs (avuç içi veya ayak tabanı)", "Akraler melanozytärer Nävus (Handfläche oder Fußsohle)"]],
    ["nail-unit-nevus", "melanocytic-nevus", ["Nail-unit nevus", "Tırnak ünitesi nevüsü", "Nävus der Nageleinheit"]],
    ["nodular-bcc", "basal-cell-carcinoma", ["Nodular basal cell carcinoma", "Nodüler bazal hücreli karsinom", "Noduläres Basalzellkarzinom"]],
    ["superficial-bcc", "basal-cell-carcinoma", ["Superficial basal cell carcinoma", "Yüzeyel bazal hücreli karsinom", "Superfizielles Basalzellkarzinom"]],
    ["solar-lentigo-common", "solar-lentigo", ["Solar lentigo", "Solar lentigo", "Solare Lentigo"]],
    ["ink-spot-lentigo", "solar-lentigo", ["Ink spot lentigo", "Mürekkep lekesi lentigo", "Tintenfleck-Lentigo"]],
    ["subungual-haemorrhage", "cutaneous-haemorrhage", ["Subungual haemorrhage", "Subungual hemoraji", "Subunguale Hämorrhagie"]],
    ["subcorneal-haematoma", "cutaneous-haemorrhage", ["Subcorneal haematoma", "Subkorneal hematom", "Subkorneales Hämatom"]],
    ["bowen-skin", "squamous-cell-carcinoma-in-situ", ["Bowen disease of the skin", "Deride Bowen hastalığı", "Morbus Bowen der Haut"]],
    ["nail-unit-scc-in-situ", "squamous-cell-carcinoma-in-situ", ["Squamous cell carcinoma in situ of the nail unit", "Tırnak ünitesinde skuamöz hücreli karsinom in situ", "Plattenepithelkarzinom in situ der Nageleinheit"]],
    ["plaque-psoriasis", "psoriasis", ["Plaque psoriasis", "Plak psoriazis", "Plaque-Psoriasis"]],
    ["palmoplantar-psoriasis", "psoriasis", ["Palmoplantar psoriasis", "Palmoplantar psoriazis", "Palmoplantare Psoriasis"]],
    ["cutaneous-lichen-planus", "lichen-planus", ["Lichen planus of the skin", "Deri liken planusu", "Lichen planus der Haut"]],
    ["erosive-oral-lichen-planus", "lichen-planus", ["Erosive oral lichen planus", "Eroziv oral liken planus", "Erosiver oraler Lichen planus"]]
  ];
  // Every recorded label of the 18 groups with several labels: [label, specific diagnosis or null, support]
  const LABELS = [
    ["Acral lentiginous melanoma", "acral-melanoma", "site"], ["Acral lentiginous melanoma in situ", "acral-melanoma", "site"], ["Acral melanoma", "acral-melanoma", "site"], ["Acral melanoma in situ", "acral-melanoma", "site"],
    ["Nail-unit melanoma", "nail-unit-melanoma", "site"], ["Subungual melanoma in situ", "nail-unit-melanoma", "site"], ["Melanoma of the thumb", "nail-unit-melanoma", "site"], ["Oral mucosal melanoma", "oral-mucosal-melanoma", "site"],
    ["Amelanotic melanoma", "amelanotic-melanoma", "morphology"], ["Nodular melanoma, amelanotic", "amelanotic-melanoma", "morphology"],
    ["Melanoma in situ", null, "tissue"], ["Invasive melanoma", null, "tissue"], ["Invasive cutaneous melanoma", null, "tissue"], ["Superficial spreading melanoma with a contiguous nodule", null, "tissue"],
    ["Superficial spreading melanoma arising from a dysplastic nevus", null, "tissue"], ["Invasive melanoma arising in a dysplastic nevus", null, "tissue"],
    ["Cutaneous melanoma", null, "unspecified"], ["Malignant melanoma", null, "unspecified"], ["Melanoma, subtype not specified", null, "unspecified"],
    ["Acral melanocytic nevus", "acral-nevus", "site"], ["Acquired agminated melanocytic nevi of the sole", "acral-nevus", "site"],
    ["Junctional melanocytic nevus of the nail unit", "nail-unit-nevus", "site"], ["Recurrent junctional melanocytic nevus of the nail unit", "nail-unit-nevus", "site"], ["Nail matrix nevus", "nail-unit-nevus", "site"],
    ["Congenital melanocytic nevus", null, "history"], ["Common acquired nevus", null, "history"], ["Lentiginous melanocytic nevus with cytologic atypia", null, "tissue"], ["Atypical melanocytic nevus", null, "tissue"],
    ["Melanocytic nevus", null, "unspecified"], ["Melanocytic nevus on idiopathic guttate hypomelanosis", null, "overlap"],
    ["Nodular basal cell carcinoma", "nodular-bcc", "morphology"], ["Superficial basal cell carcinoma", "superficial-bcc", "morphology"],
    ["Pigmented basal cell carcinoma", null, "overlap"], ["Ulcerated basal cell carcinoma", null, "overlap"], ["Nodular basal cell carcinoma overlying dermatofibroma", null, "tissue"], ["Infiltrative basal cell carcinoma and dermatofibroma", null, "tissue"],
    ["Infiltrative granular cell basal cell carcinoma", null, "tissue"], ["Nodulo-infiltrative basal cell carcinoma", null, "tissue"], ["Basal cell carcinoma", null, "unspecified"],
    ["Well-differentiated cutaneous squamous cell carcinoma with adjacent actinic keratosis", null, "tissue"], ["Invasive cutaneous squamous cell carcinoma", null, "tissue"], ["Cutaneous squamous cell carcinoma, subtype not specified", null, "unspecified"], ["Squamous cell carcinoma", null, "unspecified"],
    ["Actinic keratoses / field cancerization", null, "overlap"], ["Pigmented actinic keratosis", null, "overlap"], ["Actinic keratosis", null, "unspecified"],
    ["Dermatofibroma", null, "unspecified"], ["Atrophic dermatofibroma", null, "overlap"], ["Dermatofibroma with a cutaneous horn", null, "overlap"],
    ["Seborrheic keratosis", null, "unspecified"], ["Seborrheic keratosis with Meyerson phenomenon", null, "overlap"],
    ["Solar lentigo", "solar-lentigo-common", "morphology"], ["Ink spot lentigo", "ink-spot-lentigo", "morphology"],
    ["Blue nevus", null, "unspecified"], ["Common blue nevus", null, "tissue"],
    ["Lentigo maligna (melanoma in situ)", null, "tissue"], ["Lentigo maligna melanoma", null, "tissue"],
    ["Subungual haemorrhage", "subungual-haemorrhage", "site"], ["Subcorneal haematoma", "subcorneal-haematoma", "site"],
    ["Squamous cell carcinoma in situ (Bowen disease)", "bowen-skin", "site"], ["Pigmented squamous cell carcinoma in situ of the nail", "nail-unit-scc-in-situ", "site"],
    ["Subungual melanosis", null, "tissue"], ["Chemotherapy-related striate melanonychia", null, "history"],
    ["Plaque psoriasis", "plaque-psoriasis", "site"], ["Palmoplantar psoriasis", "palmoplantar-psoriasis", "site"],
    ["Hyperkeratotic hand eczema", null, "overlap"], ["Photoallergic contact dermatitis", null, "history"],
    ["Herpes simplex", null, "overlap"], ["Eczema herpeticum", null, "reference"],
    ["Bullous pemphigoid", null, "history"], ["Localized bullous pemphigoid", null, "history"],
    ["Lichen planus", "cutaneous-lichen-planus", "site"], ["Erosive oral lichen planus", "erosive-oral-lichen-planus", "site"]
  ];
  const byLabel = new Map(LABELS.map(l => [l[0], { entity: l[1], support: l[2] }]));
  const byId = new Map(ENTITIES.map(e => [e[0], e]));
  const choices = group => ENTITIES.filter(e => e[1] === group).map(e => e[0]);
  return Object.freeze({
    LEVELS, STATUS, SUPPORT, ENTITIES, LABELS, choices,
    forLabel: label => byLabel.get(label) || null,
    groupOf: id => byId.has(id) ? byId.get(id)[1] : null,
    named: id => byId.has(id) ? byId.get(id)[2] : null
  });
});
