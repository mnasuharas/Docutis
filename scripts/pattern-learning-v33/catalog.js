"use strict";
const fs = require("node:fs");
const vm = require("node:vm");
const data = require("../case").loadCaseData();
const w = { DOCUTIS_CASES: data };
for (const file of ["image-quarantine","source-study-data","guided-data","subtle-clue-data","early-clue-data","contrast-lab-media","contrast-lab-data","pink-media","pink-case-data","pattern-context-data","insitu-images","insitu-clue-media","hairnail-case-data"]) {
  vm.runInNewContext(fs.readFileSync(file+".js","utf8"), {window:w, URL}, {filename:file});
}
module.exports = w;
