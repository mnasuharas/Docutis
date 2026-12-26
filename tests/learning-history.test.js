const test = require("node:test");
const assert = require("node:assert/strict");
const create = require("../learning-history");
const continuity = require("../academy-continuity");
const store = (entries={}) => ({getItem:k=>entries[k]??null,setItem:(k,v)=>{entries[k]=v}});
const attempt={caseId:"case-a",source:"blick",token:"one",kind:"attempt",final:"incorrect"};

test("v1 progress survives migration without invented events or a second blind score",()=>{
  const old={"docutis-weak-spot-v1":'{"cases":{"case-a":{}}}',"docutis-blick-v1":'{"errors":["case-b"]}',
    "docutis-ac-atlas-revealed-v1":'["case-c"]'};
  const storage=store({...old}), api=create(storage);
  assert.deepEqual(api.read().events,[]);
  for (const id of ["case-a","case-b","case-c"]) assert.equal(api.status(id).blind,false);
  for (const [k,v] of Object.entries(old)) assert.equal(storage.getItem(k),v);
  assert.equal(create(storage).append(attempt).blind,false);
});
test("first impression and final exam choice share an ID without duplicating an attempt",()=>{
  const api=create(store());
  api.append({...attempt,kind:"impression",first:"insufficient",final:null});
  const entry={...attempt,first:"insufficient",exam:true,additional:true,dermoscopy:true,confidence:"2"};
  const event=api.append(entry);
  for(const k of Object.keys(entry)) assert.equal(event[k],entry[k]);
  assert.equal(event.blind,true);
  assert.equal(api.append(entry),null);
  assert.equal(api.status("case-a").exposed,false);
  assert.equal(api.append({...attempt,token:"two",source:"focus"}).repeat,true);
  api.expose("case-a","blick");
  assert.equal(api.status("case-a").exposed,true);
});
test("unavailable, corrupt or future storage cannot silently create blind scores",()=>{
  for(const raw of ["{","null",'{"version":3}', '{"version":2,"prior":[],"seen":[],"events":[null]}']){
    const storage=store({"docutis-learning-v2":raw}),api=create(storage);
    assert.equal(api.append(attempt).blind,false);
    assert.equal(storage.getItem(api.key),raw);
  }
  for(const storage of [null,{getItem:()=>null,setItem(){throw Error()}}]){
    const api=create(storage);
    assert.equal(api.append(attempt).blind,false);
    assert.equal(api.append(attempt),null);
  }
});
test("disease queue is a hint, never a bulk disclosure, and restores original position",()=>{
  const localStorage=store(),sessionStorage=store(),api=create(localStorage);
  global.window={localStorage,sessionStorage,location:{href:"https://example.org/"},dispatchEvent(){}};
  global.HashChangeEvent=global.CustomEvent=class {};
  try {
    continuity.updateSession({currentCaseId:"case-original",queue:["case-original"],mode:"saved"});
    continuity.openFocusDiseaseQueue("test",["case-a","case-b"],{fromAtlas:true});
    assert.deepEqual(continuity.getAtlasRevealed(),[]);
    assert.equal(api.append({...attempt,hint:true}).blind,false);
    assert.equal(api.status("case-a").exposed,false);
    assert.equal(api.status("case-b").blind,true);
    continuity.returnToOrigin();
    const session=continuity.readSession();
    assert.deepEqual(session.queue,["case-original"]);
    assert.equal(session.currentCaseId,"case-original");
    assert.equal(session.mode,"saved");
  } finally {delete global.window; delete global.HashChangeEvent; delete global.CustomEvent}
});
test("observing a pattern without revealing the answer does not mark a whole diagnosis",()=>{
  const api=create(store());
  api.append({kind:"reference",caseId:"case-a",source:"pattern"});
  assert.equal(api.status("case-a").exposed,false);
  api.expose("case-a","atlas");
  assert.equal(api.append(attempt).blind,false);
  assert.equal(api.status("case-b").blind,true);
});
test("a displayed diagnostic hint survives switching modules without counting as an answer",()=>{
  const storage=store();
  create(storage).append({kind:"hint",caseId:"case-a",source:"focus"});
  const api=create(storage);
  assert.equal(api.status("case-a").exposed,false);
  assert.equal(api.status("case-a").blind,false);
  assert.equal(api.status("case-b").blind,true);
  const result=api.append(attempt);
  assert.equal(result.hint,true);
  assert.equal(result.blind,false);
});
