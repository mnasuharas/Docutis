import { validatePack } from '../shared/contract.mjs'
import v835 from './sim-835.mjs'
import v836 from './sim-836.mjs'
import v837 from './sim-837.mjs'
import v838 from './sim-838.mjs'
import v839 from './sim-839.mjs'
import v840 from './sim-840.mjs'
import v841 from './sim-841.mjs'
import v842 from './sim-842.mjs'
import v843 from './sim-843.mjs'
import v844 from './sim-844.mjs'
import v901 from './sim-901.mjs'
import v902 from './sim-902.mjs'
import v903 from './sim-903.mjs'
import v904 from './sim-904.mjs'
import v905 from './sim-905.mjs'
import v906 from './sim-906.mjs'
import v907 from './sim-907.mjs'
import v908 from './sim-908.mjs'
import v909 from './sim-909.mjs'
import v910 from './sim-910.mjs'
import v911 from './sim-911.mjs'
import v912 from './sim-912.mjs'
import v913 from './sim-913.mjs'
import v914 from './sim-914.mjs'

export const v2Visits = validatePack([
  v835, v836, v837, v838, v839, v840, v841, v842, v843, v844,
  v901, v902, v903, v904, v905, v906, v907, v908, v909, v910, v911, v912, v913, v914
])
export const visits = v2Visits
export const ids = Object.freeze(v2Visits.map(v => v.id))
