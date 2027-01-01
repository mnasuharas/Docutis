// Standalone authoring adapter. The V2 projection, never this object, belongs in a learner UI.
import { probes } from './history.mjs'
import { evidence } from './evidence.mjs'
export const t = (de, tr, en) => ({ de, tr, en })
const join = (...xs) => t(...['de','tr','en'].map(l => xs.map(x => x[l]).join(' ')))
const q = (id, topic, question, answer, more = {}) => ({
  id, topic, question, answer, weight: 'useful', note: {kind:'neutral', text:answer}, ...more
})
const choice = (id, grade, label, why, extra = {}) => ({id, grade, label, why, ...extra})
const step = (id, kind, visit, prompt, options) => ({
  id, kind, visit, prompt, options, pick:[1,1], ranked:kind === 'differential'
})
const asked = id => ({asked:[id]})
const picked = id => ({picked:['d02.'+id]})
const omitted = (...conditions) => ({not:{all:conditions}})
const freeze = x => {
  if (x && typeof x === 'object' && !Object.isFrozen(x)) {
    Object.values(x).forEach(freeze)
    Object.freeze(x)
  }
  return x
}
const risk = t('Erst Begleitmedikation, Allergien und individuelle Risiken klären.',
  'Önce eş zamanlı ilaçları, alerjileri ve kişisel riskleri değerlendirin.',
  'Check concurrent medicines, allergies and individual risks first.')
const noTest = t('Kein zusätzlicher Nutzen für die konkrete Fragestellung.',
  'Bu klinik soruya ek katkısı yok.', 'No additional value for the clinical question.')
const reassess = t('Ein unveränderter Plan kann neue Warnzeichen übersehen.',
  'Aynı planı sürdürmek yeni alarm bulgularını gözden kaçırabilir.',
  'Continuing unchanged can miss new warning signs.')
const uncertainty = t('Die Arbeitshypothese mit den Befunden abgleichen und das Risiko einer Fehldiagnose benennen.',
  'Ön tanıyı bulgularla karşılaştırın ve yanlış tanı riskini açıklayın.',
  'Check the working diagnosis against findings and explain residual uncertainty.')
const allergy = t('Bisher sind mir keine Allergien gegen Medikamente bekannt.',
  'Bildiğim bir ilaç alerjim yok.', 'I have no known medicine allergies.')
const reproductive = t('Ich bin nicht schwanger, stille nicht und plane derzeit keine Schwangerschaft.',
  'Gebe değilim, emzirmiyorum ve şu anda gebelik planlamıyorum.',
  'I am not pregnant, breastfeeding or currently planning pregnancy.')
const consultType = t('Fiktive Erstvorstellung in der Hautarztpraxis','Kurgusal dermatoloji polikliniği başvurusu','Fictional first outpatient dermatology visit')

export function consult(c) {
  const {id, age, sex, days, skill, level, opening} = c
  const refs = evidence.matrix[id].map(key => [key,evidence.sources[key].section])
  const st = text => ({text, basis:'interpretation', refs})
  const key = why => ({weight:'key',why:st(why)})
  const safety = {weight:'safety',why:st(risk)}
  const pregnancy = sex === 'F' && age < 55
  const who = sex === 'F' ? t('Patientin, '+age+' Jahre',age+' yaşında kadın',age+'-year-old woman')
    : t('Patient, '+age+' Jahre',age+' yaşında erkek',age+'-year-old man')
  const review = t('Kontrolle nach '+days+' Tagen',days+' gün sonra kontrol','Review in '+days+' days')
  const onTime = t('Früher bei Verschlechterung oder neuen Warnzeichen.',
    'Kötüleşme veya yeni alarm bulgularında daha erken başvurun.',
    'Return sooner for deterioration or new warning signs.')
  const [qd,ad,qt,at,qe,ae] = probes[Number(id.slice(4))-721]
  // A hypothetical deterioration is not a finding at the first visit.
  const variation = join(t('Falls sich der Verlauf ändert', 'Seyir değişirse', 'If the course changes'), t('–','–','–'), c.second, t('→','→','→'), c.change)
  const history = [
    q('q01','onset',t('Wann hat das angefangen und wie hat es sich entwickelt?', 'Ne zaman başladı, o zamandan beri nasıl seyretti?', 'When did it start and how did it evolve?'),c.course),
    q('q02','occupation',t('Was machen Sie beruflich?','Mesleğiniz nedir?','What do you do for work?'),c.job),
    q('q03','previous',t('Was haben Sie mitgebracht oder schon ausprobiert?','Yanınızda ne getirdiniz, neler denediniz?','What have you brought or tried?'),c.product,{med:'m01'}),
    q('q04','application',t('Wie genau und wie oft haben Sie das benutzt? Was hat sich geändert?','Nasıl ve ne sıklıkta kullandınız, ne değişti?','How exactly did you use it, how often and with what effect?'),c.exposure,
      {after:asked('q03'),...key(t('Die tatsächliche Anwendung entscheidet, ob ein Versuch beurteilbar ist.','Bir tedavi denemesini yorumlamak için gerçek kullanımı bilin.','Actual use determines whether the trial is interpretable.'))}),
    q('q05','symptoms',c.question,c.clue,{after:asked(['sim-721','sim-722','sim-723','sim-739'].includes(id)?'q03':'q01'),...key(c.teaching)}),
    q('q06','comorbid',t('Welche Vorerkrankungen haben Sie und welche Medikamente nehmen Sie regelmäßig?','Hastalıklarınız ve düzenli ilaçlarınız neler?','What conditions and regular medicines do you have?'),c.background,safety),
    q('q07','allergy',t('Haben Sie schon einmal ein Medikament nicht vertragen?','Daha önce herhangi bir ilaçla sorun yaşadınız mı?','Which medicines have caused problems?'),
      id==='sim-743'?t('Bisher kein Eintrag im Allergiepass.','Şimdiye dek alerji kartıma kayıt yapılmadı.','Nothing recorded on my allergy card so far.'):allergy,safety),
    ...(pregnancy?[q('q08','reproductive',t('Wie ist es mit Schwangerschaft, Stillen oder Kinderwunsch?','Gebelik, emzirme veya gebelik planınız var mı?','Any pregnancy, breastfeeding or plans to conceive?'),reproductive,safety)]:[]),
    q('q12','symptoms',t(qd,qt,qe),t(ad,at,ae),{after:asked('q05'),...key(c.teaching)}),
    q('q09','adherence',t('Was ist Ihnen bei einem neuen Plan wichtig?','Yeni bir planda sizin için ne önemli?','What matters to you in a new plan?'),
      t('Ich möchte wissen, wann ich mich wieder melden muss.','Hangi durumda tekrar başvurmam gerektiğini bilmek istiyorum.','I want to know when I should get back in touch.'),{after:asked('q04')}),
    q('q10','medication',t('Was nehmen Sie zusätzlich ohne Rezept ein?','Bunlar dışında reçetesiz ne alıyorsunuz?','Any other non-prescription medicines?'),
      t('Sonst nehme ich nichts ein.','Başka bir şey almıyorum.','Nothing else.'),{after:asked('q06'),weight:'background'}),
    q('q11','expectations',t('Was möchten Sie vor dem Heimgehen noch klären?','Ayrılmadan önce neyi netleştirelim?','What else should we clarify before you leave?'),
      t('Was mache ich, wenn es so bleibt?','Böyle kalırsa ne yapayım?','What should I do if it stays like this?'))
  ]
  const exam = [
    {id:'e01',label:t('Betroffene Haut inspizieren und palpieren','Lezyonları incele ve palpe et','Inspect and palpate affected skin'),...key(c.teaching),
      findings:[{aspect:'primary',kind:'positive',text:c.finding}]},
    {id:'e02',label:t('Ausdehnung und gezielte Warnzeichen prüfen','Yayılımı ve alarm bulgularını incele','Check extent and focused warning signs'),
      weight:'safety',why:st(variation),findings:[{aspect:'other',kind:'negative',text:c.negative}]},
    {id:'e03',weight:'useful',label:t('Allgemeinzustand und Temperatur erheben','Genel durum ve ateşi değerlendir','Assess general condition and temperature'),
      findings:[{aspect:'vitals',kind:'neutral',text:t('Kreislaufstabil, afebril.','Hemodinami stabil, ateş yok.','Haemodynamically stable and afebrile.')}]}
  ]
  const tests = [
    {id:'i01',timing:c.timing,label:c.test,grade:c.grade,why:st(c.meaning),
      result:{kind:/ausstehend|läuft|steht noch/.test(c.result.de)?'unknown':'neutral',text:c.result}},
    {id:'i02',timing:'none',label:t('Breites Nahrungsmittel-IgE-Panel','Geniş gıda IgE paneli','Broad food IgE panel'),grade:'unnecessary',
      result:{kind:'unavailable',text:t('In der Praxis nicht verfügbar.','Poliklinikte mevcut değil.','Unavailable in this clinic.')},why:st(noTest)}
  ]
  const prerequisites = [asked('q06'),asked('q07'),...(pregnancy?[asked('q08')]:[])]
  const adjust = [
    ...(c.grade==='supported'&&['sim-728','sim-738','sim-739'].includes(id)?
      [{when:{not:{tested:['i01']}},grade:'unsafe',why:st(c.meaning)}]:[]),
    {when:omitted(...prerequisites),grade:'incomplete',why:st(risk)},
    {when:omitted(asked('q05'),{examined:['e02']}),grade:'incomplete',why:st(c.teaching)}
  ]
  const delay = t('Nur den bisherigen Versuch verlängern und auf spontane Besserung warten',
    'Yalnızca önceki uygulamayı uzatıp kendiliğinden düzelmesini bekle',
    'Continue the previous approach alone while awaiting spontaneous improvement')
  const biopsy = ['sim-732','sim-733','sim-734','sim-744'].includes(id)
  const discussion = ['sim-721','sim-722','sim-723','sim-726','sim-729','sim-731','sim-735','sim-742','sim-743'].includes(id)
  const safetyNet = biopsy
    ? t('Verantwortung für den Befundeingang festlegen','Sonuç takibi için sorumlu belirle','Assign responsibility for results')
    : t('Rückmeldung vereinbaren und bei Verschlechterung früher sehen','Geri bildirim planla, kötüleşirse erken gör','Arrange contact and earlier assessment if worse')
  const noSample = t('Eine Gewebeentnahme ist nicht dokumentiert. Bitte klären Sie heute, ob und wo sie erfolgt ist.',
    'Doku örneği alındığı belgelenmemiş. Bugün örnek alınıp alınmadığını ve nerede alındığını netleştirin.',
    'Tissue sampling is undocumented. Check today whether and where a sample was taken.')
  const message = id === 'sim-726' ? t(
    'Kita-Leitung informieren und Rückkehr nach Therapie und Wundverlauf abstimmen',
    'Kreş yönetimini bilgilendirin, işe dönüşü tedaviye ve yaraların durumuna göre planlayalım',
    'Inform the nursery manager and agree on return based on treatment and healing') : c.counsel
  const steps = [
    step('d01','differential',1,t('Welche Arbeitshypothese führt?','Ön tanınız nedir?','Which working diagnosis leads?'),[
      choice('a01','supported',c.diagnosis,st(join(c.finding,c.teaching)),{adjust:[{when:{not:{examined:['e01']}},grade:'incomplete',why:st(uncertainty)}]}),
      choice('a02','incomplete',c.mimic,st(c.against)),choice('a03','incomplete',c.other,st(c.distinguish)),
      choice('a04','incomplete',t('Unklare Hautveränderung ohne weitere Gewichtung','Öncelik sıralaması yapılmamış deri lezyonu','Undifferentiated skin finding without prioritisation'),st(uncertainty))
    ]),
    step('d02','management',1,t('Was veranlassen Sie heute?','Bugün ne yaparsınız?','What will you arrange today?'),[
      choice('a01','supported',c.action,st(c.regimen),{adjust}),
      choice('a02','alternative',c.alternative,st(c.teaching),{
        // Non-compressive dressings do not carry the perfusion risk of compression.
        adjust:id==='sim-739'?adjust.filter(a=>a.grade!=='unsafe'):adjust
      }),
      choice('a03','unsafe',c.mistake,st(c.harm)),choice('a04','incomplete',delay,st(reassess))
    ]),
    step('d03',discussion?'counselling':'followup',1,
      discussion?t('Wie besprechen Sie die nächsten Schritte?','Sonraki adımları nasıl anlatırsınız?','How will you explain the next steps?'):
        t('Was vereinbaren Sie zum Abschluss?','Görüşmeyi nasıl tamamlarsınız?','What do you agree before discharge?'),[
      choice('a01','supported',discussion?message:join(review,onTime),st(join(c.counsel,onTime))),
      choice('a02','alternative',join(review,safetyNet),st(join(c.counsel,onTime))),
      choice('a03','incomplete',discussion?
        t('Die bisherige Anwendung reicht als Erklärung. Wir entscheiden über weitere Maßnahmen beim nächsten Termin.',
          'Önceki uygulama durumu açıklıyor. Bundan sonraki adımları bir sonraki görüşmede kararlaştıralım.',
          'Your previous treatment explains the situation. We can decide on further measures at your next appointment.'):
        t('Befunde per Brief senden, nächste Schritte beim Routinetermin klären','Sonuçları postayla gönder, sonraki adımları rutin görüşmeye bırak','Mail results and defer further decisions to the next routine appointment'),st(reassess)),
      choice('a04','incomplete',discussion?
        t('Beobachten Sie die Stelle und bringen Sie beim nächsten Termin Bilder vom Verlauf auf dem Handy mit.',
          'Bölgeyi izleyin ve bir sonraki kontrole gelirken telefonunuzda değişimi gösteren fotoğrafları getirin.',
          'Keep an eye on the area and bring photos of how it has changed on your phone to your next appointment.'):
        t('Heute Merkblatt mitgeben und weitere Betreuung offenlassen','Bugün bilgilendirme formu verip izlem planını açık bırak','Give written information today and leave follow-up arrangements open'),st(onTime))
    ]),
    step('d04','followup',2,t('Was ist bei der Wiedervorstellung entscheidend?','Kontrolde önceliğiniz nedir?','What matters most at review?'),[
      choice('a01','supported',c.next,st(join(c.meaning,c.teaching)),biopsy ? {
        adjust:[{when:{not:{tested:['i01']}},grade:'conditional',why:st(noSample)}]
      } : {}),
      choice('a02','alternative',t('Bei diagnostischer Unsicherheit heute gezielte oberärztliche Mitbeurteilung einholen','Tanısal belirsizlikte bugün kıdemli hekimle birlikte yeniden değerlendir','Request focused senior reassessment today if diagnostic uncertainty persists'),st(c.teaching)),
      choice('a03','unsafe',c.mistake,st(c.harm)),
      choice('a04','incomplete',delay,st(reassess))
    ])
  ]
  const delayed=t('Der erste Plan muss überprüft werden.','İlk plan yeniden değerlendirilmeli.','The original plan needs reassessment.')
  const followup = {delayDays:days,when:review,scenes:[
    ...(biopsy ? [{id:'s04',when:{not:{tested:['i01']}},text:join(noSample,c.failure),findings:[]}] : []),
    {id:'s01',when:picked('a03'),text:join(delayed,c.failure),findings:[{kind:'neutral',text:c.harm}]},
    {id:'s02',when:{any:[picked('a04'),{not:{picked:['d03.a01','d03.a02']}}]},text:join(t('Ungeplante Rückmeldung.','Plansız geri başvuru.','Unscheduled contact.'),c.failure),findings:[]},
    {id:'s03',text:c.failure,findings:[]}
  ]}
  const medicationRows = [{aspect:'form',value:c.product,from:null},
    {aspect:'use',value:c.exposure,from:'q04'}]
  if (['sim-721','sim-742'].includes(id))
    medicationRows.push({aspect:'site',value:t(ad,at,ae),from:'q12'})
  const report = {
    objective:c.teaching,second:t('Verlauf unter der gewählten Strategie einordnen.', 'Seçilen yaklaşımla klinik seyri değerlendirin.', 'Reassess the clinical course after the initial plan.'),takeaway:st(c.teaching),diagnosis:st(c.diagnosis),
    summary:st(join(c.finding,c.negative,c.diagnosis,t('Empfohlenes Vorgehen.','Önerilen yaklaşım.','Suggested approach.'),c.action)),
    differentials:[{name:c.mimic,note:st(c.against)},{name:c.other,note:st(c.distinguish)}],
    exam:st(join(c.finding,c.negative)),medication:st(c.regimen),safety:[st(c.harm),st(c.counsel)],
    followup:st(join(review,onTime,c.next)),changes:st(variation),
    reconsider:st(join(c.teaching,c.against,c.distinguish)),detail:[st(c.meaning),st(c.regimen),st(c.counsel)]
  }
  return freeze({version:2,id,kind:'simulation',status:'clinician review required',skill,level,urgent:false,speaker:'patient',
    patient:{who,visit:consultType},opening,history,exam,tests,steps,followup,report,gaps:[c.gap],
    meds:[{id:'m01',name:c.product,basis:'interpretation',refs:[],rows:medicationRows}]})
}
