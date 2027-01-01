// Editorial projection only. Excluded from the authoring entry point.
import {simulations} from './index.mjs'
import images from './images.json' with {type:'json'}
import {createHash} from 'node:crypto'
import {writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
export const queue = simulations.map(d=>{
  const image=images.find(x=>x.id===d.id)
  const clinical=d.report
  return {
    id:d.id,sha256:createHash('sha256').update(JSON.stringify(d)).digest('hex'),
    status:d.status,fictional:true,eligible:false,
    diagnosis:clinical.diagnosis.text,objective:clinical.objective,second:clinical.second,
    question:d.gaps[0],photo:image?.pmcid??null,imageState:image?.status??'missing',
    required:['physician','pharmacotherapy','language DE/TR/EN','patient independence','rights and consent','privacy','panel and morphology','final integration'],
    documentationDE:[
      'Fiktiver Lehrfall. '+d.patient.who.de+'. '+d.opening.de,
      'Anamnese laut Patientenaussage. '+d.history.filter(q=>['q01','q03','q04','q06'].includes(q.id)).map(q=>q.answer.de).join(' '),
      'Hautbefund. '+clinical.exam.text.de,
      'Beurteilung. '+clinical.diagnosis.text.de+'. DD '+clinical.differentials.map(x=>x.name.de).join(', ')+'.',
      'Procedere. '+clinical.medication.text.de,
      clinical.followup.text.de+'.'
    ].join('\n')
  }
})
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  writeFileSync(new URL('queue.json',import.meta.url),JSON.stringify(queue,null,2)+'\n')
}
