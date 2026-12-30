/* Images on hold. "hidden": the app shows a neutral placeholder and never requests the file. The service worker drops cached
   copies, and GitHub Pages does not publish the file. After changing this list run: node scripts/pages-exclude.js --write
   "review": listed for the owner's decision, still shown. The files stay in the repository; this list only controls display.
   To release an image, delete its line. Reasons are deliberately not given here; they are in the private register. */
(function () {
  "use strict";
  const LIST = Object.freeze({
    hidden: Object.freeze([
      "assets/media/cases/batch-20261130-b/04-dermoscopy.jpg",
      "assets/media/cases/batch-20261130-b/04-histopathology.jpg",
      "assets/media/cases/batch-20261130-b/05-dermoscopy.jpg",
      "assets/media/cases/batch-20261130-b/05-histopathology.jpg",
      "assets/media/cases/batch-20261224-inflammatory/03-clinical.jpg",
      "assets/media/cases/batch-20261224-inflammatory/03-dermoscopy.jpg",
      "assets/media/cases/batch-20261224-inflammatory/04-clinical.jpg",
      "assets/media/cases/batch-20261224-inflammatory/04-dermoscopy.jpg",
      "assets/media/cases/batch-20261224-inflammatory/08-clinical.jpg",
      "assets/media/cases/batch-20261224-inflammatory/08-dermoscopy.jpg",
      "assets/media/cases/batch-20261224-inflammatory/18-clinical.jpg",
      "assets/media/cases/batch-20261224-inflammatory/18-dermoscopy.jpg",
      "assets/media/cases/case-42-clinical.jpg",
      "assets/media/cases/case-42-dermoscopy.jpg",
      "assets/media/cases/case-43-clinical.jpg",
      "assets/media/cases/case-43-dermoscopy.jpg",
      "assets/media/cases/case-44-clinical.jpg",
      "assets/media/cases/case-44-dermoscopy.jpg",
      "assets/media/cases/case-54-clinical.jpg",
      "assets/media/cases/case-54-dermoscopy.jpg",
      "assets/media/cases/case-55-clinical.jpg",
      "assets/media/cases/case-55-dermoscopy.jpg",
      "assets/media/cases/case-59-clinical.jpg",
      "assets/media/cases/case-59-dermoscopy.jpg",
      "assets/media/cases/case-62-clinical.jpg",
      "assets/media/cases/case-62-dermoscopy.jpg",
      "assets/media/cases/case-66-clinical.jpg",
      "assets/media/cases/case-66-dermoscopy.jpg",
      "assets/media/cases/case-69-clinical.jpg",
      "assets/media/cases/case-69-dermoscopy.jpg",
      "assets/media/biopsy/biopsy-eyelid-suturing.jpg",
      "assets/media/biopsy/biopsy-marking-defect.jpg",
      "assets/media/biopsy/biopsy-mohs-ear.webp",
      "assets/media/biopsy/biopsy-primary-closure.jpg",
      "assets/media/biopsy/biopsy-scalp-closure.jpg",
      "assets/media/biopsy/biopsy-scalp-defect.jpg",
      "assets/media/biopsy/biopsy-scalp-healed.jpg",
      "assets/media/biopsy/biopsy-shoulder-closure.jpg",
      "assets/media/cases/batch-20261202/05-clinical.jpg",
      "assets/media/cases/batch-20261202/05-dermoscopy.jpg",
      "assets/media/cases/batch-20261202/05-histopathology.jpg",
      "assets/media/cases/case-38-clinical.jpg",
      "assets/media/cases/case-53-clinical.jpg",
      "assets/media/contrast-lab/contrast-new-01.jpg",
      "assets/media/contrast-lab/contrast-new-02.jpg",
      "assets/media/hair/alopecia-areata.webp",
      "assets/media/hair/androgenetic-alopecia.webp",
      "assets/media/hair/frontal-fibrosing-alopecia.webp",
      "assets/media/hair/scalp-psoriasis.webp",
      "assets/media/hair/scalp-seborrheic-dermatitis.webp",
      "assets/media/hair/tinea-capitis.webp",
      "assets/media/hairnail-cases/hn-hair-05-psoriasis.webp",
      "assets/media/hairnail-cases/hn-hair-05-sebderm.webp",
      "assets/media/pink/pink-05-clinical.jpg",
      "assets/media/pink/pink-05-dermoscopy.jpg"
    ]),
    review: Object.freeze([
      "assets/media/cases/batch-20261203-contrast/08-clinical.jpg",
      "assets/media/cases/batch-20261224-diversity/25-clinical.jpg",
      "assets/media/cases/case-14-clinical.jpg",
      "assets/media/cases/case-19-clinical.jpg",
      "assets/media/cases/case-37-clinical.jpg",
      "assets/media/hairnail-cases/hn-hair-03-clinical.webp",
      "assets/media/hairnail-cases/hn-hair-04-clinical.webp",
      "assets/media/pink/pink-09-clinical.jpg",
      "assets/media/quiz/acne-comedonal-forehead.jpg"
    ])
  });
  const hidden = new Set(LIST.hidden);
  const LABEL = { en: "Image under review", tr: "Görsel inceleniyor", de: "Bild wird geprüft" };
  const pathOf = value => (/(?:^|\/)(assets\/[^?#]+)/.exec(String(value || "")) || [])[1] || "";
  const isHidden = value => hidden.has(pathOf(value));
  // An exercise needs its images. False when any of them is hidden.
  const playable = images => (images || []).every(image => !isHidden(image && image.src));
  // A record with no remaining photograph is kept for audit but omitted from learner queues.
  const available = item => !item?.images?.length || item.images.some(image => !isHidden(image.src));
  const label = () => LABEL[document.documentElement.lang] || LABEL.en;
  const placeholder = () => "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><rect width="640" height="360" fill="#e9e4de"/><text x="320" y="188" font-family="sans-serif" font-size="28" text-anchor="middle" fill="#4a4540">${label()}</text></svg>`);

  if (typeof HTMLImageElement !== "undefined") {
    // Every module sets src on an image element, so this one place covers them all, also preloading.
    const native = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src");
    const setAttribute = Element.prototype.setAttribute;
    const hold = image => {
      image.dataset.quarantined = "";
      if (image.style) image.style.maxWidth = "100%";
      native.set.call(image, placeholder());
      // Modules set the alternative text before or after src; replace it once they are done.
      queueMicrotask(() => { if ("quarantined" in image.dataset) image.alt = label(); });
    };
    const assign = (image, value, next) => {
      if (isHidden(value)) return hold(image);
      if (image.dataset && "quarantined" in image.dataset) {
        delete image.dataset.quarantined;
        if (image.style) image.style.maxWidth = "";
      }
      return next();
    };
    Object.defineProperty(HTMLImageElement.prototype, "src", { ...native, set(value) { assign(this, value, () => native.set.call(this, value)); } });
    HTMLImageElement.prototype.setAttribute = function (name, value) {
      if (String(name).toLowerCase() === "src") return assign(this, value, () => setAttribute.call(this, name, value));
      return setAttribute.call(this, name, value);
    };
  }
  // The service worker loads this file too, and it has no window.
  (typeof window === "undefined" ? self : window).DOCUTIS_QUARANTINE = Object.freeze({ list: LIST, isHidden, playable, available });
}());
