import { review, languages } from '../shared/contract.mjs'

export const t = (de, tr, en) => ({ de, tr, en })
const notice = t('Fiktiver Lehrfall', 'Kurgusal eğitim vakası', 'Hypothetical teaching case')
const numbered = (items, prefix, fields) => items.map((item, i) =>
  ({ id: prefix + String(i + 1).padStart(2, '0'), ...fields(item) }))

export function visit({ complaint, history, actions, reasons, ...rest }) {
  return {
    version: 1, kind: 'simulation', status: review, ...rest,
    complaint: Object.fromEntries(languages.map(lang => [lang, notice[lang] + ' · ' + complaint[lang]])),
    history: numbered(history, 'q', ([question, answer]) => ({ question, answer })),
    actions: numbered(actions, 'a', label => ({ label })),
    reasons: numbered(reasons, 'r', ([nextSkill, label]) => ({ nextSkill, label }))
  }
}
