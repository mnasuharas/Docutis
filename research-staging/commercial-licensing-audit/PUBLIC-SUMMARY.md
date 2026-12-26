# Image licensing audit: public summary

*This is a technical audit, not legal advice. Baseline commit `6f6fc48e8dd631f461e02d1b29f5c6c13d72b091`, 26 December 2026. File-level findings are held privately by the project owner.*

| Measure | Result |
|---|---|
| Physical image files | 728 |
| Unique files by SHA-256 | 723 |
| Unique third-party photo files by SHA-256 | 703 |
| Unique original photographs | at least 621 (distinct source files; one source figure can hold several photos) |
| Unique publications | 120 |
| Institutional datasets | 7 named ISIC contributors, 1 anonymous ISIC group, 2 Mendeley datasets |
| Unique lesions where verified | 183 (ISIC lesion IDs; unknown for the rest) |
| Attributable copyright owners | at least 121 distinct holder statements; unknown for 122 files |
| CC0 | 164 |
| Public domain | 16 |
| CC BY 4.0 | 471 |
| CC BY 2.5 | 1 |
| CC BY 2.0 | 1 |
| CC BY, version not stated | 14 |
| CC BY-SA 4.0 | 27 |
| CC BY-SA 3.0 | 11 |
| Project-owned | 20 |
| NonCommercial, confirmed | 0; 3 more have conflicting statements that include NonCommercial |
| NoDerivatives | 0 found |
| Unregistered in the central table | 37 |
| Missing author in the central table | 59 |
| Files shown without any credit in at least one module | 306 |
| Conflicting licence statements | 15 files |
| Images with identifiable features | 2 identifiable, 45 potentially identifiable, 8 uncertain |
| Explicit publication consent | 99 for images, 37 general |
| Documented ethics waiver (HIBA) | 105 |
| Insufficient privacy evidence | 459 |
| Commercial education: supported now, once credits are fixed | 127 GREEN; 569 YELLOW need a privacy or licence decision |
| Commercial AI training: supported | 12 (project schematics, no patient photo) |

## Risk classes

| Class | GREEN | YELLOW | RED | UNKNOWN |
|---|---|---|---|---|
| Copyright | 641 | 84 | 3 | 0 |
| Attribution | 329 | 356 | 43 | 0 |
| Patient privacy | 143 | 556 | 29 | 0 |
| Dataset restrictions | 348 | 380 | 0 | 0 |
| Commercial education | 127 | 569 | 32 | 0 |
| Social media | 12 | 666 | 50 | 0 |
| AI training | 12 | 684 | 32 | 0 |
| Overall today | 19 | 677 | 32 | 0 |
| Overall after the credit fix | 127 | 569 | 32 | 0 |

YELLOW mostly means that consent or privacy evidence is incomplete. It is not a finding that a use is illegal.

## Files per use

| Use | GREEN | YELLOW | RED | UNKNOWN |
|---|---|---|---|---|
| A. Free educational website | 127 | 573 | 28 | 0 |
| B. Paid educational website | 127 | 569 | 32 | 0 |
| C. Subscription platform | 127 | 569 | 32 | 0 |
| D. iOS app | 12 | 684 | 32 | 0 |
| E. Android app | 12 | 684 | 32 | 0 |
| F. Paid university training | 127 | 569 | 32 | 0 |
| G. Paid clinical courses | 127 | 569 | 32 | 0 |
| H. Downloadable PDF | 127 | 569 | 32 | 0 |
| I. Printed textbook | 127 | 569 | 32 | 0 |
| J. Organic social media | 12 | 666 | 50 | 0 |
| K. Advertising | 12 | 130 | 586 | 0 |
| L. AI training research | 131 | 565 | 32 | 0 |
| M. Commercial AI training | 12 | 684 | 32 | 0 |
| N. AI validation | 131 | 565 | 32 | 0 |
| O. Redistribution of the original dataset | 12 | 684 | 32 | 0 |

## Coverage

| Area | Coverage | Detail |
|---|---|---|
| Automated metadata review | 100% | 728 of 728 files |
| Original source verification | 100% licence record; 88% image match | 626 of 708 third-party files matched to the original picture; 82 checked by source record only |
| Individual visual inspection | 100% | 703 of 703 unique photo files, by AI on contact sheets; no clinician review |
| Attribution verification | 100% of files; 25 modules in 4 settings | light and dark, desktop and mobile, not every combination |
| Patient privacy assessment | 100% first pass | needs confirmation by a person |
| Commercial-use assessment | 100% first pass | 15 scenarios per file |
