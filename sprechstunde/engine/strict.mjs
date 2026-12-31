// Shared input guards. Messages name a position, never learner input or draft text.
export function check(ok, path) {
  if (!ok) throw new TypeError('Invalid Sprechstunde engine input: ' + path)
}

export const isDay = value => Number.isSafeInteger(value) && value >= 0

const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value)

// Reads one own data property without running a getter.
export const own = (value, key) =>
  isRecord(value) ? Object.getOwnPropertyDescriptor(value, key)?.value : undefined

// Copies exactly the named own fields. Extra, inherited, hidden, symbol and accessor keys fail.
export function take(value, keys, path) {
  check(isRecord(value) && Reflect.ownKeys(value).length === keys.length, path)
  const copy = {}
  for (const key of keys) {
    const field = Object.getOwnPropertyDescriptor(value, key)
    check(field?.enumerable && 'value' in field, path)
    copy[key] = field.value
  }
  return copy
}

// Named options with defaults. A misspelled option fails instead of being ignored.
export function options(value, required, defaults = {}) {
  const known = [...required, ...Object.keys(defaults)]
  check(isRecord(value) && Reflect.ownKeys(value).every(key => known.includes(key)) &&
    required.every(key => Object.hasOwn(value, key)), 'options')
  return { ...defaults, ...value }
}

// Rejects gaps and extra array properties, then returns a plain copy.
export function list(value, path) {
  check(Array.isArray(value) && Object.keys(value).length === value.length, path)
  return Array.from(value)
}

export function ids(value, path) {
  const copy = list(value, path)
  check(copy.every(id => typeof id === 'string' && id.trim()), path)
  return copy
}

export function freeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.values(value).forEach(freeze)
    Object.freeze(value)
  }
  return value
}
