/* Location-specific learning pathways.
   A pathway is chosen from the recorded site, the image and the learner's own observations.
   A diagnosis is never an input: createSession drops such fields before they reach this file.
   Educational draft. Clinician review required. */
(function (root) {
  "use strict";
  const t = (en, tr, de) => Object.freeze({ en, tr, de });

  // First match wins. "Head and neck", "Feet" and similar labels stay unspecific on purpose.
  const SITE_RULES = Object.freeze([
    ["nail", /\bnail\b/i],
    ["face", /cutaneous (?:upper |lower )?lip|perioral/i],
    ["mucosa", /mucos|vermilion|\blips?\b|genital|vulva|penis|glans|conjunctiv|oral\b/i],
    ["acral", /\bsoles?\b|plantar|\bpalms?\b|palmar|\bvolar\b(?!\s+(?:side of the\s+|aspect of the\s+)?(?:left\s+|right\s+)?(?:fore)?(?:arm|wrist)\b)/i],
    ["scalp", /scalp/i],
    ["face", /\bface\b|facial|cheek|\bnose\b|nasal|forehead|temple|eyelid|periorbital|\bchin\b|\bmalar\b|\bjaw|zygoma|preauricular|glabella/i],
    ["head_neck", /head and neck|\bneck\b|\bear\b/i],
    ["foot_hand_unspecified", /\bfeet\b|\bfoot\b|\bhands?\b|\btoe\b|\bfinger\b/i],
    ["trunk_extremity", /trunk|back\b|chest|abdomen|\blegs?\b|\b(?:fore)?arms?\b|\bflank|buttock|\bgroin\b|axilla|thigh|shin|extremity|shoulder|wrist|limb/i]
  ]);
  const SITES = Object.freeze([...new Set(SITE_RULES.map(row => row[0])), "unknown"]);
  function siteCode(text) {
    const value = String(text || "").trim();
    if (SITES.includes(value)) return value;
    if (!value || /not (?:specified|reported)/i.test(value.replace(/^limb.*$/i, "limb"))) return "unknown";
    return (SITE_RULES.find(row => row[1].test(value)) || ["unknown"])[0];
  }

  const P = (id, name, summary, d) => Object.freeze({ id, name, summary, reviewStatus: "clinician review required", ...d });
  const PATHWAYS = Object.freeze([
    P("general_pigmented", t("Pigmented lesion", "Pigmentli lezyon", "Pigmentierte Läsion"),
      t("Color and symmetry first, then elementary structures, then clues.", "Önce renk ve simetri, sonra temel yapılar, sonra ipuçları.", "Erst Farbe und Symmetrie, dann Grundstrukturen, dann Hinweise."),
      { sites: Object.freeze(["trunk_extremity", "scalp", "head_neck", "foot_hand_unspecified", "unknown"]), basis: Object.freeze(["revised pattern analysis", "chaos and clues"]),
        referenceIds: Object.freeze(["kittler-terminology-2016", "weber-dermatoscopy-2018", "carrera-criteria-2016"]) }),
    P("nonpigmented", t("Pink or non-pigmented lesion", "Pembe veya pigmentsiz lezyon", "Rosa oder nicht pigmentierte Läsion"),
      t("Ulceration first, then white structures, then vessels.", "Önce ülserasyon, sonra beyaz yapılar, sonra damarlar.", "Erst Ulzeration, dann weiße Strukturen, dann Gefäße."),
      { sites: Object.freeze([]), basis: Object.freeze(["prediction without pigment"]),
        referenceIds: Object.freeze(["rosendahl-prediction-2014", "menzies-hypomelanotic-2008", "argenziano-vessels-2004"]) }),
    P("facial_pigmented", t("Pigmented lesion of the face", "Yüzde pigmentli lezyon", "Pigmentierte Läsion im Gesicht"),
      t("Follicular openings and gray color lead. Signs of benign lesions are checked as well.", "Folikül açıklıkları ve gri renk öndedir. İyi huylu lezyon bulgularına da bakılır.", "Follikelöffnungen und Grau stehen vorn. Auch Zeichen gutartiger Läsionen werden geprüft."),
      { sites: Object.freeze(["face"]), basis: Object.freeze(["facial criteria", "inverse approach"]),
        referenceIds: Object.freeze(["schiffner-lm-2000", "tschandl-facial-2015", "lallas-lm-pak-2016", "lallas-inverse-2021"]) }),
    P("acral", t("Palm or sole", "Avuç içi veya ayak tabanı", "Handfläche oder Fußsohle"),
      t("Locate ridge and furrow, then assess blotches and symmetry.", "Sırt ve oluğu bul, sonra blotch ve simetriyi değerlendir.", "Leiste und Furche bestimmen, dann Blotches und Symmetrie beurteilen."),
      { sites: Object.freeze(["acral"]), basis: Object.freeze(["three-step acral approach", "BRAAFF checklist criteria"]),
        referenceIds: Object.freeze(["saida-acral-2004", "saida-acral-2011", "lallas-braaff-2015", "costello-volar-2018"]) }),
    P("nail", t("Nail unit", "Tırnak ünitesi", "Nageleinheit"),
      t("Lines or blood first, then regularity, then plate and surrounding skin.", "Önce çizgi mi kan mı, sonra düzenlilik, sonra plak ve çevre deri.", "Erst Linien oder Blut, dann Regelmäßigkeit, dann Platte und umgebende Haut."),
      { sites: Object.freeze(["nail"]), basis: Object.freeze(["nail pigmentation criteria"]),
        referenceIds: Object.freeze(["ronger-nail-2002", "benati-nail-2017", "koga-nail-2011", "braun-nail-2007"]) }),
    P("keratinising", t("Scaly or keratinizing lesion", "Skuamlı veya keratinize lezyon", "Schuppende oder verhornende Läsion"),
      t("Keratin signs first, then vessels and hemorrhage.", "Önce keratin bulguları, sonra damarlar ve kanama.", "Erst Keratinzeichen, dann Gefäße und Blutung."),
      { sites: Object.freeze([]), basis: Object.freeze(["keratin clues"]),
        referenceIds: Object.freeze(["rosendahl-scc-2012", "lin-nodular-scc-2014", "zalaudek-progression-2012", "zalaudek-facial-ak-2006"]) }),
    P("vascular", t("Red or purple lesion", "Kırmızı veya mor lezyon", "Rote oder violette Läsion"),
      t("Check whether red clods are the only structure and what speaks against that.", "Kırmızı kümelerin tek yapı olup olmadığına ve buna karşı bulgulara bak.", "Prüfen, ob rote Schollen die einzige Struktur sind und was dagegen spricht."),
      { sites: Object.freeze([]), basis: Object.freeze(["lacunar pattern with safety checks"]),
        referenceIds: Object.freeze(["rosendahl-prediction-2014", "zaballos-angiokeratoma-2007", "zaballos-pyogenic-2010"]) }),
    P("mucosal", t("Mucosal lesion", "Mukozal lezyon", "Schleimhautläsion"),
      t("Colors first, then structureless zones. Evidence is limited.", "Önce renkler, sonra yapısız alanlar. Kanıt sınırlıdır.", "Erst Farben, dann strukturlose Zonen. Die Evidenz ist begrenzt."),
      { sites: Object.freeze(["mucosa"]), basis: Object.freeze(["mucosal colour and structure criteria"]), limitedEvidence: true,
        referenceIds: Object.freeze(["blum-mucosa-2011"]) })
  ]);
  const byId = new Map(PATHWAYS.map(row => [row.id, row]));
  const bySite = site => (PATHWAYS.find(row => row.sites.includes(site)) || byId.get("general_pigmented")).id;

  // Site clues that a learner can see when the record gives no site.
  const SEEN_SITE = Object.freeze({ skin_markings: "acral", follicles: "face", nail_plate: "nail", mucosa: "mucosa" });

  /* Deterministic. context holds only the fields kept by createSession; value(id) returns a learner's answer. */
  function resolve(context, value) {
    if (byId.has(context.requestedPathway)) return { id: context.requestedPathway, reason: "requested" };
    let site = context.siteCode;
    let reason = site === "unknown" ? "site_unknown" : "recorded_site";
    if (site === "unknown" && SEEN_SITE[value("site-seen")]) { site = SEEN_SITE[value("site-seen")]; reason = "learner_observation"; }
    const base = bySite(site);
    // Nail, mucosa and volar skin keep their own pathway whatever the colour is.
    if (["nail", "mucosal", "acral"].includes(base)) return { id: base, reason };
    const kind = value("pigment");
    if (kind === "red_purple") return { id: "vascular", reason: "learner_observation" };
    if (kind === "no_pigment") {
      return { id: value("keratin-visible") === "yes" ? "keratinising" : "nonpigmented", reason: "learner_observation" };
    }
    return { id: base, reason };
  }
  function available(context) {
    const suggested = resolve({ ...context, requestedPathway: null }, () => undefined).id;
    return PATHWAYS.map(row => ({ id: row.id, name: row.name, summary: row.summary, suggested: row.id === suggested, limitedEvidence: !!row.limitedEvidence }));
  }

  root.DOCUTIS_DERMO_PATHWAYS = Object.freeze({ PATHWAYS, SITES, siteCode, get: id => byId.get(id) || null, resolve, available });
})(typeof window !== "undefined" ? window : globalThis);
