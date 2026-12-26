/* Learning groups for diagnosis labels and case categories. They exist only to compare answers fairly
   ("Melanoma of the thumb" and "Melanoma, subtype not specified" are the same choice). They are not a disease
   classification and change no case record. The recorded label is always shown after the answer. DRAFT: needs clinician review. */
(function (root, factory) {
  "use strict";
  if (typeof module === "object" && module.exports) module.exports = factory();
  else (root.DLE = root.DLE || {}).taxonomy = factory();
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";
  // id, lineage, label pattern, names [en, tr, de]. First match decides the main group.
  const GROUPS = [
    ["lentigo-maligna", "melanoma", /^lentigo maligna/i, ["Lentigo maligna spectrum (in situ or invasive)", "Lentigo maligna spektrumu (in situ veya invaziv)", "Lentigo-maligna-Spektrum (in situ oder invasiv)"]],
    ["melanoma", "melanoma", /melanoma/i, ["Melanoma", "Melanom", "Melanom"]],
    ["basal-cell-carcinoma", "bcc", /basal cell carcinoma/i, ["Basal cell carcinoma", "Bazal hücreli karsinom", "Basalzellkarzinom"]],
    ["squamous-cell-carcinoma-in-situ", "scc", /squamous cell carcinoma in situ/i, ["Squamous cell carcinoma in situ", "Skuamöz hücreli karsinom in situ", "Plattenepithelkarzinom in situ"]],
    ["squamous-cell-carcinoma", "scc", /squamous cell carcinoma/i, ["Squamous cell carcinoma", "Skuamöz hücreli karsinom", "Plattenepithelkarzinom"]],
    ["keratoacanthoma", "scc", /^keratoacanthoma$/i, ["Keratoacanthoma", "Keratoakantom", "Keratoakanthom"]],
    ["actinic-keratosis", "ak", /actinic keratos/i, ["Actinic keratosis", "Aktinik keratoz", "Aktinische Keratose"]],
    ["seborrheic-keratosis", "sk", /seborrheic keratosis|^melanoacanthoma$/i, ["Seborrheic keratosis", "Seboreik keratoz", "Seborrhoische Keratose"]],
    ["blue-nevus", "nevus", /blue nevus/i, ["Blue nevus", "Mavi nevüs", "Blauer Nävus"]],
    ["spitz-nevus", "nevus", /spitz nevus/i, ["Spitz nevus", "Spitz nevüsü", "Spitz-Nävus"]],
    ["melanocytic-nevus", "nevus", /nev(us|i)\b/i, ["Melanocytic nevus", "Melanositik nevüs", "Melanozytärer Nävus"]],
    ["dermatofibroma", "df", /dermatofibroma(?!s)/i, ["Dermatofibroma", "Dermatofibrom", "Dermatofibrom"]],
    ["solar-lentigo", "lentigo", /^(solar lentigo|ink spot lentigo|acral lentigo|lentigo, type not specified)/i, ["Benign lentigo", "Benign lentigo", "Benigne Lentigo"]],
    ["lichen-planus-like-keratosis", "lplk", /^lichen planus-like keratosis/i, ["Lichen planus-like keratosis", "Liken planus benzeri keratoz", "Lichen-planus-artige Keratose"]],
    ["cutaneous-haemorrhage", "haemorrhage", /^(sub(ungual|corneal) haem|trauma with hematoma)/i, ["Traumatic skin or nail haemorrhage", "Travmatik deri veya tırnak kanaması", "Traumatische Haut- oder Nagelblutung"]],
    ["benign-melanonychia", "melanonychia", /^(subungual melanosis|chemotherapy-related striate|melanocytic activation)/i, ["Benign melanonychia", "Benign melanonişi", "Benigne Melanonychie"]],
    ["psoriasis", "psoriasis", /psoriasis/i, ["Psoriasis", "Psoriazis", "Psoriasis"]],
    ["bullous-pemphigoid", "bp", /bullous pemphigoid/i, ["Bullous pemphigoid", "Büllöz pemfigoid", "Bullöses Pemphigoid"]],
    ["eczema-herpeticum", "hsv", /^eczema herpeticum/i, ["Eczema herpeticum", "Egzama herpetikum", "Eczema herpeticatum"]],
    ["herpes-simplex", "hsv", /^herpes simplex/i, ["Herpes simplex, localized", "Herpes simpleks, sınırlı", "Herpes simplex, lokalisiert"]],
    ["tinea-corporis", "tinea", /^tinea (corporis|incognito)/i, ["Tinea corporis", "Tinea korporis", "Tinea corporis"]],
    ["tinea-capitis", "tinea-capitis", /^tinea capitis/i, ["Tinea capitis", "Tinea kapitis", "Tinea capitis"]],
    ["lichen-planus", "lp", /lichen planus$/i, ["Lichen planus", "Liken planus", "Lichen planus"]],
    ["contact-dermatitis", "contact-dermatitis", /contact dermatitis/i, ["Contact dermatitis", "Kontakt dermatit", "Kontaktdermatitis"]],
    ["hand-eczema", "hand-eczema", /(hand eczema|hand dermatitis)/i, ["Hand eczema", "El egzaması", "Handekzem"]]
  ];
  /* Clearer or more current names for groups whose recorded label is a tissue term, a rare variant or an uncommon spelling. The recorded label itself never changes. */
  const NAMES = new Map(Object.entries({
    "leukocytoclastic-vasculitis": ["Cutaneous small-vessel vasculitis (leukocytoclastic)", "Kutanöz küçük damar vasküliti (lökositoklastik)", "Kutane Kleingefäßvaskulitis (leukozytoklastisch)"],
    "membranous-aplasia-cutis-congenita": ["Aplasia cutis congenita", "Aplazia kutis konjenita", "Aplasia cutis congenita"],
    "toxic-epidermal-necrolysis": ["Stevens-Johnson syndrome / toxic epidermal necrolysis", "Stevens-Johnson sendromu / toksik epidermal nekroliz", "Stevens-Johnson-Syndrom / toxische epidermale Nekrolyse"],
    "drug-reaction-with-eosinophilia-and-systemic-symptoms-dress": ["DRESS (drug reaction with eosinophilia and systemic symptoms)", "DRESS (eozinofili ve sistemik belirtili ilaç reaksiyonu)", "DRESS (Arzneimittelreaktion mit Eosinophilie und systemischen Symptomen)"],
    "pityriasis-rosea-like-eruption": ["Pityriasis rosea-like eruption", "Pitiriyazis rozea benzeri döküntü", "Pityriasis-rosea-artiges Exanthem"],
    "pityriasis-versicolor": ["Pityriasis versicolor", "Pitiriyazis versikolor", "Pityriasis versicolor"],
    "secondary-syphilis": ["Secondary syphilis", "Sekonder sifiliz", "Sekundäre Syphilis"],
    "cutaneous-leishmaniasis": ["Cutaneous leishmaniasis", "Kutanöz leyşmanyaz (şark çıbanı)", "Kutane Leishmaniose"],
    "lymphangioma": ["Superficial lymphatic malformation (lymphangioma)", "Yüzeyel lenfatik malformasyon (lenfanjiyom)", "Oberflächliche lymphatische Malformation (Lymphangiom)"],
    "spider-telangiectasia": ["Spider angioma", "Örümcek anjiyom (spider nevüs)", "Spider-Nävus (Naevus araneus)"],
    "cherry-angioma": ["Cherry angioma", "Kiraz anjiyom", "Kirschangiom (seniles Angiom)"]
  }));
  /* Groups of v0.1 and v0.2 that no longer exist. Stored answers keep the old id; it is only read as the new one.
     null: the group was split, so an old choice cannot be assigned to one half. */
  const LEGACY = Object.freeze({ "lentigo": "solar-lentigo", "melanoacanthoma": "seborrheic-keratosis", "eczema": null });
  const LEGACY_NAMES = { eczema: ["Eczema or contact dermatitis (earlier group)", "Egzama veya kontakt dermatit (eski grup)", "Ekzem oder Kontaktdermatitis (frühere Gruppe)"] };
  const current = group => Object.prototype.hasOwnProperty.call(LEGACY, group || "") ? LEGACY[group] || group : group;
  /* Facts that a separate answer must not lose. */
  const RELATIONS = Object.freeze({ "eczema-herpeticum": Object.freeze({ cause: "herpes-simplex-virus", related: Object.freeze(["herpes-simplex"]) }), "herpes-simplex": Object.freeze({ cause: "herpes-simplex-virus", related: Object.freeze(["eczema-herpeticum"]) }) });
  // Differential labels that do not name one diagnosis. They are never offered as an answer and never form a pair.
  const VAGUE = /(^melanocytic lesion|^pigmented melanocytic lesion|benign lesion|benign papule|separate angioma|keratinocyte tumor|^scar or|\(adjacent\)|actinic keratosis or dermatitis|traumatized skin|hypertrophic ak|adnexal nodule|halo dermatitis|^longitudinal melanonychia|if periungual|angioma or hemorrhage|or other keratinocyte|onychomycosis with dark|^reticulated acanthoma)/i;
  // Records that name two lesions: the second one must not appear as a wrong answer.
  const ALSO = [[/dermatofibroma/i, "dermatofibroma"], [/actinic keratosis/i, "actinic-keratosis"], [/nev(us|i)\b/i, "melanocytic-nevus"]];
  const slug = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
  const byId = new Map(GROUPS.map(g => [g[0], g]));

  function groupOf(label) {
    const text = String(label || "").trim();
    if (!text || VAGUE.test(text)) return null;
    const hit = GROUPS.find(g => g[2].test(text));
    return hit ? hit[0] : slug(text);
  }
  function lineage(group) { return byId.has(group) ? byId.get(group)[1] : group; }
  const named = group => { const id = current(group); return byId.has(id) ? byId.get(id)[3] : NAMES.get(id) || LEGACY_NAMES[id] || null; };
  function also(label) { return ALSO.filter(([re]) => re.test(label)).map(row => row[1]); }

  // Case categories use several spellings for the same family. [id, names, category labels]
  const FAMILIES = [
    ["melanocytic-malignant", ["Malignant melanocytic", "Malign melanositik", "Maligne melanozytär"], ["Melanocytic malignancies", "Melanocytic malignancy", "Melanoma", "Malignant melanocytic"]],
    ["melanocytic-benign", ["Benign melanocytic", "Benign melanositik", "Benigne melanozytär"], ["Benign melanocytic"]],
    ["keratinocytic-malignant", ["Keratinocyte carcinomas and precursors", "Keratinosit karsinomları ve öncüleri", "Keratinozytäre Karzinome und Vorstufen"], ["Keratinocyte carcinomas", "Keratinocytic malignancies", "Keratinocyte carcinomas and precursors", "Malignant keratinocytic", "Keratinocyte cancers", "Malignant epithelial", "Keratinocytic malignancy"]],
    ["keratinocytic-benign", ["Benign epithelial", "Benign epitelyal", "Benigne epithelial"], ["Benign keratinocytic", "Benign epithelial", "Benign sebaceous"]],
    ["pigmented-benign", ["Other benign pigmented", "Diğer benign pigmentli", "Andere benigne pigmentierte"], ["Benign pigmented"]],
    ["mesenchymal-vascular", ["Fibrous, vascular and other tumours", "Fibröz, vasküler ve diğer tümörler", "Fibröse, vaskuläre und andere Tumoren"], ["Benign tumour mimics", "Tumour mimics", "Benign vascular", "Benign fibrohistiocytic", "Malignant fibrohistiocytic", "Malignant vascular", "Histiocytosis"]],
    ["infection", ["Infections and infestations", "Enfeksiyonlar ve enfestasyonlar", "Infektionen und Parasitosen"], ["Parasitic infection", "Fungal infection", "Bacterial infection", "Viral infection"]],
    ["inflammatory", ["Inflammatory and autoimmune", "İnflamatuvar ve otoimmün", "Entzündlich und autoimmun"], ["Psoriasis group", "Reactive eruption", "Autoimmune blistering", "Drug eruption", "Eczema and dermatitis", "Interface dermatitis", "Cutaneous lupus", "Vascular and vasculitic", "Inflammatory ulcer", "Ulcer"]],
    ["other", ["Hair, nail, pigment loss and inherited", "Saç, tırnak, pigment kaybı ve kalıtsal", "Haar, Nagel, Pigmentverlust und erblich"], ["Nail", "Hair loss", "Pigment loss", "Inherited keratinization disorder", "Congenital skin defect"]]
  ];
  const familyOfCategory = new Map(FAMILIES.flatMap(f => f[2].map(c => [c, f[0]])));
  const familyNames = new Map(FAMILIES.map(f => [f[0], f[1]]));
  return Object.freeze({ GROUPS, NAMES, LEGACY, RELATIONS, FAMILIES, groupOf, current, lineage, named, also, slug, familyOf: c => familyOfCategory.get(c) || null, familyName: id => familyNames.get(id) || null });
});
