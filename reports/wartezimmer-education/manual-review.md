# Manual review notes

Reviewed 32 consultations after the automated audit: sim-001, 006, 010, 011, 721, 733, 751, 801, 821, 822, 835, 836, 838, 840, 841, 844, 851, 858, 870, 872, 886, 889, 891, 894, 896, 897, 898, 902, 904, 905, 909, 913.

These notes separate confirmed defects from heuristic warnings. They are not clinician approval.

## Confirmed and implemented in owned cases

- Dummy option tails such as `ohne die übrigen Befunde mitzuwerten`, `without weighing the other findings`, `diğer bulguları birlikte değerlendirmeden`, `trotz fehlender Sicherheitsprüfung` and `und den Plan danach ausrichten` were present in owned visits and made weak options identifiable by a repeated stem.
- After removal, some distractors became short enough to trigger the existing length-hint rule. Those distractors now carry a parenthetical restatement of an already recorded examination finding. This restores structural length balance. The parenthetical style still needs editorial polishing before release.

## Confirmed proposals for other owners

- sim-721 and sim-733 reuse management wording such as `Nur den bisherigen Versuch verlängern und auf spontane Besserung warten` across unrelated decisions.
- Later oncology prompts name a histology diagnosis after work-up. That can be intentional once the result is known. It is not scored here as pre-decision leakage.

## Heuristic warnings, not confirmed defects

- Negation and urgency screens remain noisy across DE/TR/EN morphology.
- Blind guessing baselines are descriptive only. No learner-response data were available.
- Follow-up scenes without a weak-choice branch are a realism warning, not proof that every outcome is identical.

## Physician review

All 175 visits remain `clinician review required`. No source was invented and no clinician approval is claimed.
