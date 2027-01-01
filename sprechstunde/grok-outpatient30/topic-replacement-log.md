# Topic replacement log

Verified against the 175-visit baseline on `codex/wartezimmer-175-full-v2` at `1bc2b01`, inventory `2027-01-01`, and open PRs #409 to #412. Same diagnosis was kept only when the decision and learning objective differ.

| Slot | Requested topic | Decision | Why |
| --- | --- | --- | --- |
| 02 | Acne failure from irritation and poor adherence | Replaced by nodular acne with early scarring | `sim-001` already teaches inadequate adapalene/BPO use, irritation and true later failure |
| 05 | Perioral dermatitis after facial steroid | Replaced by tinea faciei after facial corticosteroid | `sim-723` is already perioral dermatitis with rebound counselling |
| 07 | Occupational hand eczema in a healthcare worker | Replaced by palmoplantar psoriasis versus hyperkeratotic hand eczema | `sim-002` is already occupational hand eczema with wet-work history |
| 14 | Female pattern loss with concurrent shedding | Replaced by traction alopecia | `sim-005` already separates telogen shedding from pattern loss, `sim-742` is androgenetic alopecia |
| 16 | Scarring alopecia biopsy site | Replaced by acne keloidalis nuchae | `sim-813` and `sim-871` already teach active-edge biopsy in scarring alopecia |
| 19 | Chronic spontaneous urticaria after antihistamine | Replaced by ACE-inhibitor angioedema without wheals | `sim-009` already teaches on-demand use versus true antihistamine failure and step-up |
| 24 | Early hidradenitis treated as abscesses | Replaced by recurrent furunculosis versus a drainable abscess | `sim-724` is already hidradenitis with recurrent axillary drainage |
| 29 | Field cancerization with multiple actinic keratoses | Replaced by actinic cheilitis | `sim-732` already teaches field cancerization hiding an invasive focus |

Kept with a different objective:

- `01` genuine failure after correctly applied adapalene/BPO, unlike `sim-001`
- `06` papulopustular rosacea after topical failure, unlike `sim-007` which is redness, expectation and ocular warning
- `10` adult atopic dermatitis still uncontrolled after adequate topical care, unlike `sim-721` which reconstructs unused cream
- `15` alopecia areata treatment and follow-up, unlike `sim-707` which classifies patchy loss
- `18` isolated nail psoriasis, while `sim-008` starts from suspected onychomycosis and lists psoriasis as a later differential
- `22` widespread plaque psoriasis after topical failure, unlike `sim-004` limited plaques in a pianist
- `30` venous leg ulcer, while `sim-738` and `sim-739` cover oedema and stasis dermatitis without an ulcer
- `21` inverse psoriasis after failed antifungal, while `sim-725` is candidal intertrigo
