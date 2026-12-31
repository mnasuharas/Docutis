# Docutis Academy Design System

**Last updated:** 2026-12-26

This specification defines the approved visual language, typography, colour tokens, layout architecture, shared image viewer standards, and accessibility rules for **Docutis Academy**.

---

## 1. Brand Identity & Assets

- **Brand logos:** `assets/brand/academy.svg` (light theme) and `assets/brand/academy-pro.svg` (dark theme).
- **Favicons & PWA icons:** `assets/brand/icon-32.png`, `assets/brand/icon-180.png`, `assets/brand/icon-512.png`.
- **Voice:** Editorial, calm, clinical, unambiguous, and respectful of diagnostic uncertainty.

---

## 2. Colour Palette & Themes

Tokens are defined in `academy.css` (`:root` and `html.ac-dark`) and extended for Focus/Atlas in `academy-modules.css`:

| Token | Light Theme | Dark Theme (`html.ac-dark`) | Purpose |
| --- | --- | --- | --- |
| `--ac-red` | `#c8101a` | `#c8101a` | Primary Docutis brand accent, primary CTA fill, active pill |
| `--ac-action` | `#a80d16` | `#ffb3b8` | Accessible interactive text/links, focus accents |
| `--ac-paper` | `#faf7f4` | `#101215` | Warm editorial page background |
| `--ac-panel` | `#ffffff` | `#1b1e23` | Elevated cards, panels, toolbars, modals |
| `--ac-ink` | `#141517` | `#f4f5f6` | Primary body and heading text |
| `--ac-muted` | `#57514e` | `#c5c9d1` | Secondary labels, captions, metadata |
| `--ac-line` | `#e7e1db` | `#363b44` | Hairline borders and dividers |
| `--ac-tint` | `#fbecee` | `#411f26` | Soft accent surface, pressed state, return banner |
| `--dv-well` | `#ede7e1` | `#292c32` | Light-mode neutral image stage surround |
| Dark exam canvas | `#08090b` | `#08090b` | High-contrast dark surround for dermoscopic examination |
| Semantic OK | `#1f6a45` | `#91d6ac` | Verified pair / matched record status |

### Photographic Integrity Rule (Mandatory)

- **NEVER** apply CSS `filter` (`brightness`, `contrast`, `invert`, `saturate`, `grayscale`) to clinical or dermoscopic photographs (`img { filter: none !important; }`).
- Theme changes affect UI chrome and surrounding canvas wells only — clinical pixels must remain unaltered.

---

## 3. Typography

- **Editorial Display (`Docutis Atlas`):** `"Instrument Serif", Georgia, "Times New Roman", serif` (self-hosted WOFF2 at `assets/fonts/instrument-serif-latin.woff2`), regular weight (`400`), tight optical tracking (`-0.02em`), used for disease titles and Atlas section headings (`h2`).
- **Functional UI & Clinical Body (`Focus`, Navigation, Controls):** `system-ui, sans-serif`, `16px` base size, `1.55`–`1.65` line height for sustained reading comfort.
- **Long German Medical Terminology:** All containers enforce `min-width: 0` and `overflow-wrap: anywhere` so compound terms (e.g., *Differenzialdiagnosen*, *Plattenepithelkarzinom*, *Randschnittkontrolle*) wrap cleanly down to `320px` viewport widths without horizontal overflow.

---

## 4. Layout & Responsive Architecture (320px – 1920px)

- **Docutis Focus:**
  - Desktop (`> 960px`): Two-column image-first grid (`minmax(0, 1.55fr) minmax(320px, 1fr)`), with full-width structured 5-question reasoning below post-reveal.
  - Mobile (`<= 960px`): Single-column stack; post-reveal verdict displays recorded diagnosis, key clue, and an explicit jump cue to the diagnostic explanation before advancing to the next case.
  - Paired Compare Mode: Side-by-side (`repeat(2, minmax(0, 1fr))`) on desktop/tablet, stacked vertically on narrow screens (`<= 640px`), with independent zoom/pan state per image.
- **Sprechstunde (`sprechstunde/ui/sprechstunde.css`):**
  - Clinical tool, not editorial page: system or self-hosted sans-serif throughout, no display serif, warm neutral ground, burgundy only for the primary action, the current choice and safety.
  - One column on phones with a sticky tab row, a bottom bar for record and next action (safe area respected) and the patient record as a sheet. From `1000px` the record stays beside the consultation.
  - Meaning never rests on colour alone: findings and assessments carry an icon and a word. Not asked, unknown, unavailable and pending look different from a negative finding.
- **Docutis Atlas:**
  - Editorial hero pairing disease overview, review stamp, and primary actions with the interactive multi-image gallery.
  - Desktop (`> 960px`): Sticky left table of contents (`210px–240px`) + readable prose column.
  - Mobile (`<= 960px`): Native `<select>` section switcher replacing the sidebar TOC.

---

## 5. Shared Image Viewer (`image-viewer.js`)

All modules (`Focus`, `Atlas`, `Academy Pro`, and future dermoscopy pattern modules) must use `window.DOCUTIS_VIEWER`:

- **Independent Scaling:** Per-image transform map (`100%`–`600%`) keyed by image ID.
- **Interaction:** Pointer drag pan, double-tap/double-click toggle zoom, two-finger touch pinch zoom, `Ctrl`+wheel zoom, and circular `2.2×` magnifier lens.
- **Touch Discipline:** `touch-action: pan-y` at `100%` zoom (preserving vertical page scroll on iPhone Safari); switches to `touch-action: none` only when zoomed (`> 100%`), when magnifier is active, or in fullscreen modal.
- **Keyboard Controls:** `+`/`=` zoom in, `-` zoom out, `0` reset, `Arrow` keys pan or move lens, `L` toggle magnifier, `F` fullscreen, `Esc` close fullscreen.
- **Fullscreen Modal:** `<dialog class="dv-dialog">` with `100dvh` height and `env(safe-area-inset-*)` padding for iPhone Safari notches and home indicators.
- **Verified Annotations:** Rendered only when `disclosed === true` AND an entry matches `{ imageId, source, reviewId, reviewStatus: "clinician reviewed", coordinateSpace: "natural-pixels", path }`. Empty state explicitly states when no verified annotations exist. Types: `point`, `arrow`, `circle` (`x`, `y`, `r`), `marker` (`x`, `y`, `number` 1–99), `polyline`, `polygon`, `path`. Circles and markers need a text label. Visible marks are repeated as a text list below the image with their position in the full frame.
- **Side by side:** `createPair(images, options)` shows two images next to each other (stacked at `<= 640px`) with a caption and credit for each. Every image carries its own `disclosed` flag. Zoom and pan are independent; `linkZoom` adds an optional shared zoom level that is off by default.

---

## 6. Accessibility Standards

- Minimum `44px` interactive touch targets for primary buttons, links, and form controls.
- High-contrast visible focus indicators (`3px solid` outline) in both light and dark themes.
- Semantic landmarks, native `<dialog>`, `<fieldset>`/`<legend>` radio groups, `aria-pressed` toggles, `aria-current`, and `role="status"` announcements.
- Print stylesheet hides interactive viewer toolbars and modals while preserving printable reference cards.
