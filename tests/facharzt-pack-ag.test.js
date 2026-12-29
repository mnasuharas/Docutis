import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { sources, items } from '../fach/pack-ag.mjs';
import { refs, questions, cases } from '../fach/data.mjs';
import { topics } from '../fach/curriculum.mjs';
import { prepare } from '../fach/engine.mjs';
import { contentGaps } from '../scripts/facharzt-content-gaps.mjs';

const VALID_SKILLS = new Set([
  'clinical', 'morph', 'derm', 'dd', 'path', 'dx', 'histo', 'class',
  'stage', 'tx', 'contra', 'monitor', 'follow', 'comp', 'red', 'counsel'
]);

const EXPECTED_ACTIVE_ALLOCATION = {
  ad: { tx: 2, monitor: 2, counsel: 2, path: 2, clinical: 2, dd: 2 },
  acne: { monitor: 2, counsel: 2, path: 2, morph: 2, class: 2 },
  hs: { monitor: 2, comp: 2, counsel: 2, dx: 2 },
  pso: { tx: 2, monitor: 2, comp: 2, counsel: 2, dd: 2 },
  bp: { clinical: 2, morph: 2, histo: 2 },
  pv: { morph: 2, path: 2, dd: 2, class: 2 },
  lp: { dd: 1, morph: 1 },
  dh: { dd: 1, dx: 1 }
};

const EXPECTED_NEW_TOPICS = [
  'af', 'ich', 'eb', 'mmp', 'nlp', 'spong',
  'hand', 'bk', 'patch', 'vit', 'ros', 'mls'
];

const TOPIC_IDS = new Set(topics.map((t) => t.id));
const OWN_IDS = new Set(items.map((it) => it.id));
const BASE_WITHOUT_OWN = questions.filter((q) => !OWN_IDS.has(q.id));
const FLAGSHIP = new Set(cases.map((c) => c[0].topic));

function norm(str) {
  return String(str).toLowerCase().replace(/[^a-z0-9äöüßçğıİöşü]+/gi, ' ').trim();
}

function tokenSet(str) {
  return new Set(norm(str).split(/\s+/).filter((w) => w.length >= 4));
}

function jaccard(a, b) {
  const inter = [...a].filter((x) => b.has(x)).length;
  const union = new Set([...a, ...b]).size;
  return union ? inter / union : 0;
}

test('pack-ag module is static, import-free, and exports sources and 82 items', () => {
  const raw = fs.readFileSync(new URL('../fach/pack-ag.mjs', import.meta.url), 'utf8');
  assert.equal(/^\s*import\s+/m.test(raw), false, 'pack-ag.mjs must not contain import statements');
  assert.equal(typeof sources, 'object');
  assert.ok(Array.isArray(items));
  assert.equal(items.length, 82);
});

test('pack-ag matches exact topic and skill allocation (58 active + 24 new-topic items)', () => {
  const counts = new Map();
  for (const it of items) {
    assert.ok(TOPIC_IDS.has(it.topic), `Unknown topic: ${it.topic}`);
    assert.ok(VALID_SKILLS.has(it.skill), `Unknown skill: ${it.skill}`);
    const key = `${it.topic}:${it.skill}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  }

  let activeTotal = 0;
  for (const [topic, skills] of Object.entries(EXPECTED_ACTIVE_ALLOCATION)) {
    for (const [skill, expected] of Object.entries(skills)) {
      const actual = counts.get(`${topic}:${skill}`) || 0;
      assert.equal(actual, expected, `Expected ${expected} items for ${topic}:${skill}, got ${actual}`);
      activeTotal += actual;
    }
  }
  assert.equal(activeTotal, 58);

  let newTopicTotal = 0;
  for (const topic of EXPECTED_NEW_TOPICS) {
    const topicItems = items.filter((it) => it.topic === topic);
    assert.equal(topicItems.length, 2, `Expected exactly 2 items for previously empty topic ${topic}`);
    const skills = new Set(topicItems.map((it) => it.skill));
    assert.equal(skills.size, 1, `Expected both items for ${topic} in the SAME single skill, got ${[...skills].join(', ')}`);
    newTopicTotal += topicItems.length;
  }
  assert.equal(newTopicTotal, 24);
  assert.equal(activeTotal + newTopicTotal, 82);
});

test('pack-ag IDs are unique, follow schema, and do not collide with baseline IDs', () => {
  const seen = new Set();
  const baseIds = new Set(BASE_WITHOUT_OWN.map((q) => q.id));

  for (const it of items) {
    assert.match(it.id, new RegExp(`^${it.topic}-check-ag-[a-z0-9]+(?:-[a-z0-9]+)*$`), `Invalid ID format: ${it.id}`);
    assert.equal(seen.has(it.id), false, `Duplicate ID in pack-ag: ${it.id}`);
    assert.equal(baseIds.has(it.id), false, `Baseline ID collision: ${it.id}`);
    assert.equal('lesion' in it, false, `Unexpected fake lesion identifier in ${it.id}`);
    seen.add(it.id);
  }
});

test('pack-ag items have complete DE/TR/EN text, 3 distinct options, and aligned answers', () => {
  const seenStems = [new Set(), new Set(), new Set()];
  const baseStems = [new Set(), new Set(), new Set()];
  for (const q of BASE_WITHOUT_OWN) {
    for (let lang = 0; lang < 3; lang++) {
      if (q.q?.[lang]) baseStems[lang].add(norm(q.q[lang]));
    }
  }

  for (const it of items) {
    assert.ok([1, 2, 3].includes(it.level), `Invalid level in ${it.id}`);
    assert.equal(it.version, 1, `Expected version 1 in ${it.id}`);
    assert.equal(it.reviewStatus, 'clinician review required', `Expected draft reviewStatus in ${it.id}`);

    for (const field of ['q', 'a', 'why']) {
      assert.ok(Array.isArray(it[field]) && it[field].length === 3, `${it.id}.${field} must have 3 language strings`);
      for (let lang = 0; lang < 3; lang++) {
        assert.equal(typeof it[field][lang], 'string');
        assert.ok(it[field][lang].trim().length >= 8, `${it.id}.${field}[${lang}] is too short`);
      }
    }

    assert.ok(Array.isArray(it.options) && it.options.length === 3, `${it.id} must have exactly 3 options`);
    for (let lang = 0; lang < 3; lang++) {
      assert.equal(it.options[0][lang], it.a[lang], `${it.id}: options[0][${lang}] must equal a[${lang}]`);
      const optSet = new Set(it.options.map((opt) => norm(opt[lang])));
      assert.equal(optSet.size, 3, `${it.id}: options must be 3 distinct strings in lang ${lang}`);

      const stemKey = norm(it.q[lang]);
      assert.equal(seenStems[lang].has(stemKey), false, `Duplicate stem in pack-ag (${it.id}, lang ${lang})`);
      assert.equal(baseStems[lang].has(stemKey), false, `Stem duplicates baseline (${it.id}, lang ${lang})`);
      seenStems[lang].add(stemKey);

      assert.equal(/\b(Option [A-C]|Antwort [A-C]|[A-C]\s+şıkkı)\b/i.test(it.why[lang]), false, `${it.id}: why must not reference option letters`);
    }
  }
});

test('pack-ag pairs within the same topic and skill test distinct clinical points', () => {
  const bySlot = new Map();
  for (const it of items) {
    const key = `${it.topic}:${it.skill}`;
    if (!bySlot.has(key)) bySlot.set(key, []);
    bySlot.get(key).push(it);
  }
  for (const [slot, list] of bySlot.entries()) {
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const simQ = jaccard(tokenSet(list[i].q[2]), tokenSet(list[j].q[2]));
        const simA = jaccard(tokenSet(list[i].a[2]), tokenSet(list[j].a[2]));
        assert.ok(simQ < 0.55 && simA < 0.65, `Potentially duplicated learning point in ${slot}: ${list[i].id} vs ${list[j].id} (simQ=${simQ.toFixed(2)}, simA=${simA.toFixed(2)})`);
      }
    }
  }
});

test('pack-ag sources follow ag352 naming, do not redeclare baseline refs, and resolve all citations', async () => {
  const others = await Promise.all(['bank','extra','oral','pack-cc','pack-duet','pack-gpt'].map(n => import('../fach/' + n + '.mjs')))
  const existingKeys = new Set(others.flatMap(m => Object.keys(m.sources)));
  for (const [key, entry] of Object.entries(sources)) {
    assert.ok(key.startsWith('ag352'), `New source key must start with ag352: ${key}`);
    assert.equal(existingKeys.has(key), false, `Do not redeclare existing source key: ${key}`);
    assert.equal(typeof entry.title, 'string');
    assert.ok(entry.title.trim().length > 5);
    assert.match(entry.url, /^https:\/\//);
    assert.match(entry.date, /^\d{4}-\d{2}-\d{2}$/);
  }

  const combinedRefs = { ...refs, ...sources };
  for (const it of items) {
    assert.ok(combinedRefs[it.source], `Unresolved primary source ${it.source} in ${it.id}`);
    if (it.references) {
      assert.ok(Array.isArray(it.references) && it.references.length >= 1);
      assert.ok(it.references.includes(it.source), `${it.id}: references must include primary source ${it.source}`);
      for (const r of it.references) {
        assert.ok(combinedRefs[r], `Unresolved reference ${r} in ${it.id}`);
      }
    }
  }
});

test('prepare() preserves draft status and isolated integration achieves exact content-gap targets', () => {
  const preparedPack = items.map((it) => prepare({ ...it }));
  for (const q of preparedPack) {
    assert.equal(q.reviewStatus, 'clinician review required');
    assert.equal(q.version, 1);
    assert.ok(Array.isArray(q.options) && q.options.length === 3);
  }

  const combined = [...BASE_WITHOUT_OWN, ...preparedPack];
  const gaps = contentGaps(topics, combined, FLAGSHIP);

  // Every assigned (topic, skill) in pack-ag must now have sufficient objective evidence
  const assignedSlots = new Set(items.map((it) => `${it.topic}:${it.skill}`));
  for (const slot of assignedSlots) {
    const [topicId, skillId] = slot.split(':');
    const row = gaps.rows.find((r) => r.id === topicId);
    assert.ok(row, `Missing topic row for ${topicId}`);
    const skillRow = row.skills.find((s) => s.skill === skillId);
    assert.ok(skillRow, `Missing skill row for ${slot}`);
    assert.ok(skillRow.objectiveIdentities >= 2, `${slot} should have >=2 objective identities, got ${skillRow.objectiveIdentities}`);
    assert.equal(skillRow.secureAttainable, true, `${slot} should be secureAttainable`);
  }

  // Surviving future multi-pack integration: check exact isolated baseline figures when baseline is 286
  if (BASE_WITHOUT_OWN.length === 286) {
    const objectiveCount = combined.filter((q) => Array.isArray(q.options) && q.options.length > 0).length;
    assert.equal(combined.length, 368);
    assert.equal(objectiveCount, 255);
    assert.equal(gaps.totals.trainable, 68);
    assert.equal(gaps.totals.competencies, 190);
    assert.equal(gaps.totals.competenciesAttainable, 120);
    assert.equal(gaps.totals.competencyMinimum + gaps.totals.pendingMinimum, 239);
  } else {
    // Future multi-pack bank: verify AG pack adds +82 objective questions cleanly
    assert.equal(combined.length, BASE_WITHOUT_OWN.length + 82);
  }
});

test('docs/facharzt-engine/review-ag.md documents every pack-ag question ID', () => {
  const reviewDoc = fs.readFileSync(new URL('../docs/facharzt-engine/review-ag.md', import.meta.url), 'utf8');
  for (const it of items) {
    assert.ok(reviewDoc.includes(it.id), `review-ag.md is missing question ID: ${it.id}`);
  }
  assert.equal(/physician approved|clinician approved/i.test(reviewDoc), false, 'review-ag.md must not claim physician approval');
});
