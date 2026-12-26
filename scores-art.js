"use strict";

const SCORES_ART = (() => {
  const paths = {
    PASI: "M3 7l9-5 9 5-9 5zM3 12l9 5 9-5M3 17l9 5 9-5",
    EASI: "M12 2C10 6 5 10 5 14a7 7 0 0 0 14 0c0-4-5-8-7-12ZM8 14q0 3 3 4",
    BSA: "M7 13V5a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-13 4l-4-7q1-3 5 1Z",
    IHS4: "M10 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M22 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0M15 18a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
    SALT: "M2 12h7l1 6q2 5 4 0l1-6h7M12 16C11 7 14 4 19 2M3 16h3m12 0h3",
    FTU: "M3 4l2-2 14 10-7 7zM13 18l4 4 5-5-4-4M5 7l2-2M11 10l3 3",
    SCORTEN: "M2 12h5l3-9 4 18 3-9h5",
    TDS: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6M7 10h6m-3-3v6",
    UAS7: "M4 5h16v14H4zM8 3v4m8-4v4M4 10h16",
    MRSS: "M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM6 21v-2a6 6 0 0 1 12 0v2",
    MSWAT: "M4 19V5m0 14h16M8 15l3-4 3 2 4-6",
    NRS: "M4 12h16M7 9v6m5-8v10m5-6v6",
    theme: "M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z",
    reset: "M4 10a8 8 0 1 1 1 7M4 4v6h6",
    example: "M4 4h16v16H4zM8 8h8m-8 4h8m-8 4h4",
    info: "M12 8h.01M11 12h1v5h1M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z"
  };
  const colors = ["#b32841", "#357a79", "#9e5b27", "#565694"];

  function icon(k) {
    return '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="' + (paths[k] || paths.info) + '"/></svg>';
  }

  function diagram(kind) {
    const side = '<path fill="' + colors[1] + '" d="M41 46Q31 44 28 58L23 89 11 127Q6 141 13 143L19 130 34 95 43 70Z"/><path fill="' + colors[3] + '" d="M37 116Q30 137 40 172Q35 185 43 217L36 226Q35 232 52 229L54 174 59 131 60 115Z"/>';
    if (kind === "SALT") {
      return '<svg aria-hidden="true" viewBox="0 0 150 166" stroke="var(--card)" stroke-width="1.5"><path d="M67 12L75 3 83 12M14 70Q3 64 6 86T17 99M136 70Q147 64 144 86T133 99" fill="none" stroke="currentColor"/><path fill="' + colors[1] + '" d="M38 24Q-6 61 28 132L52 103Z"/><path fill="' + colors[2] + '" d="M112 24Q156 61 122 132L98 103Z"/><path fill="' + colors[3] + '" d="M28 132Q75 184 122 132L98 94H52Z"/><path fill="' + colors[0] + '" d="M38 24Q75-5 112 24L99 103Q75 91 51 103Z"/></svg>';
    }
    return '<svg aria-hidden="true" viewBox="0 0 120 234" stroke="var(--card)" stroke-width="1.5"><path fill="' + colors[0] + '" d="M54 33C39 18 47 2 60 2S81 18 66 33L68 42H52Z"/>' + side + '<g transform="translate(120) scale(-1 1)">' + side + '</g><path fill="' + colors[2] + '" d="M53 39L37 46 44 83 37 116 60 130 83 116 76 83 83 46 67 39Z"/></svg>';
  }

  return { icon, diagram, colors };
})();

if (typeof module !== "undefined") module.exports = SCORES_ART;
if (typeof window !== "undefined") window.SCORES_ART = SCORES_ART;
