import {items as topicChecks} from './topic-checks.mjs'
import {items as checks} from './second-checks.mjs'
import {items,sources} from './bank.mjs'
import * as extra from './extra.mjs'
import * as oral from './oral.mjs'
import * as ag from './pack-ag.mjs'
import * as cc from './pack-cc.mjs'
import * as duet from './pack-duet.mjs'
import * as gpt from './pack-gpt.mjs'
import {prepare} from './engine.mjs'
export const refs={...sources,...extra.sources,...oral.sources,...ag.sources,...cc.sources,...duet.sources,...gpt.sources}
export const questions=[...items,...extra.items,...checks,...topicChecks,...ag.items,...cc.items,...duet.items,...gpt.items].map(prepare)
export const cases=oral.scenarios.map(s=>s.steps.map((step,i)=>prepare({
  id:s.id+'-'+(i+1),topic:s.topic,skill:'oral',oral:true,intro:s.intro,
  references:s.references,source:s.source,...step
})))
export const bank=new Map([...questions,...cases.flat()].map(q=>[q.id,q]))
