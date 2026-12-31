# Mobile Experience 4.0 · owner handoff

Reviewed main aee09414 on 30 December 2026. PRs 343, 346, 368, 369 and 370 were open. No dependency on their branches. This draft leaves production unchanged.

## Reproduce

From a clean Git checkout on this branch, use Node 24 and Git. Run the commands below in a POSIX shell. Use a fresh localhost port to avoid a previously registered service worker.

```sh
preview=$(node scripts/mobile-ux-v4/preview.cjs)
python3 -m http.server 8040 --bind 127.0.0.1 --directory "$preview"
```

Open http://127.0.0.1:8040/ at 390 × 844. The copy uses tracked working-tree files and skips Pages image exclusions. It contains educational data. Serve locally only.

For the comparison, make Playwright available to Node outside the project. Set CHROME to the Chromium executable if needed. Optionally set AXE to a local axe.min.js. Use ENGINE=webkit without CHROME when installed.

```sh
CI=true node --test tests/*.test.js
node scripts/mobile-ux-v4/check.cjs /tmp/docutis-review
```

Open Docutis-Galeri.html in the output directory. It contains nine pairs with a toggle. metrics.json contains all samples. Full captures use the browser's native fixed-element handling. Daily and training frames align to their sections. All other pairs start at the top.

## Next action for integration owner

Run `git apply --check mobile-ux-v4/integration.patch` on the integration branch. Apply once with `git apply mobile-ux-v4/integration.patch`. This appends mobile-ux-v4/mobile.css to academy.css. No new link, script, build step or route. Keep the canonical CSS and patch in sync. For rollback use `git apply -R mobile-ux-v4/integration.patch`. Refresh the CSS cache key during the normal release process if needed.

Recheck the combined header, home destinations, image viewer and back navigation after other PRs land. Verify iOS Safari with expanded toolbars, keyboard and VoiceOver before release. No merge or deployment made.
