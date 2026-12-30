# What changed on a phone

Chromium 149 on Linux, 390 × 844, German, light, empty browser storage apart from preferences. A shortcut counts only when the entire row is above the dock. The original hero also offered the same mixed-case destination.

| Measure | Main | Candidate |
|---|---:|---:|
| First shortcut top, px | 626 | 196 |
| Fully visible home shortcuts including exam | 1 | 5 |
| Daily section top, px | 1827 | 1163 |
| Scroll to expose entire daily link, px | 1179 | 507 |
| Sampled controls below 44 px on either axis | 5 | 0 |
| Early layout shift sum | .0744 | .0097 |
| DOM elements | 1530 | 1530 |
| Eager code bytes, gzip level 9 | 298172 | 299885 |

The 8792-byte CSS adds 1713 gzip bytes when appended. No added JavaScript, external requests or runtime packages. Two alternating localhost runs of five fresh contexts per version gave median loadEventEnd 639 → 938 ms under concurrent work and 561 → 469 ms after tests. Timing is noisy. No speedup claim. Layout shift covers initial load only. No field CWV or scroll frame profiling.

## Journeys

Actions exclude scrolling. Counts describe the existing paths retained by the CSS.

| Journey | Actions before → after | Finding and outcome |
|---|---|---|
| A first case | 2 → 2 | P1 duplicate hero CTA removed on phones. One clear case entry then start in setup. |
| B return | 1 → 1 via browser Back | Same active case image on return from Home. No invented resume state or cross-device promise. |
| C daily | 1 → 1 | P1 much less scrolling. Daily remains after all shortcuts. |
| D structured | 4 → 4 | Cases, training, focus, start. Setup still requires scrolling past explanations. |
| E patterns | 1 → 1 | P1 shortcut visible along with persistent dock. |
| F exam | 1 → 1 | P1 first screen at 390. Facharzt page unchanged. |
| G clinical guides | 1 → 1 | Reference and clinical guidance remain separate from cases. |
| H recovery | 2 → 2 | Home then browser Back. Original hash, focus and history logic preserved. |
| I preferences | 2 language, 1 theme | P1 restored saved modules on narrow screens. Keyboard focus and theme controls exercised. |

## Verification and remaining risks

- Main 979/979 and branch 981/981 passed. Ran 53 non-writing CI commands including syntax checks and data validators. Integrated copy passed budget and mobile tests (12). No review status edits.
- Tested 320×568, 360×800, 375×812, 390×844, 393×852, 402×874, 430×932, 768×1024, 1024×768, 1440×900 and 844×390 across DE/TR/EN and light/dark, plus 200% root text at 320 in each combination. 72 samples per version. Document overflow 2 → 0, sampled label clipping 6 → 0, tab/tool overlap 0 → 0. Desktop PNGs byte-identical. Tools, language, brand, tabs and home links sampled. Secondary header destinations scroll horizontally.
- German home axe checks for contrast, link and button names and valid ARIA values returned no violations in either theme on either version. Automated coverage is partial. Browser zoom, physical devices and screen readers remain unverified.
- First candidate still shifted when header tools loaded. Reserved the row, wrapped enlarged tabs, fixed the long German disclaimer and kept the first destination visible. No changes to clinical imagery, annotations or training logic.
- P1 release check on Safari/WebKit with safe areas, keyboard and text scaling. WebKit download blocked. P2 long setup and lack of universal resume need product review. Above 700px existing smaller controls remain. P3 review secondary header scroll cues. No P0 observed in tested routes.
