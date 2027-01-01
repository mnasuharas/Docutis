export const LANGS = ['de', 'tr', 'en']

export const DUMMY = [
  /ohne die übrigen Befunde mitzuwerten/gi,
  /diğer bulguları birlikte değerlendirmeden/gi,
  /without weighing the other findings/gi,
  /bisherigen Verlauf notieren/gi,
  /Angaben der Patientin oder des Patienten prüfen/gi,
  /trotz fehlender Sicherheitsprüfung/gi,
  /obwohl dafür heute kein Anlass besteht/gi,
  /nur falls die genannten Bedingungen zutreffen/gi,
  /und den Plan danach ausrichten/gi,
  /güvenlik değerlendirmesi yapılmadan/gi,
  /without the missing safety check/gi,
  /bugün bunun için gerekçe yokken/gi,
  /although there is no indication for this today/gi,
  /yalnızca belirtilen koşullar varsa/gi,
  /only if the stated conditions apply/gi,
  /set the plan from that/gi
]

export const SAFETY_STEMS = [
  /warnzeichen/i, /fieber/i, /trinkschwäche/i, /sofort wieder/i, /safety.?net/i,
  /uyarı işaret/i, /ateş/i, /hemen geri/i, /warning sign/i, /return at once/i
]

export const ABSOLUTE = {
  de: /\b(immer|nie|niemals|ausschließlich|nur noch|sofort immer|garantiert)\b/i,
  tr: /\b(her zaman|asla|hiçbir zaman|yalnızca her|kesinlikle her)\b/i,
  en: /\b(always|never|only ever|guaranteed|invariably)\b/i
}

export const CAUTIOUS = {
  de: /\b(sorgfältig|gemeinsam|dokumentieren|abwägen|gegebenenfalls|ärztlich prüfen)\b/i,
  tr: /\b(özenle|birlikte|belgelemek|tartmak|gerekirse|hekim)\b/i,
  en: /\b(carefully|together|document|weigh|if appropriate|clinician)\b/i
}

export const NEGATION = {
  de: /\b(nicht|kein\w*|ohne|weder|nie|niemals)\b/i,
  tr: /(değil|yok|olmadan|olmaksızın|hiç|asla|m[ıiuü]yor|m[ae]d[ıi]|m[ae]z|mamak|memek|madan|meden|bilmiyorum|kullanmad|sürmedi|yapmamak|etmemek)/i,
  en: /\b(not|no|neither|nor|without|never|none)\b|n't\b/i
}

export const URGENT = {
  de: /\b(sofort|notfall|unverzüglich|noch heute|stationär|notaufnahme)\b/i,
  tr: /\b(hemen|acil|derhal|bugün yatır|acil servis)\b/i,
  en: /\b(immediately|emergency|at once|same day|admit|emergency department)\b/i
}

export function fingerprint(text) {
  let h = 2166136261
  for (const c of String(text)) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return (h >>> 0).toString(16).padStart(8, '0')
}

export function tokens(text) {
  return String(text || '').toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(w => w.length > 2)
}

export function jaccard(a, b) {
  const A = new Set(tokens(a)), B = new Set(tokens(b))
  if (!A.size && !B.size) return 1
  let inter = 0
  for (const x of A) if (B.has(x)) inter++
  return inter / (A.size + B.size - inter)
}

export function digits(text) {
  return (String(text).match(/\d+(?:[.,]\d+)?/g) ?? []).map(x => x.replace(',', '.')).sort().join('|')
}

export function hasDummy(text) {
  return DUMMY.some(re => { re.lastIndex = 0; return re.test(text) })
}

export function isSafetyLanguage(text) {
  return SAFETY_STEMS.some(re => re.test(text))
}

export function finding(partial) {
  return {
    caseId: partial.caseId,
    language: partial.language ?? 'all',
    fieldPath: partial.fieldPath ?? '',
    category: partial.category,
    code: partial.code,
    severity: partial.severity,
    status: partial.status ?? 'warning',
    confidence: partial.confidence ?? 'medium',
    clinicalReview: partial.clinicalReview ?? true,
    existing: partial.existing ?? '',
    proposed: partial.proposed ?? '',
    rationale: partial.rationale ?? '',
    owned: Boolean(partial.owned)
  }
}
