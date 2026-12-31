# Browser test

Run on 2026-12-31 against the built preview at commit `8775ae8b59c1a21c1bfcd3f22072a19fb0b2a387` in Chrome 159 with `tests/browser-harness.html`.

**Result: passed. 5832 checks, 0 failed, 0 script errors.**

| Dimension | Covered |
|---|---|
| Widths | 320, 390, 402, 430, 768, 1440 px |
| Languages | German, Turkish, English |
| Appearance | light, dark |
| Combinations | 36, with 26 views each |

Checked in every view: no horizontal overflow, nothing cut off, controls at least 44 px high (inline source links excepted), text contrast at least 4.5:1, correct page language, no broken text.

Checked in every combination: a commitment without a question is refused, a full run through one failure exercise and one decision exercise, missing critical information blocks the decision, option comparison, source dialog, search, list of completed exercises.

## Limits

- Each width was an embedded frame with that viewport on one desktop browser, not a physical phone. Safari and Firefox were not tested.
- Keyboard use was built in (native controls, visible focus, skip link) but not run through by hand. No screen reader was used.
- The pages inside the harness are a selection. All 124 addresses were opened in three languages in a simulated page (jsdom) without errors.

## Screenshots

- `screenshots/phones-320-390-402-430.png`
- `screenshots/tablet-768-dark-light.png`
- `screenshots/desktop-1440.png`

## Existing repository tests

`CI=true node --test tests/*.test.js`: 1184 tests, 1169 passed, 14 failed, 1 skipped. The same 14 fail on `main` (a844092) in the same environment; they need a local Chrome, which was not available. The existing GitHub workflow does not run the tests of this module.
