# Wartezimmer educational quality audit

Registered V2 consultations: 175
Findings: P0 0, P1 0, P2 689, P3 115

## Blind guessing baselines

| Language | Items | Random | Longest | Shortest | First after shuffle | Cautious |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| de | 793 | 19.7% | 20.7% | 14.6% | 19.3% | 20.7% |
| tr | 793 | 19.7% | 28.7% | 10.2% | 19.3% | 20.3% |
| en | 793 | 19.7% | 22.6% | 12.5% | 19.3% | 20.6% |

Exact match is supported-set agreement. Variable-count items are averaged across every permitted pick count. Intersection is no longer the headline metric.

| Language | Random normalized | Longest normalized | Shortest normalized |
| --- | ---: | ---: | ---: |
| de | 46.4% | 49.3% | 41.5% |
| tr | 46.4% | 56.3% | 37.3% |
| en | 46.4% | 50.9% | 40.2% |

Hit means the guessed set contains at least one supported option. This is a blind heuristic, not psychometric validation.

## Ranked backlog (top 30)

- sim-012: score 260; P0 0 P1 0 P2 13 P3 0
- sim-009: score 250; P0 0 P1 0 P2 12 P3 1
- sim-811: score 250; P0 0 P1 0 P2 12 P3 1
- sim-714: score 240; P0 0 P1 0 P2 12 P3 0
- sim-816: score 240; P0 0 P1 0 P2 11 P3 2
- sim-834: score 200; P0 0 P1 0 P2 8 P3 4
- sim-873: score 200; P0 0 P1 0 P2 10 P3 0
- sim-713: score 180; P0 0 P1 0 P2 9 P3 0
- sim-804: score 180; P0 0 P1 0 P2 9 P3 0
- sim-806: score 180; P0 0 P1 0 P2 9 P3 0
- sim-706: score 170; P0 0 P1 0 P2 7 P3 3
- sim-860: score 170; P0 0 P1 0 P2 7 P3 3
- sim-002: score 160; P0 0 P1 0 P2 8 P3 0
- sim-004: score 160; P0 0 P1 0 P2 7 P3 2
- sim-717: score 160; P0 0 P1 0 P2 6 P3 4
- sim-808: score 160; P0 0 P1 0 P2 8 P3 0
- sim-866: score 160; P0 0 P1 0 P2 5 P3 6
- sim-876: score 160; P0 0 P1 0 P2 8 P3 0
- sim-702: score 150; P0 0 P1 0 P2 7 P3 1
- sim-710: score 150; P0 0 P1 0 P2 5 P3 5
- sim-759: score 150; P0 0 P1 0 P2 7 P3 1
- sim-815: score 150; P0 0 P1 0 P2 7 P3 1
- sim-841 (owned): score 150; P0 0 P1 0 P2 7 P3 1
- sim-851: score 150; P0 0 P1 0 P2 6 P3 3
- sim-005: score 140; P0 0 P1 0 P2 7 P3 0
- sim-007: score 140; P0 0 P1 0 P2 7 P3 0
- sim-011: score 140; P0 0 P1 0 P2 7 P3 0
- sim-709: score 140; P0 0 P1 0 P2 7 P3 0
- sim-716: score 140; P0 0 P1 0 P2 7 P3 0
- sim-756: score 140; P0 0 P1 0 P2 7 P3 0

## Limitations

- Heuristic warnings are not clinical approval.
- No learner response data were available, so guessing baselines are not psychometric validation.
- Runtime option order uses the existing stable shuffle in contract.mjs.
- Standard safety-net wording is excluded from recycled-option flags when it matches safety stems.
