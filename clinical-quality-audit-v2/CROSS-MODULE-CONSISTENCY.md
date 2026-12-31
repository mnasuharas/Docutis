# Cross-module comparison · a844092ed5e7f2939fd684cdb666647c63e105f0

Targeted overlap review. These are content comparisons, not claims of automatic navigation or exhaustive coverage. Source keys are in [verification](SOURCE-VERIFICATION.md).

## Discrepancies

- **X02 · P1**  `praxis-treatments-b2.js:19,152,177,180` labels a 250 mg source but routes to CR, a 10 mg/g cream. The oral line cites [4], the guideline, so this is a broken supporting source, not proof of a wrong dose. `sprechstunde/simulations/sim-008.companion.mjs:20` raises hepatic and renal checks. Use the actual tablet label TB §§4.4–4.5 for that question. For this label liver testing is specified before therapy and after 4–6 weeks. Validate ingredient, route, unit and formulation together.
- **X01 · P1**  `praxis-treatments-b3.js:72–74` makes an ICU or burns unit sound mandatory immediately in every SJS/TEN case. `sprechstunde/simulations/sim-010.mjs:16–18,26` appropriately prioritises immediate hospital care. EN §3.5.3 pp37–38 calls for early coordination and a severity-based decision on transfer. Do not postpone initial stabilisation pending a specific bed. EN rec 3.4 describes the specialist clock, not a waiting period. `fach/pack-cc.mjs:3–6` names the more direct German S3 source.
- **X03 · P2**  `praxis-treatments-b4.js:27–28,337,342–347` places a generic product caveat beside paediatric weights. `sprechstunde/simulations/sim-012.companion.mjs:20` states the German off-label distinction directly. TC pp9–10,35 supports this distinction at publication. The general and German claims can coexist. Present indication and jurisdiction before dose examples. Species preference alone does not authorise a product. Verify current stock and product details separately.

## Differences that do not establish a contradiction

|Topic|Comparison and disposition|
|---|---|
|Acne| `praxis-treatments-b1.js:48–57` describes identified products and adjustment for irritation. `fach/pack-ag.mjs:789–811` concerns antibiotic stewardship. `sprechstunde/simulations/sim-001.mjs:7–12,26` does not establish any antibiotic or formulation. No direct dose conflict. Add a product identity gate.|
|Hand function| `fach/oral.mjs:102` asks for PsA screening. `sprechstunde/simulations/sim-004.mjs:9–10,17,26` gives one negative and offers more screening. Neither rules out joint disease. Pit morphology remains distinct from PS p22.|
|Scabies| `fach/oral-board-v3.mjs:766–769,787` starts with a confirmed case and discusses application and persistent itch. `sprechstunde/simulations/sim-006.mjs:26` concerns clinical likelihood in a child. Do not import adult instructions or confirmation. RK and IA address different questions.|
|Nails| `fach/oral.mjs:210` and `sprechstunde/simulations/sim-008.mjs:14,26` retain trauma. The Praxis systemic pathway requires separate extent and contraindication assessment. No specimen is provided here.|
|Clinical Cases| `case-chunks/b20261202.js:6`, case-b20261202-03, is labelled melanoma in situ. `sprechstunde/simulations/sim-011.mjs:14,26` describes an unconfirmed different lesion. Link after discussion only. Do not import its diagnosis into the hypothetical case.|
|Diagnosis and follow-up| `diagnosis-pages/cutaneous-melanoma.js:1297–1320` discusses wider margins and sentinel-node assessment. MM 8.33–34 concerns the initial complete narrow diagnostic excision. `followup-data.js:46–54,133–136` references a 2020 surveillance version and distinguishes in situ disease. Neither definitive margins nor stage intervals can be assigned to sim-011. Revalidate the surveillance schedule independently before reuse.|
|Scalp| `fach/topic-checks.mjs:235,245` tests kerion and hair breakage. `sprechstunde/simulations/sim-012.companion.mjs:16–17` adds a management fork. TC p15 cautions about bacterial complications. Do not convert recognition into an absolute rule for all abscesses.|

No paired treatment conflict was established for the remaining topics in this targeted sample. No claim about unpublished Therapiekompetenz content.
