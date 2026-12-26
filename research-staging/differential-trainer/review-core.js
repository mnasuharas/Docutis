/* Logic of the local review dashboard: content versions, decisions and their validity. No DOM and no storage here.
   Follows the production policy (clinician-review-policy.js): canonical JSON, SHA-256, append-only history, one human clinician. */
(function (root) {
  "use strict";
  const FORMAT = "docutis-ddx-review", VERSION = 1, LANGS = ["en", "de", "tr"];
  const VERDICTS = ["approved", "changes_requested", "rejected", "later"];
  const ATTESTATION = "docutis-human-clinical-review-v1";
  const canonical = value => Array.isArray(value) ? `[${value.map(canonical).join(",")}]` : value && typeof value === "object"
    ? `{${Object.keys(value).filter(key => value[key] !== undefined).sort().map(key => `${JSON.stringify(key)}:${canonical(value[key])}`).join(",")}}` : JSON.stringify(value);

  /* SHA-256 in plain JavaScript, because crypto.subtle is missing on file:// in some browsers. */
  const primes = n => { const out = []; for (let x = 2; out.length < n; x += 1) if (out.every(p => x % p)) out.push(x); return out; };
  const frac = x => Math.floor((x - Math.floor(x)) * 4294967296) | 0;
  const K = primes(64).map(p => frac(Math.cbrt(p))), H0 = primes(8).map(p => frac(Math.sqrt(p)));
  function sha256(text) {
    const data = new TextEncoder().encode(text), size = ((data.length + 8 >> 6) + 1) * 64, bytes = new Uint8Array(size), view = new DataView(bytes.buffer), h = H0.slice(), w = new Int32Array(64);
    bytes.set(data); bytes[data.length] = 128;
    view.setUint32(size - 8, Math.floor(data.length / 536870912)); view.setUint32(size - 4, data.length << 3 >>> 0);
    const r = (x, n) => x >>> n | x << 32 - n;
    for (let at = 0; at < size; at += 64) {
      for (let i = 0; i < 64; i += 1) w[i] = i < 16 ? view.getInt32(at + i * 4) : (r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ w[i - 2] >>> 10) + w[i - 7] + (r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ w[i - 15] >>> 3) + w[i - 16] | 0;
      let [a, b, c, d, e, f, g, z] = h;
      for (let i = 0; i < 64; i += 1) {
        const t1 = z + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + (e & f ^ ~e & g) + K[i] + w[i] | 0, t2 = (r(a, 2) ^ r(a, 13) ^ r(a, 22)) + (a & b ^ a & c ^ b & c) | 0;
        z = g; g = f; f = e; e = d + t1 | 0; d = c; c = b; b = a; a = t1 + t2 | 0;
      }
      [a, b, c, d, e, f, g, z].forEach((x, i) => { h[i] = h[i] + x | 0; });
    }
    return h.map(x => (x >>> 0).toString(16).padStart(8, "0")).join("");
  }
  const fingerprint = value => `sha256-v1:${sha256(canonical(value))}`;

  /* What a decision is bound to. "content" = pair settings, English text, both cases with the hash of the image files, and references.
     Translations have their own version, so correcting a Turkish sentence does not void the medical approval. */
  function versions(pair, data) {
    const strip = ({ reviewStatus, clinicalReview, ...rest }) => rest, copy = lang => ({ pair: data.i18n[lang].pairs[pair.id], dx: [pair.target, pair.other].map(id => data.i18n[lang].dx[id]), sites: [pair.target, pair.other].map(id => data.i18n[lang].sites[id]), group: data.i18n[lang].groups[pair.group] });
    const out = { en: fingerprint(copy("en")), de: fingerprint(copy("de")), tr: fingerprint(copy("tr")) };
    out.content = fingerprint({ pair: strip(pair), text: out.en, cases: [pair.target, pair.other].map(id => data.cases[id]), refs: pair.refs.map(id => [id, data.refs[id], data.evidence[id]]) });
    return out;
  }
  const scopes = ["content", "de", "tr"];
  const text = (value, max) => (typeof value === "string" ? value.slice(0, max) : "");
  function clean(raw, pairIds) {
    if (!raw || typeof raw !== "object" || !pairIds.has(raw.pairId) || !scopes.includes(raw.scope) || !VERDICTS.includes(raw.verdict)) return null;
    if (!/^sha256-v1:[0-9a-f]{64}$/.test(raw.version) || typeof raw.at !== "string" || Number.isNaN(Date.parse(raw.at)) || !/^[\w-]{1,60}$/.test(raw.id)) return null;
    const row = { id: raw.id, pairId: raw.pairId, scope: raw.scope, verdict: raw.verdict, version: raw.version, at: raw.at, reviewer: text(raw.reviewer, 120).trim(), note: text(raw.note, 4000), flags: Array.isArray(raw.flags) ? raw.flags.filter(x => typeof x === "string" && x.startsWith(`${raw.pairId}.`)).slice(0, 60) : [], attestation: raw.attestation === ATTESTATION ? ATTESTATION : null };
    if (raw.imported === true) row.imported = true;
    if (row.verdict !== "later" && !row.reviewer) return null;
    if (row.verdict === "approved" && (!row.attestation || row.flags.length)) return null;
    return row;
  }
  /* history is append-only. The latest decision counts, and only while the content is unchanged. */
  function status(history, pairId, scope, version) {
    const rows = history.filter(row => row.pairId === pairId && row.scope === scope), last = rows[rows.length - 1];
    if (!last) return { state: "open", last: null };
    return { state: last.version === version ? last.verdict : "outdated", last };
  }
  function create(input, humanAction) {
    if (input.verdict === "approved" && humanAction !== true) throw new Error("approval needs a direct action by the clinician");
    const row = clean(input, new Set([input.pairId]));
    if (!row) throw new Error("incomplete decision");
    return Object.freeze(row);
  }
  const exportFile = (history, at) => ({ format: FORMAT, version: VERSION, exportedAt: at, notice: "Private review file. Do not publish or commit.", history });
  function merge(history, file, pairIds) {
    if (!file || file.format !== FORMAT || file.version !== VERSION || !Array.isArray(file.history)) throw new Error("not a review file");
    const known = new Set(history.map(row => row.id)); let dropped = 0; const added = [];
    for (const raw of file.history) { const row = clean(raw, pairIds); if (!row) { dropped += 1; continue; } if (!known.has(row.id)) { known.add(row.id); added.push(Object.freeze({ ...row, imported: true })); } }
    return { history: [...history, ...added].sort((a, b) => Date.parse(a.at) - Date.parse(b.at)), added: added.length, dropped };
  }
  root.DDX_REVIEW = { FORMAT, VERSION, LANGS, VERDICTS, ATTESTATION, scopes, canonical, sha256, fingerprint, versions, clean, status, create, exportFile, merge };
}(typeof window === "undefined" ? globalThis : window));
