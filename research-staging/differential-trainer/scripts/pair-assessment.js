/* DRAFT — CLINICIAN REVIEW REQUIRED. Editorial assessment of every stored comparison record, used by build-reports.js.
   R = eligible reserve (formal criteria met, not built). U = unsuitable. D = deferred (outside the tumour scope).
   Implemented records are derived from data/comparisons.js and are not listed here. Third entry = modality to use. */
"use strict";
const LABEL = "Neither side has histopathology and only clinical photographs are shared.";
const DEPTH = "Melanoma in situ and invasive melanoma differ by depth, which a photograph or dermoscopy cannot show. The pair would invite guessing invasion.";
const D = "dermoscopy", C = "clinical";
const existing = {
  "cmp-hiba-20261203-01": ["R", "Viewed for v0.2. Pink field with red foci on both sides, no difference worth teaching. Would only repeat the message of ddx-023.", D],
  "cmp-hiba-20261203-05": ["R", "Viewed for v0.2. The difference is too obvious, and the melanoma is already used in ddx-006.", D],
  "cmp-hiba-20261203-06": ["R", "Benign question that repeats the point of ddx-010 with weaker images.", D],
  "cmp-hiba-20261203-07": ["R", "Seborrheic keratosis vs actinic keratosis. Already an exercise in the Academy contrastive module; it should be moved over during integration instead of being written twice.", D],
  "cmp-hiba-20261203-10": ["U", "Dermatofibroma and BCC are not close mimics in these frames; the stored record names no discriminator. The dermatofibroma is used in ddx-010."],
  "cmp-lid-bcc-trichoblastoma": ["R", "Same question and same source study as ddx-020. Images are only 262 px wide.", D],
  "cmp-invasive-scc-bowen-erosion": ["U", "The Bowen dermoscopy frame is largely hidden by film reflections, and views and crops differ. Invasion cannot be read from either image."],
  "cmp-invasive-scc-pak-surface": ["U", "Raised ulcerated tumour vs flat facial patch: contour gives the answer away, so no comparison skill is trained."],
  "cmp-bowen-lplk-crust": ["U", "The Bowen dermoscopy frame is largely hidden by film reflections. The stored record itself says the morphology overlaps."],
  "cmp-nevus-dark-papule": ["U", LABEL + " The record states that no discriminator exists."],
  "cmp-sk-color": ["U", LABEL + " ddx-004 and ddx-005 cover the question with histopathology on both sides."],
  "cmp-sk-border": ["U", LABEL + " ddx-004 and ddx-005 cover the question with histopathology on both sides."],
  "cmp-sk-dermoscopy": ["U", "Different modalities: dermoscopy against a clinical photograph."],
  "cmp-lentigo-broad-patch": ["U", LABEL + " Many hand macules against one broad patch: field and scale do not match."],
  "cmp-lmm-lentigo": ["U", LABEL + " Hand against cheek, and ink marks on one image reveal the suspicious lesion."],
  "cmp-angioma-bcc": ["U", LABEL + " No dermoscopy of the angioma."],
  "cmp-blue-melanoma": ["U", LABEL + " Hair hides part of the border of the blue nevus."],
  "cmp-sebaceous-bcc": ["U", LABEL + " Replaced by the dermoscopic pairing ddx-011."],
  "cmp-nail-color": ["U", LABEL + " Intact against destroyed plate gives the answer away. Replaced by ddx-017."],
  "cmp-g24-face-mark": ["U", "Both sides are melanoma, only clinical photographs are shared, and ink marks are visible."],
  "cmp-g24-back-color": ["U", LABEL + " Marker dots are visible on one side."],
  "cmp-g25-pink-vessels": ["R", "Repeats ddx-012, and the BCC has a source label only.", D],
  "cmp-g26-ridge": ["R", "Line width relative to pale bands. Ridge and furrow positions are only probable in the record, so a clinician has to confirm them first.", D],
  "cmp-g26-nail-broad": ["U", "Small child against adult: age and nail size are visible and give the answer away."],
  "cmp-g26-nail-narrow": ["U", "Child against adult, and the melanoma has a source label only."],
  "cmp-g27-furrow-ridge-same-study": ["R", "Overlaps with ddx-034, which has histopathology on both sides. This nevus label rests on follow-up.", D],
  "cmp-g27-furrow-both-poles": ["U", "Only the melanoma image carries printed author arrows, which is an answer cue. Cluster vs single patch, sole vs palm."],
  "cmp-g27-nail-adult-regular-irregular": ["R", "The melanoma has a source label only, so the pair could not be graded.", D],
  "cmp-g27-nail-age-context": ["U", "Both lesions are benign nevi, so there is no diagnosis to separate."],
  "cmp-x20261203-02": ["R", "Second dermatofibroma/nevus pair. The stored wording \"darker rim\" does not clearly match the image.", D],
  "cmp-x20261203-05": ["R", "SCC/BCC is covered by ddx-031 with clearer vessels.", D],
  "cmp-s20261204-02": ["R", "Viewed for v0.2. The difference is too obvious for a comparison exercise.", D],
  "cmp-d20261224-03": ["U", "Mammary Paget disease and lichen planus-like keratosis are not usual alternatives to each other; site decides."],
  "cmp-d20261224-06": ["U", "The contrast is too obvious to train a comparison. The benign vascular lesion has a source label only."],
  "cmp-d20261224-13": ["U", "The crusted papule beside the vessels on one side gives the answer away. The telangiectasia has a source label only."],
  "cmp-p20261225-02": ["U", "Only clinical photographs are shared, and the sites and ages differ visibly."],
  "cmp-p20261225-07": ["U", "Skin against oral mucosa: the site alone gives the answer away."]
};
for (let i = 1; i <= 8; i += 1) existing[`cmp-m20261224-0${i}`] = ["U", DEPTH];
const DEFER = "Inflammatory, infectious or oral conditions. The diagnosis depends on history, distribution and tests more than on one image, and this content belongs to another workstream.";
const deferred = id => /^cmp-(i|e)2026/.test(id) || /^cmp-p20261225-0[34568]$/.test(id);

/* Pairings that no stored record proposes and that were considered for this module. */
const considered = [
  ["case-g32-01", "case-g18-13", "Bowen disease vs superficial BCC", "Requested topic. No shared dermoscopy, the BCC has a source label only, scale differs, and the Bowen lesion is ulcerated and crusted. See CONTENT-GAPS.md."],
  ["case-g32-01", "case-s20261204-05", "Bowen disease vs BCC", "The BCC record has no subtype, so it must not be presented as superficial BCC."],
  ["case-d20261224-09", "case-d20261224-12", "Melanoma vs thrombosed angioma", "Neither the vascular type nor a thrombosis of the benign lesion is confirmed. The stored label is being corrected on the branch claude/practical-clarke-xljxfk."],
  ["case-x20261203-06", "case-g18-16", "SCC vs keratoacanthoma, dermoscopy", "The only keratoacanthoma in the registry is a clinical atlas plate, so no dermoscopic pair is possible."],
  ["case-g24-01", "case-g25-06", "Facial melanoma in situ vs solar lentigo", "The melanoma side has a source label only, and the record calls its dermoscopy equivocal. ddx-007 is stronger."],
  ["case-g31-01", "case-d20261224-13", "Melanoacanthoma vs melanoma", "The dermoscopy frame is 253 px wide; structures cannot be judged."],
  ["case-bcc-nodular-dermoscopy", "case-d20261224-18", "BCC vs intradermal nevus", "Requested topic. No case in the registry is recorded as an intradermal nevus, and the subtype must not be assumed. ddx-029 covers BCC vs nevus without naming a subtype."]
];
/* Registry cases that appear in no stored comparison and in no pair of this module. */
const uncompared = {
  "case-acral-melanoma-plantar": ["unsuitable", "Clinical photograph only. The acral comparison is dermoscopic (ddx-019)."],
  "case-bcc-pigmented-dermoscopy": ["candidate", "Possible partner for seborrheic keratosis or melanoma. Source label only; ddx-006 uses a BCC with recorded histopathology."],
  "case-ak-field-hand": ["unsuitable", "Shows a field of several lesions, not one lesion that can be compared."],
  "case-scc-ak-paraspinal": ["unsuitable", "Two diagnoses in one photograph, source label only."],
  "case-g18-01": ["unsuitable", "Clinical photograph with a source label only; no comparison partner with stronger evidence in the same modality."],
  "case-g18-05": ["unsuitable", "Clinical photograph with a source label only; no comparison partner with stronger evidence in the same modality."],
  "case-g18-06": ["unsuitable", "Clinical photograph with a source label only; no comparison partner with stronger evidence in the same modality."],
  "case-g18-09": ["unsuitable", "Clinical photograph with a source label only; no comparison partner with stronger evidence in the same modality."],
  "case-g18-10": ["unsuitable", "Clinical photograph with a source label only; no comparison partner with stronger evidence in the same modality."],
  "case-g18-11": ["candidate", "Possible partner for ddx-012. Source label only, and vessel wording needs a clinician first."],
  "case-g18-13": ["unsuitable", "Considered against Bowen disease and rejected; see the table of rejected pairings."],
  "case-g18-14": ["unsuitable", "Clinical photograph with a source label only; no comparison partner with stronger evidence in the same modality."],
  "case-g29-01": ["unsuitable", "Clinical photograph with a source label only; no comparison partner with stronger evidence in the same modality. ddx-010 uses a dermatofibroma with recorded histopathology."],
  "case-g31-01": ["unsuitable", "The dermoscopy frame is 253 px wide; see the table of rejected pairings."],
  "case-b20261130-01": ["candidate", "Possible partner for a pale-centred BCC or scar-like lesion; no such partner is in the registry."],
  "case-b20261130-04": ["unsuitable", "Rare tumour without a counterpart in the registry; heavy crust."],
  "case-b20261130-05": ["unsuitable", "The inflammatory halo is unique to this case and gives it away."],
  "case-b20261202-01": ["candidate", "Lesion-level histopathology, but purple ink marks surround the lesion. A partner with comparable marks is needed."],
  "case-b20261202-04": ["unsuitable", "Printed author marks point at the findings on this side only."],
  "case-b20261202-05": ["candidate", "Possible partner for amelanotic melanoma or pyogenic granuloma. Rare BCC variant; must be named as such."],
  "case-b20261202-06": ["unsuitable", "Two tumours in one lesion; it cannot stand for either diagnosis."],
  "case-b20261202-07": ["unsuitable", "Two tumours in one lesion; it cannot stand for either diagnosis."],
  "case-b20261202-09": ["unsuitable", "The white patch around the nevus is unique to this case and gives it away."],
  "case-b20261202-10": ["unsuitable", "The horn covers the lesion; the dermatofibroma itself cannot be judged."],
  "case-b20261202-11": ["candidate", "Lesion-level histopathology. Low contrast; possible second acral pair after clinical review."],
  "case-b20261202-12": ["unsuitable", "Same source figure panel as case-g26-01 at a larger size. Using both would repeat a patient. The larger file could replace the smaller one."],
  "case-b20261202-13": ["unsuitable", "Same source figure panel as case-g26-02, which ddx-019 uses. The larger file could replace the smaller one."],
  "case-b20261202-14": ["unsuitable", "Viewed for v0.2. Both frames of this study are blurred; structures cannot be named."],
  "case-b20261202-15": ["unsuitable", "Viewed for v0.2. Both frames of this study are blurred; structures cannot be named."],
  "case-b20261202-16": ["unsuitable", "The dominant finding is nail plate destruction; there is no comparable partner."],
  "case-b20261202-18": ["candidate", "Possible benign partner for a pigmented nail band. The drug history, not the image, supports the diagnosis."],
  "case-t20261203-02": ["candidate", "Viewed for v0.2. Soft focus; vessels cannot be judged reliably."],
  "case-t20261203-03": ["candidate", "Viewed for v0.2. Soft focus; vessels cannot be judged reliably."],
  "case-t20261203-04": ["candidate", "No stored comparison. Contrast with most melanoma frames would be too obvious."],
};
module.exports = { existing, deferred, DEFER, considered, uncompared };
