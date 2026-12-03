# German completion checkpoint — 2026-12-03

German is still a preview. Do not remove the label or the translation notice yet. Clinical review status is separate from translation coverage.

The 105 main cases and their defined explanation, differential, management, confirmation, image, pattern, and how-to-think fields are covered. This batch adds German to the first five of 25 published source studies, their screen controls, and all bilingual In Situ image labels and visual notes. Source attribution and publication titles remain in their original language.

Run `node scripts/german-unfinished.js` for current numbers. At this checkpoint, 187 distinct source-study texts and 189 In Situ lesson texts still lack exact German entries. The Praxis catalogue has 88 of 92 chapters with Turkish-only teaching prose. A preliminary audit finds 389 reference educational strings without exact German dictionary entries; check dynamic formatting before counting these as visible English leaks. The standalone Praxis page has a separate language flow; the 18 Turkish patient handouts are expressly Turkish-only materials and retain their language label.

Next: translate the remaining source studies and In Situ lessons, add a German presentation for Praxis chapter prose, audit reference content and all visible UI text at mobile and desktop widths, then remove `Deutsch (Vorschau)` and `germanPreviewNotice`. Keep the educational and clinician-review notices in their appropriate places. Publish a completed release only when the German view has no accidental English or Turkish fallback.
