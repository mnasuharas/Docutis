// Turns audit warnings into actionable proposals, unresolved review items, or dismissed false positives.
// Does not edit other owners' case files.
import { readFileSync } from 'node:fs'
import { fingerprint } from './text.mjs'

const BASELINE = 'a4b2fa39ffefc7fc3e19966d297f66124150229d'

function sourceFor(caseId) {
  const n = Number(caseId.slice(4))
  if (n >= 721 && n <= 744) return `sprechstunde/common/${caseId}.mjs`
  if (n >= 821 && n <= 828) return `sprechstunde/primary24/${caseId}.mjs`
  if (n >= 1 && n <= 12) return `sprechstunde/simulations/${caseId}.mjs`
  if (n >= 701 && n <= 718 || n >= 781 && n <= 783) return `sprechstunde/upgrade-a/${caseId}.mjs`
  if (n >= 801 && n <= 818 || n >= 829 && n <= 834) return `sprechstunde/upgrade-b/${caseId}.mjs`
  if (n >= 751 && n <= 762) return `sprechstunde/rare/${caseId}.mjs`
  if (n >= 851 && n <= 870) return `sprechstunde/oncology20/${caseId}.mjs`
  if (n >= 871 && n <= 890) return `sprechstunde/systemic20/${caseId}.mjs`
  return null
}

function proposal(fields) {
  return {
    caseId: fields.caseId,
    sourceFile: fields.sourceFile,
    fieldPath: fields.fieldPath,
    originalText: fields.originalText,
    proposedReplacement: fields.proposedReplacement,
    language: fields.language,
    educationalRationale: fields.educationalRationale,
    severity: fields.severity,
    confidence: fields.confidence,
    clinicalReviewRequired: true,
    baselineCommit: BASELINE,
    originalTextFingerprint: fingerprint(fields.originalText)
  }
}

function commonCase(caseId) {
  const src = readFileSync(new URL(`../../sprechstunde/common/${caseId}.mjs`, import.meta.url), 'utf8')
  const pick = key => {
    const m = src.match(new RegExp(key + ": t\\(\"([^\"]+)\", \"([^\"]+)\", \"([^\"]+)\"\\)"))
    return m ? { de: m[1], tr: m[2], en: m[3] } : null
  }
  return { diagnosis: pick('diagnosis'), mimic: pick('mimic'), other: pick('other'), opening: pick('opening'), finding: pick('finding') }
}

export function buildProposalSets(visits, findings, owned) {
  const actionable = []
  const unresolved = []
  const dismissed = []

  for (const visit of visits) {
    if (owned.has(visit.id)) continue
    const n = Number(visit.id.slice(4))
    if (n >= 721 && n <= 744) {
      const c = commonCase(visit.id)
      if (!c.diagnosis || !c.mimic) continue
      const d01 = visit.steps.find(s => s.id === 'd01')
      const d02 = visit.steps.find(s => s.id === 'd02')
      const a04 = d01?.options.find(o => o.id === 'a04')
      const delay = d02?.options.find(o => o.id === 'a04')
      if (a04 && /Unklare Hautveränderung|Undifferentiated skin finding|Öncelik sıralaması/.test(a04.label.de + a04.label.en + a04.label.tr)) {
        actionable.push(proposal({
          caseId: visit.id,
          sourceFile: 'sprechstunde/common/adapter.mjs',
          fieldPath: 'steps.d01.options.a04.label',
          originalText: `${a04.label.de} | ${a04.label.tr} | ${a04.label.en}`,
          proposedReplacement: {
            de: `Die Angabe „${c.opening.de.replace(/[.!?]$/, '')}“ vorschnell als unspezifische Reizung ohne Arbeitshypothese einordnen`,
            tr: `„${c.opening.tr.replace(/[.!?]$/, '')}“ yakınmasını çalışma tanısı koymadan özgül olmayan tahriş diye geçiştirmek`,
            en: `Dismiss “${c.opening.en.replace(/[.!?]$/, '')}” as nonspecific irritation without a working diagnosis`
          },
          language: 'de/tr/en',
          educationalRationale: `The shared fourth differential is identical across the common pack and does not test a case-specific error. The replacement keeps an incomplete reading and uses the visit's own complaint pattern rather than a blank label. Existing options already name ${c.diagnosis.de}, ${c.mimic.de} and ${c.other?.de || 'the second mimic'}.`,
          severity: 'P2',
          confidence: 'high'
        }))
      }
      const d03 = visit.steps.find(s => s.id === 'd03')
      const recycledClose = d03?.options.find(o => /bisherige Anwendung reicht|Befunde per Brief senden|previous treatment explains|Mail results/.test(o.label.de + o.label.en))
      if (recycledClose) {
        actionable.push(proposal({
          caseId: visit.id,
          sourceFile: 'sprechstunde/common/adapter.mjs',
          fieldPath: `steps.d03.options.${recycledClose.id}.label`,
          originalText: `${recycledClose.label.de} | ${recycledClose.label.tr} | ${recycledClose.label.en}`,
          proposedReplacement: {
            de: 'Die nächsten Schritte auf den nächsten Routinetermin verschieben und heute keine Warnzeichen festlegen',
            tr: 'Sonraki adımları bir sonraki rutin kontrole bırakmak ve bugün uyarı işareti belirlememek',
            en: 'Defer the next steps to the next routine appointment and set no warning signs today'
          },
          language: 'de/tr/en',
          educationalRationale: 'This closing option is shared across several common visits. The replacement remains incomplete because it postpones decisions and omits a safety net.',
          severity: 'P2',
          confidence: 'high'
        }))
      }
      if (delay && /bisherigen Versuch verlängern|previous approach alone/.test(delay.label.de + delay.label.en)) {
        actionable.push(proposal({
          caseId: visit.id,
          sourceFile: 'sprechstunde/common/adapter.mjs',
          fieldPath: 'steps.d02.options.a04.label',
          originalText: `${delay.label.de} | ${delay.label.tr} | ${delay.label.en}`,
          proposedReplacement: {
            de: `Die bisherige Anwendung unverändert fortsetzen und erst bei ausbleibender Besserung neu entscheiden`,
            tr: `Önceki uygulamayı değiştirmeden sürdürmek ve ancak düzelme olmazsa yeniden karar vermek`,
            en: `Continue the previous application unchanged and decide again only if improvement fails`
          },
          language: 'de/tr/en',
          educationalRationale: 'The shared delay option is recycled across unrelated diseases. The replacement remains an incomplete plan: it continues the previous application without checking amount, adherence or warning signs.',
          severity: 'P2',
          confidence: 'high'
        }))
      }
    }
    if (n >= 821 && n <= 828) {
      const step = visit.steps.find(s => s.options.some(o => /Befund vorerst offenlassen|Defer a working diagnosis/.test(o.label.de + o.label.en)))
      const option = step?.options.find(o => /Befund vorerst offenlassen|Defer a working diagnosis/.test(o.label.de + o.label.en))
      if (option) {
        actionable.push(proposal({
          caseId: visit.id,
          sourceFile: 'sprechstunde/primary24/detailed.mjs',
          fieldPath: `steps.${step.id}.options.${option.id}.label`,
          originalText: `${option.label.de} | ${option.label.tr} | ${option.label.en}`,
          proposedReplacement: {
            de: 'Noch keine Arbeitshypothese festlegen und die Familie ohne Einordnung nach Hause schicken',
            tr: 'Henüz çalışma tanısı koymamak ve aileyi değerlendirme olmadan eve göndermek',
            en: 'Set no working diagnosis yet and send the family home without an assessment'
          },
          language: 'de/tr/en',
          educationalRationale: 'The same deferral option appears across the primary detailed visits. The replacement keeps the incomplete decision but states the unsafe consequence of leaving without a working assessment.',
          severity: 'P2',
          confidence: 'medium'
        }))
      }
    }
  }

  for (const f of findings) {
    if (f.owned) continue
    if (f.code === 'negation-mismatch' || f.code === 'urgency-mismatch') {
      dismissed.push({
        caseId: f.caseId, fieldPath: f.fieldPath, code: f.code, existing: f.existing,
        reason: 'Lexical screen only. German, Turkish and English express negation or urgency with different grammar; this record is not a confirmed meaning change.'
      })
      continue
    }
    if (f.code === 'later-prompt-diagnosis') {
      unresolved.push({
        caseId: f.caseId, sourceFile: sourceFor(f.caseId), fieldPath: f.fieldPath,
        language: f.language, existing: f.existing, severity: f.severity,
        reason: 'A later prompt names a diagnosis after work-up. Confirm whether the learner has already received that result before this decision.',
        clinicalReviewRequired: true, baselineCommit: BASELINE
      })
      continue
    }
    if (['cautious-key', 'absolute-distractor', 'weak-choice-no-branch', 'identical-followup', 'option-length-parity', 'multiple-defensible'].includes(f.code)) {
      unresolved.push({
        caseId: f.caseId, sourceFile: sourceFor(f.caseId), fieldPath: f.fieldPath,
        language: f.language, existing: f.existing, severity: f.severity, code: f.code,
        reason: f.rationale, clinicalReviewRequired: true, baselineCommit: BASELINE
      })
    }
  }

  return { actionable, unresolved, dismissed }
}
