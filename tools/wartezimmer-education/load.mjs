// Loads registered V2 consultations through the production catalogue.
// Does not hardcode the current case count. Future visits appear automatically.
import { full, pack } from '../../sprechstunde/pilot/catalogue.mjs'
import { languages } from '../../sprechstunde/shared/contract.mjs'
import { beforeDiscussion, paths, spoilers as baseSpoilers } from '../../sprechstunde/simulations/checks.mjs'
import { spoilers as spoilA } from '../../sprechstunde/upgrade-a/spoilers.mjs'
import { spoilers as spoilB } from '../../sprechstunde/upgrade-b/spoilers.mjs'
import { spoilers as spoilC } from '../../sprechstunde/upgrade-c/spoilers.mjs'
import { spoilers as spoilI } from '../../sprechstunde/infections24/spoilers.mjs'
import { spoilers as spoilO } from '../../sprechstunde/oncology20/spoilers.mjs'
import { spoilers as spoilS } from '../../sprechstunde/systemic20/spoilers.mjs'
import { spoilers as spoilR } from '../../sprechstunde/rare/spoilers.mjs'

export const OWNED = Object.freeze([
  ...Array.from({ length: 10 }, (_, i) => 'sim-' + (835 + i)),
  ...Array.from({ length: 24 }, (_, i) => 'sim-' + (891 + i))
])

const commonLeaks = [
  /atopi|neurodermi/i, /seborr|sebore/i, /perioral|periorifiz/i, /hidraden|inversa/i, /candid|kandida|intertrigo/i,
  /impetigo|borkenflechte/i, /folliculit|follikulit|folikülit/i, /zoster|gürtelrose|\bzona\b/i, /herpe|whitlow|dolama/i,
  /verruc|wart\b|siğil|warze/i, /mollusc|mollusk|dellwarze/i, /aktini|actinic/i, /basalzell|basal cell|bazal hücre/i,
  /squamous|plattenepithel|skuamöz/i, /kontakt(ekzem|dermatit)|contact dermatitis/i, /dyshidro|dishidro|pompholyx/i,
  /nummul|nummül|discoid eczema/i, /venous insuff|venöse insuff|venöz yet/i, /stasis|stauungs|staz/i,
  /lichen plan|liken plan/i, /rosea|rozea/i, /androgen|alopec|alopesi|alopez/i, /fixes arznei|fixed drug|fiks ilaç/i, /keratos|keratoz/i
]
const primaryLeaks = [
  /hämangiom|haemangioma|hemanjiyom|malforma/i, /rosaz|rosace|rozase|keratit|uveit|üveit/i,
  /lipom|sarcom|sarkom|hämatom|hematom|haematom/i, /cholesta|kolestaz|skabies|scabies|uyuz/i,
  /xanthelas|ksantelaz|milien|milium|milia|syringom|siringom/i, /nävus|nevüs|naevus|granulation|granülasyon/i,
  /candida|kandida|psoria|dermatit/i, /prurigo|lichen|liken|folliculitis|folikülit|follikulitis/i
]

export function spoilerMap() {
  const map = { ...baseSpoilers, ...spoilA, ...spoilB, ...spoilC, ...spoilI, ...spoilO, ...spoilS, ...spoilR }
  for (let i = 0; i < 24; i++) map['sim-' + (721 + i)] = commonLeaks[i]
  for (let i = 0; i < 8; i++) map['sim-' + (821 + i)] = primaryLeaks[i]
  return map
}

export function loadRegistered() {
  const visits = full.filter(d => d.version === 2)
  return {
    visits,
    packSize: pack.length,
    v2Count: visits.length,
    languages: [...languages],
    owned: new Set(OWNED),
    spoilers: spoilerMap()
  }
}

export { beforeDiscussion, paths, languages }
