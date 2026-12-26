# Loading and performance

**v0.3:** the start needs 91 KB of scripts (compressed) instead of 76 KB in v0.2, the first exercise 107 KB instead of 92 KB. The difference is the answer rules, the longer texts and the new analysis. Measured with `tools/measure-load.js`. Times in the browser were not measured again. Everything below is from v0.2.

v0.1 was measured before any change to the loading. Both versions were then measured with the same page and the same script on 26 December 2026.

## What changed

- The page starts from `data/case-catalogue.js` (39 KB, 11 KB compressed): group, label, category, patterns and answer options of each case. `tools/build-catalogue.js` builds it from the production files, and a test fails when the two differ.
- The full record of a case loads when the case is opened. The next case and the dictionary for the explanation load while the learner looks at a picture, but not on a data saver.
- If the page runs inside Docutis, `src/source.js` uses the production function `DOCUTIS_LOAD_CASE_RECORD`. A test runs it with the real `case-loader.js`. Otherwise the same chunk files are added once each.
- A download that fails or stalls shows a message and a button to try again. Nothing is recorded meanwhile.

## Measured in the browser

`tests/measure.html`, Turkish, Chromium 159, files from raw.githack.com. "First visit" means that neither the browser nor the file server had the files.

| Turkish interface | v0.1 | v0.2 |
| --- | --- | --- |
| Case files at start | 18 | 0 |
| Transferred at start, pictures not counted | 644 KB | 110 KB |
| Transferred until the first exercise | 644 KB | 143 KB |
| First visit: page ready | 1.8 and 2.0 s | 0.8 to 0.9 s (3 visits) |
| First visit: first exercise with picture | 1.9 and 2.2 s | 1.5 to 1.6 s (3 visits) |
| Repeat visit: first exercise (median of 5) | 79 to 85 ms | 77 to 86 ms |

Two more v0.1 visits, whose files the server already had, needed 0.9 and 1.2 s until the first exercise. No such visit was measured for v0.2, so these are not compared.

**How to read this.** The large gain is in bytes. The first picture now needs a second round trip after the tap, so the time gain is smaller, and on repeat visits there is none. The test connection was very fast. As a calculation, not a measurement: at 1.6 Mbit/s, 644 KB take about 3.3 s and 143 KB about 0.7 s, without waiting times.

## Measured without a browser

`node tools/measure-load.js`: script files only, gzip, and heap growth in a fresh V8 context after garbage collection.

| Until | Language | v0.1 gzip | v0.2 gzip | v0.1 memory | v0.2 memory |
| --- | --- | --- | --- | --- | --- |
| Start | Turkish | 604 KB | 76 KB | 4.5 MB | 0.5 MB |
| Start | German | 871 KB | 76 KB | 5.8 MB | 0.5 MB |
| Start | English | 349 KB | 76 KB | 3.1 MB | 0.5 MB |
| First exercise | Turkish | 604 KB | 92 KB | 4.5 MB | 0.7 MB |
| First explanation | Turkish | 604 KB | 347 KB | 4.5 MB | 2.5 MB |
| First explanation | German | 871 KB | 614 KB | 5.8 MB | 3.8 MB |

The dictionaries are the largest remaining part. Splitting them by case chunk would need a change in production and was not done. Memory of the whole browser tab, with pictures and layout, was not measured reliably: the browser's own figure varied more between runs than between versions.

## Learning data

| | v0.1 | v0.2 |
| --- | --- | --- |
| Size of 484 synthetic answers | 498 KB | 46 KB |
| Per answer | about 1 KB | about 96 bytes |
| Saving one more answer after 14,500 answers (Node) | not measured | about 15 ms |
