/* Synthetic learner behaviour for the adapter tests. No real person, no production data. */
"use strict";
module.exports = [
  { name: "correct answer", pair: "ddx-030", mode: "A", answer: "right", confidence: "high" },
  { name: "wrong answer", pair: "ddx-030", mode: "A", answer: "wrong", confidence: "high" },
  { name: "holds back although a finding helps", pair: "ddx-030", mode: "A", answer: "U", confidence: "low" },
  { name: "holds back when the images do not decide", pair: "ddx-001", mode: "D", answer: "U", confidence: "medium" },
  { name: "picks a side when the images do not decide", pair: "ddx-001", mode: "D", answer: "right", confidence: "high" },
  { name: "names a finding", pair: "ddx-030", mode: "B", answer: "0", confidence: "medium" },
  { name: "guided comparison", pair: "ddx-030", mode: "C", answer: "right", confidence: "low" },
  { name: "pair without histopathology", pair: "ddx-017", mode: "E", answer: "right", confidence: "low" }
];
