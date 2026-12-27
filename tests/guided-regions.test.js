"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
require("../image-viewer.js");
const {toPoint, references} = require("../guided-regions.js");

test("Guided practice maps taps to original pixels after pan/zoom and ignores letterboxing", () => {
  const size = {width: 1000, height: 500};
  const rect = {left: -28, top: 68, width: 800, height: 400};
  assert.deepEqual(toPoint(rect, size, 172, 268), [250, 250]);
  assert.equal(toPoint(rect, size, 173, 64), null);
  assert.equal(toPoint(rect, size, 790, 68), null);
  assert.equal(toPoint({...rect, width: 0}, size, 172, 268), null);
});

test("Guided references accept only reviewed, file-specific, dimension-matched known structures", () => {
  // Geometry is synthetic and exists only in this isolated test.
  const src = "test-fixture", id = "fixture";
  const dimensions = {width: 500, height: 500};
  const fingerprint = "sha256:" + "a".repeat(64);
  const point = {type: "point", imageId:id, x:50, y:50, coordinateSpace:"natural-pixels",
    source:src, sourceFingerprint:fingerprint, imageDimensions:dimensions, version:1,
    reviewerId:"fixture", reviewerRole:"fixture", reviewedAt:"2026-01-01", reviewId:"fixture",
    reviewStatus:"clinician reviewed", decision:"approved", patternId:"feature"};
  const image = {src, id, dimensions, type:"dermoscopy", annotations:[point]};
  const matches = (im, hash = fingerprint) => references(im, hash, ["feature"]);
  assert.deepEqual(matches(image), [point]);
  assert.deepEqual(matches({...image,type:"clinical"}), []);
  assert.deepEqual(matches(image, "sha256:"+"b".repeat(64)), []);
  for (const changes of [{reviewStatus:"draft"}, {decision:undefined}, {imageId:"other"},
    {source:"other"}, {patternId:"unknown"}, {x:2000}, {imageDimensions:{width:90,height:90}},
    {sourceFingerprint:undefined}, {reviewerRole:""}, {reviewId:""}]) {
    assert.deepEqual(matches({...image, annotations:[{...point,...changes}]}), []);
  }
});
