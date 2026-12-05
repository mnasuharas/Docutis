const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

function getImageSize(file) {
  const buf = fs.readFileSync(file);
  if (buf.slice(0, 8).toString("hex") === "89504e470d0a1a0a") {
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  }
  if (buf.slice(0, 4).toString("ascii") === "RIFF" && buf.slice(8, 12).toString("ascii") === "WEBP") {
    const chunk = buf.slice(12, 16).toString("ascii");
    if (chunk === "VP8 ") return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const b = buf.readUInt32LE(21);
      return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 };
    }
    if (chunk === "VP8X") {
      return { w: 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16)), h: 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16)) };
    }
  }
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) { i++; continue; }
      const m = buf[i + 1];
      if (m >= 0xc0 && m <= 0xc3) return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }
  return { w: 0, h: 0 };
}

test("Batch 3 low-res image inventory is complete, <= 250 KB, upgraded or marked no higher-res source, and keeps licence metadata", () => {
  const invPath = path.join(root, "docs/image-resolution-inventory.md");
  assert.ok(fs.existsSync(invPath), "docs/image-resolution-inventory.md exists");
  const lines = fs.readFileSync(invPath, "utf8").split("\n").filter(l => /^\|\s*\d+\s*\|\s*3\s*\|/.test(l));
  assert.equal(lines.length, 113, "Batch 3 has 113 images");

  let upgraded = 0;
  let noHigher = 0;
  for (const line of lines) {
    const cols = line.split("|").map(s => s.trim()).slice(1, -1);
    const [, , rawPath, , , sourceLic, status] = cols;
    const relPath = rawPath.replace(/^`|`$/g, "");
    const absPath = path.join(root, relPath);
    assert.ok(fs.existsSync(absPath), `${relPath} exists`);
    const bytes = fs.statSync(absPath).size;
    assert.ok(bytes <= 250 * 1024, `${relPath} is <= 250 KB (${(bytes / 1024).toFixed(1)} KB)`);
    assert.ok(sourceLic && !sourceLic.startsWith("—"), `${relPath} has licence + source metadata`);

    if (status === "no higher-res source") {
      noHigher++;
    } else {
      assert.match(status, /^upgraded /, `${relPath} status valid: ${status}`);
      const { w, h } = getImageSize(absPath);
      const longEdge = Math.max(w, h);
      assert.ok(longEdge >= 768 && longEdge <= 1600, `${relPath} upgraded long edge in 768..1600 px (${w}x${h})`);
      upgraded++;
    }
  }
  assert.equal(upgraded, 96, "96 Batch 3 images upgraded");
  assert.equal(noHigher, 17, "17 Batch 3 images have no higher-res source");
});
