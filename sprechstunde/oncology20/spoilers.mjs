// Words that would give a visit away before the discussion. Same use as `spoilers` in sprechstunde/simulations/checks.mjs.
export const spoilers = {
  'sim-851': /melanom|maligna|in.situ|krebsvorstufe/i,
  'sim-852': /melanom|amelanot/i,
  'sim-853': /melanom|desmoplast/i,
  'sim-854': /melanom|nodul[aä]r/i,
  'sim-855': /melanom|lentigin/i,
  'sim-856': /rezidivn|recurrent n|pseudomelanom|n[uü]ks nev|melanom/i,
  'sim-857': /spitz|\breed\b|spindel|spindle|melanom/i,
  'sim-858': /basalzell|basal cell|bazal hücre|\bBCC\b|morphe|morfe|sklerodermi|infiltrati/i,
  'sim-859': /basalzell|basal cell|bazal hücre|\bBCC\b|bazaliom|basaliom/i,
  'sim-860': /bowen|plattenepithel|squamous|skuamöz/i,
  'sim-861': /kerat[oa]akanth|keratoacanth|keratoakant|plattenepithel|squamous|skuamöz/i,
  'sim-862': /cheilitis|keilit|plattenepithel|squamous|skuamöz|karzinom|carcinoma|karsinom/i,
  'sim-863': /karzinom|carcinoma|karsinom|verruk|verruc|warze|\bwart|siğil/i,
  'sim-864': /seborr|seboreik|melanom|alterswarz|yaşlılık siğil/i,
  'sim-865': /fibroxanth|fibroksant|sarkom|sarcoma/i,
  'sim-866': /protuberans|sarkom|sarcoma/i,
  'sim-867': /metast/i,
  'sim-868': /melanom|dysplast|displast/i,
  'sim-869': /talgdrüsenkarz|sebaceous carc|sebase karsinom|muir|lynch/i,
  'sim-870': /basalzell|basal cell|bazal hücre|\bbcc\b/i
}
