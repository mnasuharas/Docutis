# Internal preview

Open visual-library/preview.html from a checkout or serve the repository locally. No package install, fetch, build or external runtime is required. Only following a bibliography link navigates online. Search any of the three names, choose a family and set the thumbnail width in CSS pixels. Open Detail to compare with the thumbnail and follow the illustration link for full resolution. Compare retains both sides when one matches. Clear Show cues for unlabelled pairs.

Use manifest.json as the source of truth. Regenerate the offline copy from visual-library with

```sh
node -e 'const fs=require("node:fs"); fs.writeFileSync("visual-library.js","// Offline copy of manifest.json. Parity is tested.\nconst visualLibrary = "+JSON.stringify(require("./manifest.json"),null,2)+";\n")'
```

Paths are relative to visual-library. IDs are local and stable. Only canonicalPatternId joins an exact existing pattern. Null means no join. Do not infer equivalence from a translated label or a wider parent term. Keep bundled input trusted and reviewed since preview templates render its markup. Run node --test tests/visual-library-*.test.js at root with Node 24 and Python 3 for XML validation. Both sheets are self-contained SVG snapshots. Refresh them when drawings or copy change.

No site entry point, offline cache, reasoning code or registry consumes this library. Before any integration obtain clinician approval per revision and retain the education disclaimer. Identification, location, matching and progression remain unavailable. Require image-specific evidence, rights, privacy and teaching approval for photos and separately validated coordinates for location. The current renderer deliberately accepts only schematic content. Do not expose private research records.
