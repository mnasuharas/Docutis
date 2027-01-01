// Words that would give a visit away before the discussion. Same use as `spoilers` in sprechstunde/simulations/checks.mjs.
// For authors and tests only. Never import this into the learner page.
export const spoilers = {
  'sim-701': /mycosis|mikozis|fungoid|lymphom|lenfom|\bCTCL\b/i,
  'sim-702': /pyoderm|piyoderm|gangr|nekrotis|nekrotiz|necroti|fasz?iit|fas[cs]iit|pathergi|paterji|pathergy/i,
  'sim-703': /dermatomyos|dermatomiyoz|myosit|miyozit|gottron|heliotrop/i,
  'sim-704': /vas[ck]ulit|vaskülit|urti[ck]ar|ürtiker/i,
  'sim-705': /pemphig|pemfig/i,
  'sim-706': /granulom/i,
  'sim-707': /areata|alope[cszk]/i,
  'sim-708': /versicolor|versikolor|malassez|vitiligo/i,
  'sim-709': /vitiligo/i,
  'sim-710': /nodosum|nodozum|löfgren|sar[ck]oid|sarkoidoz/i,
  'sim-711': /phyto|fito(?:foto|derm)|phototox|fototoks|furo[ck]umarin|wiesengr/i,
  'sim-712': /erysipel|erizipel|[cz]ellulit|selülit|selulit|nekrotis|nekrotiz|necroti|fas[cz]iit/i,
  'sim-713': /vas[ck]ulit|vaskülit/i,
  'sim-714': /pemphig|pemfig/i,
  'sim-715': /my[ck]oba[ck]t|mikobakt|haemophil|nodosum|nodozum|tuber[ck]ul/i,
  'sim-716': /syphil|sifil|\blues\b|treponem/i,
  'sim-717': /pseudomon|psödomon/i,
  'sim-718': /melanom\b|melanoma|krebs|kanser|cancer|bösartig|malign/i,
  'sim-781': /mycobact|mykobakt|mikobakt|marinum/i,
  'sim-782': /centrifug|santrif|zentrifug|\bEAC\b/i,
  'sim-783': /vexas|UBA1/i
}
