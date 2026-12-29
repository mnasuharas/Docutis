# Facharzttraining 2.3 — Visual QA & Redesign Evidence

This directory stores before/after browser-rendered visual QA evidence for the presentation-only UI/UX refinement stacked on PR `#348` (`feature/academy-2-3-facharzttraining`).

- **Base branch:** `feature/academy-2-3-facharzttraining` (`cf8097ee119a5a585210896e67180ca85ce35237`)
- **Design branch:** `design/academy-2-3-premium-facharzttraining`
- **Renderer:** Headless Chrome (`tests/support/chrome-start.js`) with isolated local test storage fixtures (never shipped in production code)
- **Scope:** Presentation layer only (`facharzt.html`, `fach/style.css`, `fach/ui.mjs`, `fach/explore.mjs`, `fach/session.mjs`, minimal UI wiring in `fach/app.mjs`, and `tests/facharzt-ui-redesign.test.js`). Clinical content, answer keys, spaced-repetition logic (`fach/engine.mjs`), storage schema (`docutis-fach-v2`), shared history/continuity, and homepage budgets remain untouched.

## Key Before / After Comparisons (Mobile `390×844` & Desktop `1440×900`)

| View | Before (`PR #348`) | After (`Pass 3`) | Key Refinements |
| --- | --- | --- | --- |
| New user dashboard (`DE`) | [before/01-new-user-dashboard.png](before/01-new-user-dashboard.png) | [after/01-new-user-dashboard.png](after/01-new-user-dashboard.png) | Welcoming first-time hero with curriculum scope chips (`125 Themen`, `56 mit Aufgaben`, `178 Lernziele`, `15 Fallprüfungen`), segmented `5/10/20 Min.` control, and above-the-fold primary CTA; avoids discouraging zero-filled statistics. |
| Returning user dashboard (`DE`) | [before/02-returning-dashboard.png](before/02-returning-dashboard.png) | [after/02-returning-dashboard.png](after/02-returning-dashboard.png) | Rounded-cap SVG coverage ring with tabular `%` + `n/total` denominator, clear non-prediction note, integrated "Dein Training für heute" card, and clickable 5-metric analytical strip. |
| Topic Explorer (`Themen`) | [before/04-topic-explorer.png](before/04-topic-explorer.png) | [after/04-topic-explorer.png](after/04-topic-explorer.png) | Search field with icon & clear button, scrollable status filter pills with live counts & edge fade cues, full-row tap interaction, subtle open-topic actions, and calm pending curriculum entries without fake `Starten` buttons. |
| Topic Detail (`Malignes Melanom`) | [before/07-melanoma-detail.png](before/07-melanoma-detail.png) | [after/07-melanoma-detail.png](after/07-melanoma-detail.png) | Back link, elevated hero with topic CTA + tonal "Schwächen gezielt trainieren", honest single-item competency markers (no misleading 100%-filled bar after 1 answer) vs proportional multi-item bars, and structured `Weiterlernen` panel. |
| Review Queue (`Wiederholen`) | [before/09-review-queue.png](before/09-review-queue.png) | [after/09-review-queue.png](after/09-review-queue.png) | Urgent due summary banner, deduplicated priority queue, collapsible upcoming reviews, and intentional positive empty state ([after/10-empty-review.png](after/10-empty-review.png)). |
| Examination Hub (`Prüfung`) | [before/11-exam-hub.png](before/11-exam-hub.png) | [after/11-exam-hub.png](after/11-exam-hub.png) | Three distinct examination cards (`Kurzprüfung`, `Fallprüfung`, `Mündliche Prüfung`) with compact 3-column question-count row and transparent disclosure of the shared 15-case bank. |
| Active Examination Question | [before/12-active-exam-question.png](before/12-active-exam-question.png) | [after/12-active-exam-question.png](after/12-active-exam-question.png) | Single-row compact session header, `A`/`B`/`C` option badges matching shuffled order, quiet `Unsicher` footer, and deferred feedback preserved. |
| Structured Clinical Feedback | [before/14-correct-feedback.png](before/14-correct-feedback.png) | [after/14-correct-feedback.png](after/14-correct-feedback.png) | Semantic colour + icon verdict (never red-bordered on correct answers), clear `Deine Wahl`, `Kernaussage`, `Begründung`, and `Quelle` hierarchy. Incorrect state: [after/15-incorrect-feedback.png](after/15-incorrect-feedback.png). |
| Oral Examination | [before/16a-oral-prompt.png](before/16a-oral-prompt.png) | [after/16a-oral-prompt.png](after/16a-oral-prompt.png) | Clinical case callout, single-row `60 s` timer + reveal CTA, and 3-column semantic self-assessment grid ([after/16b-oral-reveal.png](after/16b-oral-reveal.png)). |
| Session Summary | [before/17-session-summary.png](before/17-session-summary.png) | [after/17-session-summary.png](after/17-session-summary.png) | Four distinct outcome tiles (`Unabhängig richtig`, `Selbsteinschätzung`, `Falsch`, `Unsicher`), next-review and gap notes, balanced primary/secondary actions, and expandable detailed review. |
| Dark Mode (`Mobile`) | [before/18a-dark-dashboard.png](before/18a-dark-dashboard.png) | [after/18a-dark-dashboard.png](after/18a-dark-dashboard.png) | Dedicated dark surface hierarchy, eliminated pink unclassed-link bleed from `academy.css`, and calibrated contrast across dashboard, detail ([after/18b-dark-melanoma.png](after/18b-dark-melanoma.png)), and active questions ([after/18c-dark-question.png](after/18c-dark-question.png)). |
| Desktop (`1440×900`) | [before/21a-desktop-dashboard.png](before/21a-desktop-dashboard.png) | [after/21a-desktop-dashboard.png](after/21a-desktop-dashboard.png) | Intentional 2-column hero, 5-column analytical strip, main + sidebar layout across dashboard, explorer ([after/21b-desktop-topics.png](after/21b-desktop-topics.png)), melanoma detail ([after/21c-desktop-melanoma.png](after/21c-desktop-melanoma.png)), and dark mode ([after/21d-desktop-dark.png](after/21d-desktop-dark.png)). |

## Additional Visual & Edge-Case Evidence (`after/`)

- **Filtered topics & live search:** [after/05-filtered-topics.png](after/05-filtered-topics.png), [after/06-search-results.png](after/06-search-results.png)
- **Localisation (`TR` & `EN`):** [after/19a-turkish-dashboard.png](after/19a-turkish-dashboard.png), [after/20a-english-dashboard.png](after/20a-english-dashboard.png)
- **Smallest viewport (`320×568`) with long German disease name:** [after/22-long-german-320.png](after/22-long-german-320.png)

## Verified QA Matrix

- **Viewports verified with 0 horizontal overflow and 0 nav-tab clipping:** `320×568`, `360×800`, `375×812`, `390×844`, `402×874`, `430×932`, `844×390` (landscape), `768×1024`, `1024×768`, `1440×900`, `1920×1080`.
- **Accessibility checks:** Skip link, semantic headings, keyboard focus rings, `aria-current="page"`, `aria-pressed` on duration & filter controls, `prefers-reduced-motion` guard, 135% root font enlargement without tab overlap or horizontal overflow, and non-colour-only semantic feedback icons + labels.
- **Long German disease names verified at `320px`:** `Dermatofibrosarcoma protuberans`, `Plattenepithelkarzinom der Haut`, `Hidradenitis suppurativa`, `Mycosis fungoides und Sézary-Syndrom`, `Aktinische Keratose und Feldkanzerisierung`, `Livedo racemosa und Livedovaskulopathie`.
