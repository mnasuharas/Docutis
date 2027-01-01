import { visit, q, e, i, d, a, scene, adj, ddx } from '../simulations/format.mjs'
import { words } from './brief.mjs'
import { references } from './evidence.mjs'

const common = [
  ['onset','Wie hat es angefangen?|Nasıl başladı?|How did it start?'],
  ['onset','Wie hat es sich seither entwickelt?|O zamandan beri nasıl ilerledi?|How has it changed since then?'],
  ['previous','Was wurde bisher versucht?|Şimdiye kadar ne denediniz?|What have you tried so far?'],
  ['medication','Welche Medikamente sind derzeit im Spiel?|Şu sıralar hangi ilaçlar kullanılıyor?|What medicines are being used at the moment?'],
  ['comorbid','Was gibt es sonst gesundheitlich zu beachten?|Başka hangi sağlık sorunlarını bilmeliyim?|What else should I know about general health?'],
  ['expectations','Was beschäftigt Sie am meisten?|En çok neyi merak ediyorsunuz?|What is on your mind most?']
]
const num = (prefix,j) => prefix + String(j+1).padStart(2,'0')

// Only editorial interpretations. The follow-up scene follows the actual plan, never an assumed test order.
export function detailed(n, skill, level, speaker, days, c) {
  const id = 'sim-' + n, urgent = days === 0
  const refs = references(id).map(r => [r.key,r.section])
  const note = row => ({text:words(row),basis:'interpretation',refs})
  const history = [...common.map(([topic,prompt],j) => [topic,prompt,c.answers[j]]),...c.probes]
    .map(([topic,prompt,row,kind='neutral'],j) => {
      const weight = j === 6 ? 'key' : j === 7 ? 'safety' : j === 9 ? 'background' : 'useful'
      return q(num('q',j),topic,weight,words(prompt),words(row),kind,words(row),{
        ...(j === 1 ? {after:{asked:['q01']}} : {}),
        ...(j === 6 ? {why:note(c.clue)} : j === 7 ? {why:note(c.safety)} : {})
      })
    })
  const exam = c.exam.map(([aspect,label,kind,finding],j) =>
    e(num('e',j),j === 0 ? 'key' : j === 1 ? 'safety' : 'useful',words(label),[[aspect,kind,words(finding)]],
      j < 2 ? {why:note(j ? c.safety : c.clue)} : {}))
  const tests = c.tests.map(([timing,label,kind,result,grade,why],j) =>
    i(num('i',j),timing,words(label),kind,words(result),grade,note(why)))
  const dx = [
    ...c.dx,
    ['incomplete','Befund vorerst offenlassen und Verlauf abwarten|Tanıyı açık bırakıp seyri beklemek|Defer a working diagnosis until review',
      'Unsicherheit darf bleiben. Eine Arbeitshypothese hilft aber schon jetzt bei der Planung.|Belirsizlik kalabilir. Yine de bir ön tanı bugün plan yapmayı kolaylaştırır.|Uncertainty is reasonable. A working hypothesis can still guide today’s plan.']
  ]
  const decision = (key,kind,at,prompt,options) => d(key,kind,at,[1,1],words(prompt),
    options.map(([grade,label,why],j) => {
      const adjust = kind === 'differential' && grade === 'supported' ? [
        adj({not:{examined:['e01']}},'incomplete',note(c.clue)),
        adj({not:{asked:['q07']}},'conditional',note(c.dx[0][2]))
      ] : []
      return a(num('a',j),grade,words(label),note(why),adjust.length ? {adjust} : {})
    }))
  const diagnosis = decision(urgent ? 'd02' : 'd01','differential',1,
    'Welche Arbeitshypothese führt?|Ön planda hangi olasılık var?|Which working diagnosis leads?',dx)
  const plan = decision(urgent ? 'd01' : 'd02',urgent ? 'urgency' : 'management',1,c.planPrompt,c.plan)
  const steps = urgent ? [plan,diagnosis] : [diagnosis,plan]
  if (c.counsel) steps.push(decision('d03','counselling',1,c.counselPrompt,c.counsel))
  steps.push(decision(num('d',steps.length),'followup',2,c.returnPrompt,c.follow))
  const good = plan.options.filter(o => ['supported','alternative'].includes(o.grade)).map(o => plan.id+'.'+o.id)
  const scenes = []
  if (c.withResult) scenes.push(scene('s03',{all:[{picked:good},{tested:['i01']}]},words(c.withResult)))
  scenes.push(scene('s01',{picked:good},words(c.review)),scene('s02',null,words(c.rescue)))
  return visit({id,skill,level,speaker,urgent,patient:{who:words(c.who),visit:words(c.visit)},opening:words(c.opening),
    history,meds:[],exam,tests,steps,
    followup:{delayDays:days,when:words(c.when),scenes},
    report:{
      objective:words(c.objective),second:words(c.returnPrompt),takeaway:note(c.takeaway),summary:note(c.clue),
      diagnosis:note(c.dx[0][2]),exam:note(c.exam[0][3]),medication:null,
      differentials:c.dx.slice(1).map(([,label,why]) => ddx(words(label),note(why))),
      safety:[note(c.safety)],followup:note(c.follow[0][2]),changes:note(c.changes),
      reconsider:note(c.reconsider),detail:[note(c.plan[0][2]),note(c.detail)]
    },gaps:[words(c.gap)]})
}
