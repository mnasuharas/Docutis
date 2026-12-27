"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const {execFileSync} = require("node:child_process");
const root = path.resolve(__dirname, "../visual-library");
const read = file => fs.readFileSync(path.join(root,file),"utf8");
const data = JSON.parse(read("manifest.json"));
const {items, comparisons} = data;

test("Offline catalogue and unique, reversible relationships", () => {
  assert.equal(vm.runInNewContext(read("visual-library.js")+"\nJSON.stringify(visualLibrary)"), JSON.stringify(data));
  assert.equal(items.filter(i => i.pilot).length,10);
  const ids = [...items,...comparisons].map(x => x.id);
  assert.equal(ids.length,new Set(ids).size);
  assert.equal(new Set(comparisons.flatMap(p=>[p.left,p.right])).size,items.length);
  for(const p of comparisons) {
    assert.equal(items.find(i=>i.id===p.left).related,p.right);
    assert.equal(items.find(i=>i.id===p.right).related,p.left);
  }
});

test("Exact pattern links, language coverage and educational boundaries", () => {
  const ctx = {window:{}};
  vm.runInNewContext(read("../pattern-data.js"),ctx);
  const patterns = ctx.window.DOCUTIS_PATTERNS;
  const mapped = {"atypical-network":"atypical-pigment-network",arborising:"arborizing-vessels",
    "maple-leaf":"maple-leaf-like-areas","parallel-ridge":"parallel-ridge-pattern","parallel-furrow":"parallel-furrow-pattern"};
  for(const item of items) {
    for(const lang of ["en","tr","de"]) assert.ok(item.name[lang].trim());
    assert.equal(item.canonicalPatternId,mapped[item.id] || null);
    if(item.canonicalPatternId) assert.ok(JSON.stringify(patterns).includes('"id":"'+item.canonicalPatternId+'"'));
    assert.equal(item.type,"schematic");
    assert.equal(item.realExample,null);
    assert.equal(item.clinicalReview,"pending");
    assert.equal(item.verified,null);
    assert.equal(item.privacy,"no patient material");
    assert.equal(item.licence,"MIT");
    assert.ok(item.creator && item.provenance && item.created && item.evidence && item.limitations);
    const [file,anchor] = item.notes.split("#");
    const notes = read(file);
    assert.ok(notes.includes('id="'+anchor+'"'));
    assert.ok(item.sources.length && item.sources.every(url=>url.startsWith("https://") && notes.includes(url)));
    for (const [key,dir] of [["thumbnail","thumbnails"],["detailed","detailed"]]) {
      assert.equal(item[key], 'schematics/'+dir+'/'+item.id+'.svg');
      assert.ok(read(item[key]).length < 110000);
    }
  }
});

test("Parse all SVGs, reject active content, clinical files and identifier signatures", () => {
  const files = fs.readdirSync(root,{recursive:true}).filter(f=>fs.statSync(path.join(root,f)).isFile());
  const svg = files.filter(f=>f.endsWith(".svg"));
  for (const f of files) {
    assert.match(f,/\.(js|css|html|svg|json)$/);
    assert.doesNotMatch(read(f),/patient[ _-]?(name|id)|\b(MRN|DOB)\b|case-\d+|data:image|\.(jpe?g|webp|png)\b/i);
  }
  execFileSync("python3",["-c",`
import sys, xml.etree.ElementTree as ET, os
for file in sys.argv[1:]:
    assert os.path.getsize(file) < 600000
    root=ET.parse(file).getroot()
    assert root.tag=='{http://www.w3.org/2000/svg}svg'
    ids=set()
    for node in root.iter():
        assert node.tag.split('}')[-1] in 'svg g path rect ellipse defs radialGradient stop text clipPath'.split()
        if 'id' in node.attrib:
            assert node.get('id') not in ids
            ids.add(node.get('id'))
        for key,val in node.items():
            assert not key.lower().split('}')[-1].startswith('on')
            assert 'href' not in key.lower() and 'javascript:' not in val.lower()
            assert 'url(' not in val or val.startswith('url(#')
`,...svg],{cwd:root});
  for(const f of ["preview.html","visual-library.js","preview.js","preview.css","previews/contact.svg","previews/mobile.svg"]) assert.ok(files.includes(f));
});
