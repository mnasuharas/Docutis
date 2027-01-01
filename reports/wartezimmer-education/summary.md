# Wartezimmer educational quality audit

Registered V2 consultations: 175
Findings: P0 0, P1 0, P2 649, P3 129

## Blind guessing baselines

| Language | Items | Random | Longest | Shortest | First after shuffle | Cautious |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| de | 793 | 31.2% | 36.3% | 25.0% | 30.4% | 35.9% |
| tr | 793 | 31.2% | 43.3% | 19.7% | 30.4% | 42.4% |
| en | 793 | 31.2% | 37.7% | 22.3% | 30.4% | 36.7% |

Hit means the guessed set contains at least one supported option. This is a blind heuristic, not psychometric validation.

## Ranked backlog (top 30)

- sim-009: score 270; P0 0 P1 0 P2 13 P3 1
- sim-811: score 250; P0 0 P1 0 P2 12 P3 1
- sim-012: score 240; P0 0 P1 0 P2 12 P3 0
- sim-714: score 240; P0 0 P1 0 P2 12 P3 0
- sim-816: score 240; P0 0 P1 0 P2 11 P3 2
- sim-804: score 180; P0 0 P1 0 P2 9 P3 0
- sim-834: score 180; P0 0 P1 0 P2 7 P3 4
- sim-873: score 180; P0 0 P1 0 P2 9 P3 0
- sim-860: score 170; P0 0 P1 0 P2 7 P3 3
- sim-002: score 160; P0 0 P1 0 P2 8 P3 0
- sim-004: score 160; P0 0 P1 0 P2 7 P3 2
- sim-005: score 160; P0 0 P1 0 P2 8 P3 0
- sim-713: score 160; P0 0 P1 0 P2 8 P3 0
- sim-756: score 160; P0 0 P1 0 P2 8 P3 0
- sim-806: score 160; P0 0 P1 0 P2 8 P3 0
- sim-841 (owned): score 160; P0 0 P1 0 P2 7 P3 2
- sim-866: score 160; P0 0 P1 0 P2 5 P3 6
- sim-702: score 150; P0 0 P1 0 P2 7 P3 1
- sim-706: score 150; P0 0 P1 0 P2 6 P3 3
- sim-815: score 150; P0 0 P1 0 P2 7 P3 1
- sim-836 (owned): score 150; P0 0 P1 0 P2 7 P3 1
- sim-870: score 150; P0 0 P1 0 P2 6 P3 3
- sim-011: score 140; P0 0 P1 0 P2 7 P3 0
- sim-716: score 140; P0 0 P1 0 P2 7 P3 0
- sim-717: score 140; P0 0 P1 0 P2 5 P3 4
- sim-808: score 140; P0 0 P1 0 P2 7 P3 0
- sim-001: score 130; P0 0 P1 0 P2 6 P3 1
- sim-759: score 130; P0 0 P1 0 P2 6 P3 1
- sim-851: score 130; P0 0 P1 0 P2 5 P3 3
- sim-864: score 130; P0 0 P1 0 P2 4 P3 5

## Limitations

- Heuristic warnings are not clinical approval.
- No learner response data were available, so guessing baselines are not psychometric validation.
- Runtime option order uses the existing stable shuffle in contract.mjs.
- Standard safety-net wording is excluded from recycled-option flags when it matches safety stems.
