import { validatePack } from '../shared/contract.mjs'
import v921 from './sim-921.mjs'
import v922 from './sim-922.mjs'
import v923 from './sim-923.mjs'
import v924 from './sim-924.mjs'
import v925 from './sim-925.mjs'
import v926 from './sim-926.mjs'
import v927 from './sim-927.mjs'
import v928 from './sim-928.mjs'
import v929 from './sim-929.mjs'
import v930 from './sim-930.mjs'
import v931 from './sim-931.mjs'
import v932 from './sim-932.mjs'
import v933 from './sim-933.mjs'
import v934 from './sim-934.mjs'
import v935 from './sim-935.mjs'
import v936 from './sim-936.mjs'
import v937 from './sim-937.mjs'
import v938 from './sim-938.mjs'
import v939 from './sim-939.mjs'
import v940 from './sim-940.mjs'
import v941 from './sim-941.mjs'
import v942 from './sim-942.mjs'
import v943 from './sim-943.mjs'
import v944 from './sim-944.mjs'
import v945 from './sim-945.mjs'
import v946 from './sim-946.mjs'
import v947 from './sim-947.mjs'
import v948 from './sim-948.mjs'
import v949 from './sim-949.mjs'
import v950 from './sim-950.mjs'

export const v2Visits = validatePack([
  v921, v922, v923, v924, v925, v926, v927, v928, v929, v930,
  v931, v932, v933, v934, v935, v936, v937, v938, v939, v940,
  v941, v942, v943, v944, v945, v946, v947, v948, v949, v950
])
export const visits = v2Visits
export const ids = Object.freeze(v2Visits.map(v => v.id))
