# Repository Guidelines

Docutis is an open-source dermatology reference and education project. Preserve its educational purpose and medical disclaimer in all changes.

## Authoritative Documentation

Consult and keep consistent with the permanent repository documents:

- [DOCUTIS_MASTER_PLAN.md](DOCUTIS_MASTER_PLAN.md) — system architecture and operational blueprint
- [PRODUCT_VISION.md](PRODUCT_VISION.md) — mission, audiences, and regulatory boundaries
- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) — Academy palette, typography, shared viewer, and accessibility rules
- [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) — 18-item phased roadmap and approval status
- [MEDICAL_GOVERNANCE.md](MEDICAL_GOVERNANCE.md) — clinical safety, anti-leakage, licensing, and review rules
- [PROJECT_STATUS.md](PROJECT_STATUS.md) — live metrics, completed phases, and known limitations
- [DECISION_LOG.md](DECISION_LOG.md) — durable architectural decisions
- [CLINICAL_REVIEW_BACKLOG.md](CLINICAL_REVIEW_BACKLOG.md) — missing case-specific explanations and clinical review queues
- Governance & data schemas: [REVIEW_SCHEMA.md](REVIEW_SCHEMA.md), [MEDIA_GOVERNANCE.md](MEDIA_GOVERNANCE.md), [CASE_SCHEMA.md](CASE_SCHEMA.md), [PAIRED_MODALITY.md](PAIRED_MODALITY.md), [TRAINING_ELIGIBILITY.md](TRAINING_ELIGIBILITY.md).

## Medical content

- Do not add unsupported clinical claims.
- Add reliable, current references for new or substantially changed medical content.
- Treat AI-generated medical content as a draft that requires clinician review before it is considered reliable.
- Clearly preserve uncertainty and avoid presenting educational material as a substitute for professional judgment or current clinical guidelines.
- Never fabricate missing Atlas sections, case-specific differential rationales, or unverified diagnostic answer keys.
- Never invent image annotation coordinates; `image-viewer.js` accepts only clinician-reviewed natural-pixel annotations tied to an exact `imageId`.
- Never imply that a textbook dermoscopic structure is present in a specific photograph unless verified for that image.
- Never apply CSS colour, contrast, or brightness filters to medical photographs.
- Preserve blind assessment integrity: prevent pre-reveal diagnosis leakage and exclude Atlas-revealed cases from blind statistics.

## Technical scope

- Keep the stack lightweight: HTML, CSS, and vanilla JavaScript compatible with GitHub Pages.
- Do not introduce frameworks, build tools, or external dependencies without explicit user approval.
- Use the single production data loaders (`case-loader.js`, `case-index.js`, `case-chunks/*.js`, `data.js`, `media-data.js`, `pattern-data.js`); never duplicate clinical records into static snapshots.
- Consolidate image inspection on the shared `image-viewer.js` (`window.DOCUTIS_VIEWER`) component and cross-module navigation on `academy-continuity.js` (`window.DOCUTIS_CONTINUITY`).
- Respect the home first-load budget (`<= 300 KB` gzipped, `<= 30` eager scripts, `<= 10` eager stylesheets in `tests/first-load-budget.test.js`) and no-gamification guard (`tests/no-gamification.test.js`).
- Keep disease records structurally consistent, including their core fields, category mapping, and reference entries.
- Consider responsive layout (320px–1920px), long German medical terminology wrapping, touch interaction, keyboard accessibility, and readable presentation.

## Validation

After relevant changes, run the full validation scripts and dependency-free test suite (`CI=true node --test tests/*.test.js`). Test page loading, search, category grouping, condition cards, detail sections, Focus, Atlas, shared image viewer, learning continuity, and reference links across EN/TR/DE, light/dark themes, desktop and mobile widths, and keyboard navigation.

## Change discipline

- Keep changes focused and avoid modifying unrelated files.
- Use concise commit messages that match the change.
- Do not merge into `main` or deploy when a task explicitly requests review and approval before merging.
- The project owner explicitly authorized commits, pushes, merges, and publication for requested Docutis work on 2026-12-03, including the five trilingual cases and subsequent requested changes. This standing approval satisfies the explicit-approval requirement for routine work unless overridden by explicit task instructions (such as Phase 2.1's pre-merge quality gate) or revoked/narrowed by the owner. Medical sourcing, honest review status, validation, and all other safeguards still apply.
