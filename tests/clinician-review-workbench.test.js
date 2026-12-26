"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const policy = require("../clinician-review-policy");
const pilot = require("../reasoning-pilot-data");
const {loadCaseData, caseFingerprint} = require("../scripts/case");
const gov = require("../scripts/review-governance");
const {validateCandidate} = require("../scripts/validate-local-review");
const {cases} = loadCaseData();
const status = require("../review-status.json");
const assets = new Map(status.assets.filter(a => a.assetType === "case").map(a => [a.id,a]));
const c = cases.find(record => pilot.getByCaseId(record.id));
const asset = assets.get(c.id);
const reasoning = pilot.getByCaseId(c.id);
const root = path.resolve(__dirname,"..");

async function images(record) {
  return Object.fromEntries(await Promise.all(record.images.map(async im => [
    im.id, "sha256:"+await policy.digest(fs.readFileSync(path.join(root,im.src)))
  ])));
}

test("all case versions match the governance fingerprint and the published status", async () => {
  assert.equal(policy.attestationText,gov.attestationText);
  assert.equal(policy.attestationVersion,status.attestationVersion);
  assert.equal(cases.length,assets.size);
  for (const record of cases) {
    const binding = await policy.bind(record, assets.get(record.id), pilot.getByCaseId(record.id), [], await images(record));
    assert.equal(binding.fingerprint,caseFingerprint(record));
    assert.equal(binding.fingerprint,assets.get(record.id).currentFingerprint);
  }
});

test("missing hash, scope, image binding and unexpected content changes fail closed",async () => {
  const bytes = await images(c);
  for (const patch of [{currentFingerprint:null},{sections:["images"]},{evidenceSources:[]},{schemaVersion:0}]) {
    await assert.rejects(policy.bind(c,{...asset,...patch},reasoning,[],bytes),/unverified/);
  }
  await assert.rejects(policy.bind(c,asset,reasoning,[],{}),/unverified/);
  await assert.rejects(policy.bind(c,asset,reasoning,[{}],bytes),/badAnnotations/);
  await assert.rejects(policy.bind({...c,title:""},asset,reasoning,[],bytes),/unverified/);
});

test("draft, photo and pilot revisions affect the local scope independently of public case status",async () => {
  const bytes = await images(c);
  const original = await policy.bind(c,asset,reasoning,[],bytes);
  const translated = await policy.bind(c,asset,{...reasoning,contentVersion:reasoning.contentVersion+1},[],bytes);
  assert.deepEqual(original.extra,["pilot"]);
  assert.notEqual(original.bundle,translated.bundle);
  assert.equal(original.fingerprint,translated.fingerprint);
  assert.equal(policy.differences(original.snapshot,translated.snapshot)[0].path,"pilot.contentVersion");
  const changed = {...bytes,[c.images[0].id]:"sha256:"+await policy.digest(new Uint8Array())};
  assert.notEqual(original.bundle,(await policy.bind(c,asset,reasoning,[],changed)).bundle);
  assert.throws(()=>policy.candidate({...original,caseId:c.id},translated),/invalidated/);
  assert.throws(()=>policy.candidate({...original,caseId:c.id,verdict:"draft"},original),/identity/);
});

test("local archive is isolated from the real public validator and legacy values are untouched", () => {
  const fakeStorage = {length:1,key:()=>policy.legacy,getItem:()=>"{\"legacy\":true}"};
  assert.deepEqual(policy.history(fakeStorage),[]);
  assert.throws(()=>policy.history({...fakeStorage,key:()=>policy.prefix+"broken"}),/storage/);
  assert.throws(()=>validateCandidate({schemaVersion:2,localOnly:true,history:[]}),/private history/);
  const published = require("../review-data.js");
  assert.equal(gov.buildPublicStatus(published).decisions.length,published.decisions.length);
  assert.throws(()=>validateCandidate({...published,decisions:[published.decisions[0]],reviewers:[published.reviewers[0]]}),/current case|private history/);
  const policyCode = fs.readFileSync(path.join(root,"clinician-review-policy.js"),"utf8");
  assert.doesNotMatch(policyCode,/removeItem|storage\.clear/);
  assert.equal((policyCode.match(/storage\.setItem/g)||[]).length,1);
});

test("local labels are complete in English, Turkish and German", () => {
  const context = {window:{DOCUTIS_REVIEW_POLICY:policy}};
  require("node:vm").runInNewContext(fs.readFileSync(path.join(root,"clinician-review-words.js"),"utf8"),context);
  const words = context.window.DOCUTIS_REVIEW_WORDS;
  for (const key of [...Object.keys(words),...policy.verdicts,...asset.sections]) {
    assert.equal(words[key]?.length,3,key);
    assert.ok(words[key].every(t => t.trim()),key);
  }
});
