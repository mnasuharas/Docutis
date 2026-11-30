# Additional acquisition drafts, batch B

Two new case drafts, two dermoscopic JPEGs and two matching histopathological JPEGs. They are separate from the first package and not loaded in production. Open `review.html` locally: pathology and source diagnosis are behind the reveal control.

The first case is malignant melanocytic matricoma, a malignant adnexal tumour. It must not be relabelled melanoma or placed in the benign-only teaching diagnosis registry. `proposedDiagnosisLinks` records a pending catalog design decision; `diseaseId` is proposed and does not yet resolve in production. This deliberately blocks blind import. The second case maps to the existing seborrheic-keratosis diagnosis with its specific clinicopathological label.

## Sources and rights

- Tahiri Elousrouti et al., Cureus 2023, doi:10.7759/cureus.34105; Figures 2 (dermoscopy), 3 (histopathology). Published source: https://assets.cureus.com/uploads/case_report/pdf/133094/20230123-7981-430ozk.pdf
- Huynh et al., Cureus 2026, doi:10.7759/cureus.101080; Figures 2 (dermoscopy), 3 (histopathology). Published source: https://assets.cureus.com/uploads/case_report/pdf/449681/20260108-86840-ifowjq.pdf

Both PDFs explicitly state CC BY 4.0. No third-party credit was found for these figures. Each image keeps its license and attribution in `cases.json`. Original embedded JPEG bytes are retained; PDF hashes, page numbers, image-object numbers and JPEG hashes are recorded. No generated imagery, crop, resizing or recompression. Wider clinical facial photographs were not included.

`CASE_LICENSING.md` requires a human re-check before setting image sources to `verified`. These automated source inspections do not satisfy that requirement. Images remain `pending_human_verification`. Both sources state consent obtained or waived, without identifying which basis applied to the individual; resolve the publication reuse basis in human review. Clinical content remains review required, with no physician attestation claimed.

The two histology views illustrate the cases but do not by themselves show all diagnostic criteria or immunostains. Ground truth comes from the source case narrative; dermoscopic scale marks and hairs are artifacts. Source differential diagnoses are teaching candidates, not validated visual discriminators. Do not copy generic mimic descriptions into an approved curriculum without image-specific physician review.

## Integration

Apply this batch's patch on a separate branch, or copy its additions into the repository. It does not require the first batch. Fetch current main first, compare DOI/image hashes against concurrent contributions, then resolve human source verification and the malignant diagnosis-link design before integrating eligible cases into `case-data.js`. Add appropriate acquisition/pair provenance and recompute affected generated artifacts only through documented workflows. These cases contain dermoscopy plus histology, with no clinical photograph; do not claim a clinical/dermoscopic pair. Keep histology behind diagnosis reveal in a future learning flow.

Validate draft assets with `python3 drafts/dermoscopy-20261130-b/validate.py` (Pillow required in the authoring environment only; no application dependency added). Run normal production checks after integration.

## Türkçe devir

Bu ikinci paket 2 yeni vaka, 2 dermoskopik görüntü ve aynı vakalara ait 2 histopatoloji görüntüsü içerir. İlk paketten bağımsızdır. Canlıya bağlı değildir. Lisans/onam kontrolü ve nadir malign tanının katalog eşleştirmesi tamamlanmadan otomatik import yapılmamalıdır. Görüntülerin tanı etiketini varsayımla değiştirmeyin.


Production wiring lives in `case-data.js`. This folder is the original package snapshot (licence drafts, source hashes). The interactive `review.html` draft was not published, so source diagnoses stay behind the live catalogue reveal.
