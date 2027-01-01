import { detailed } from './detailed.mjs'

export default detailed(828, 'followup', 'resident', 'patient', 14, {
  who: "Mann, 57 Jahre|57 yaşında erkek|Man, 57",
  visit: "Zweitmeinung|İkinci görüş|Second opinion",
  opening: "Ich soll einfach nicht kratzen. Wenn das so leicht wäre. Ich schlafe kaum noch.|Kaşıma diyorlar. Keşke o kadar kolay olsa. Uyuyamaz oldum.|They tell me to stop scratching. If only it were that easy. I barely sleep.",
  answers: [
    "Vor 9 Monaten juckten die Schienbeine.|9 ay önce kaval kemiklerimin üstü kaşındı.|My shins started itching 9 months ago.",
    "Jetzt sind die Arme voll dicker Stellen.|Şimdi kollarım da kabarıklık dolu.|Now there are thick bumps all over my arms.",
    "Ich klebe die schlimmsten nachts ab.|Geceleri en kötü yerleri kapatıyorum.|I cover the worst ones at night.",
    "Keine regelmäßigen Tabletten.|Düzenli hap yok.|No regular tablets.",
    "Als Kind hatte ich trockene Haut.|Çocukken cildim kuruydu.|My skin was dry as a child.",
    "Ich schäme mich im Schwimmbad.|Havuzda utanıyorum.|I'm embarrassed at the pool."
  ],
  probes: [
    ["onset","Was kam zuerst, Jucken oder Knoten?|Önce kaşıntı mı nodüller mi başladı?|Which came first, itching or lumps?","Erst der Juckreiz. Wo ich reibe, wird es dick und juckt noch mehr.|Önce kaşıntı. Ovaladığım yer kalınlaşıp daha çok kaşınıyor.|Itch first. Where I rub it gets thicker and itches more.","positive"],
    ["symptoms","Gibt es einen Herd, der anders wächst oder blutet?|Farklı büyüyen veya kanayan bir odak var mı?|Does any one spot grow differently or bleed?","Bisher bluten sie nur beim Kratzen.|Şimdiye kadar sadece kaşıyınca kanıyorlar.|So far only when scratched.","negative"],
    ["psychosocial","Wie stark ist der Juckreiz und wie geht es Ihnen damit?|Kaşıntı ne kadar şiddetli, sizi nasıl etkiliyor?|How severe is the itch and how are you coping?","8 von 10. Ich bin müde und ziehe mich zurück.|10 üzerinden 8. Yorgunum ve içime kapandım.|8 out of 10. I'm exhausted and withdrawing.","positive"],
    ["contacts","Kratzt sich zu Hause noch jemand?|Evde başka kaşınan var mı?|Anyone else scratching at home?","Meine Frau nicht.|Eşimde yok.|My wife isn't.","negative"]
  ],
  exam: [
    ["distribution","Streckseiten und Rücken vergleichen|Ekstansörleri sırtla kıyaslamak|Compare extensors and back","positive","Symmetrische derbe hyperkeratotische Knoten mit Kratzkrusten, Rückenmitte ausgespart.|Simetrik sert hiperkeratotik nodüller ve kaşıma krutları, sırt ortası korunmuş.|Symmetric firm hyperkeratotic nodules with scratch crusts, mid back spared."],
    ["surface","Einzelherde auf Ausreißer prüfen|Tek tek farklı odak aramak|Look for an outlier","negative","Heute kein solitär ulzerierter Herd, keine Eiterung.|Bugün tek başına ülserli odak veya irin yok.|No isolated ulcerated lesion or purulence today."],
    ["mucosa","Mund und Nägel prüfen|Ağız ve tırnakları incelemek|Check mouth and nails","negative","Keine weißen Netzzeichnungen oder Nageldystrophie.|Beyaz ağ görünümü veya tırnak distrofisi yok.|No white reticulation or nail dystrophy."]
  ],
  tests: [
    ["later","Pruritusbasislabor|Temel pruritus tetkikleri|Baseline itch screen","negative","Blutbild, Ferritin, Entzündungswerte, Nierenwerte, Leberprofil, LDH, TSH und Glukose unauffällig.|Kan sayımı, ferritin, inflamasyon testleri, böbrek ve karaciğer testleri, LDH, TSH ve glukoz normal.|Count, ferritin, inflammatory markers, renal and liver tests, LDH, TSH and glucose unremarkable.","supported","Mitursachen gezielt suchen, Verlauf weiter beachten.|Eşlik eden nedenleri araştırın ve seyri izleyin.|Look for contributors and keep reviewing progress."],
    ["none","Routinemäßige Abstriche aller Knoten|Her nodülden rutin sürüntü|Routine swabs of all nodules","unavailable","Kein gezielter Abstrich.|Hedefli sürüntü yok.|No targeted swab.","unnecessary","Kratzkrusten allein zeigen keine bakterielle Infektion.|Kaşıma krutu tek başına bakteriyel enfeksiyon göstermez.|Scratch crusts alone do not indicate bacterial infection."]
  ],
  dx: [
    ["supported","Chronische noduläre Prurigo|Kronik nodüler prurigo|Chronic nodular prurigo","Anhaltender Juckreiz, wiederholtes Kratzen und multiple Knoten passen zu Prurigo nodularis.|Sürekli kaşıntı, tekrarlayan kaşıma ve çok sayıda nodül prurigo nodülarise uyar.|Persistent itch, repeated scratching and multiple nodules suggest prurigo nodularis."],
    ["conditional","Hypertropher Lichen planus|Hipertrofik liken planus|Hypertrophic lichen planus","Juckende Schienbeinherde passen. Bei atypischen Plaques histologisch abgrenzen.|Kaşıntılı pretibial odaklar uyar. Atipik plaklarda histolojiyle ayırın.|Itchy shin lesions fit. Distinguish atypical plaques histologically."],
    ["incomplete","Wiederholte bakterielle Follikulitis|Tekrarlayan bakteriyel folikülit|Recurrent bacterial folliculitis","Krusten täuschen, follikuläre Pusteln fehlen.|Krutlar yanıltır, foliküler püstül yok.|Crusts mislead, follicular pustules are absent."]
  ],
  planPrompt: "Wie beginnen Sie gemeinsam?|Birlikte nasıl başlarsınız?|How will you start together?",
  plan: [
    ["supported","Lokal behandeln, Ursachen und Belastung erfassen|Lokal tedavi, neden ve yük değerlendirmesi|Treat locally, assess causes and burden","Topische Steroide sind lokal die erste Wahl, auf Knoten auch unter Okklusion. Hautpflege, Ursachensuche, Schlafprotokoll und psychosoziale Hilfe gehören dazu.|Lokal tedavide ilk seçenek topikal steroidlerdir, nodüllerde oklüzyon altında da kullanılabilir. Cilt bakımı, neden araştırması, uyku günlüğü ve psikososyal destek buna eklenir.|Topical steroids are the first local choice, on nodules also under occlusion. Skin care, a search for causes, a sleep diary and psychosocial support belong with them."],
    ["alternative","Mit Lokaltherapie früh an Juckreizambulanz anbinden|Lokal tedaviyle birlikte erken kaşıntı kliniği desteği|Start local care and involve an itch clinic early","Bei starker Belastung ist frühe Mitbetreuung sinnvoll.|Ağır yükte erken ortak izlem yararlı.|Early shared care helps with severe burden."],
    ["incomplete","Zunächst allein Kratzvermeidung einüben|Önce yalnız kaşımamayı çalışmak|Start with scratch avoidance training alone","Verhaltenstraining kann ergänzen, die Entzündung bleibt.|Davranış eğitimi destekler, inflamasyon sürer.|Behavioural work can help but leaves inflammation."],
    ["incomplete","Nur die dicksten Knoten abtragen lassen|Yalnız en kalın nodülleri aldırmak|Remove only the thickest nodules","Lokale Entfernung unterbricht den generalisierten Juckreiz nicht.|Lokal çıkarma yaygın kaşıntıyı kesmez.|Local removal does not address widespread itch."]
  ],
  counselPrompt: "Er fragt, ob die Haut sein eigenes Verschulden ist. Was nehmen Sie ins Gespräch auf?|Bunun kendi suçu olup olmadığını soruyor. Neyi ele alırsınız?|He asks whether this is his fault. What will you address?",
  counsel: [
    ["supported","Juckreizkreislauf erklären und ein Schlafziel vereinbaren|Kaşıntı döngüsünü anlatıp uyku hedefi belirlemek|Explain the itch cycle and agree on a sleep goal","Kratzen lindert kurz und kann den Reiz verstärken. Erholsamerer Schlaf ist ein relevantes Ziel.|Kaşıma kısa süre rahatlatıp kaşıntıyı artırabilir. Dinlendirici uyku anlamlı bir hedeftir.|Scratching gives brief relief and may amplify itch. Restful sleep is a meaningful goal."],
    ["alternative","Belastung anerkennen und gemeinsam einen Symptomverlauf führen|Yaşadığı güçlüğü kabul edip belirtileri birlikte izlemek|Acknowledge distress and track symptom changes together","Juckreizstärke und Alltagseinschränkungen ergänzen den Hautbefund.|Kaşıntı şiddeti ve günlük kısıtlılıklar deri bulgularını tamamlar.|Itch intensity and daily limitations complement skin findings."],
    ["incomplete","Die Zahl der Knoten als einziges Therapieziel wählen|Tek tedavi hedefi olarak nodül sayısını seçmek|Choose nodule count as the sole treatment goal","Die Zahl bildet Schlaf und Leidensdruck schlecht ab.|Sayı uyku ve sıkıntıyı iyi yansıtmaz.|Counts capture sleep and distress poorly."],
    ["incomplete","Erst nach besserer Kratzkontrolle Unterstützung anbieten|Ancak kaşıma kontrolü düzelince destek sunmak|Offer support once scratching is better controlled","Unterstützung ist schon jetzt Teil der Behandlung.|Destek şimdiden tedavinin parçasıdır.|Support is part of treatment from the outset."]
  ],
  when: "Nach 14 Tagen|14 gün sonra|After 14 days",
  review: "Er schläft etwas besser. Ein Unterarmknoten wächst rasch und blutet spontan.|Biraz daha iyi uyuyor. Ön kolda bir nodül hızla büyüyor ve kendiliğinden kanıyor.|He sleeps a little better. One forearm nodule grows fast and bleeds spontaneously.",
  rescue: "Er schläft weiter schlecht. Ein Unterarmknoten wächst rasch und blutet spontan.|Hâlâ kötü uyuyor. Ön kolda bir nodül hızla büyüyor ve kendiliğinden kanıyor.|Sleep remains poor. One forearm nodule grows fast and bleeds spontaneously.",
  returnPrompt: "Was ändert der einzelne Knoten?|Tek nodül neyi değiştirir?|How does the single nodule change the plan?",
  follow: [
    ["supported","Ausreißer zeitnah histologisch klären|Farklı nodülü gecikmeden histolojik incelemek|Promptly sample the outlier for histology","Den Knoten separat auf einen keratinozytären Tumor prüfen und die Juckreizbehandlung weiterführen.|Nodülü keratinositik tümör açısından ayrı araştırın ve kaşıntı tedavisini sürdürün.|Assess separately for a keratinocyte tumour and continue itch care."],
    ["incomplete","Gesamte Therapie wegen eines Herdes eskalieren|Tek odak nedeniyle tüm tedaviyi artırmak|Escalate overall treatment based on one site","Ein Ausreißer misst nicht den gesamten Verlauf.|Tek aykırı odak tüm seyri göstermez.|One outlier cannot measure overall progress."],
    ["unsafe","Blutenden Knoten direkt kryotherapeutisch behandeln|Kanayan nodülü doğrudan kriyoterapiyle tedavi etmek|Freeze the bleeding nodule immediately","Vor Destruktion Gewebe sichern.|Destrüksiyon öncesi doku alın.|Obtain tissue before destruction."],
    ["unsafe","Kratzschutz bis zur nächsten Routinekontrolle verstärken|Rutin kontrole kadar kaşıma korumasını artırmak|Increase protective dressings until routine review","Spontanblutung unterscheidet sich von Kratztrauma.|Kendiliğinden kanama kaşıma travmasından farklıdır.|Spontaneous bleeding differs from scratch trauma."]
  ],
  objective: "Symptome und Einzelherde getrennt verfolgen|Belirtileri ve tekil lezyonları ayrı izlemek|Track symptoms and individual lesions separately",
  clue: "Juckreiz ging den Knoten voraus und beeinträchtigt Schlaf und Teilhabe.|Kaşıntı nodüllerden önce başladı, uykuyu ve sosyal hayatı etkiliyor.|Itch preceded the nodules and disrupts sleep and participation.",
  safety: "Rasches Einzelwachstum oder spontane Blutung erfordern Neubewertung.|Tek odakta hızlı büyüme veya kendiliğinden kanama yeniden değerlendirme gerektirir.|Rapid focal growth or spontaneous bleeding needs reassessment.",
  takeaway: "Ein einzelner Knoten kann eine andere Diagnose haben.|Her nodülü aynı tanıya bağlamayın.|One nodule may have a different diagnosis.",
  changes: "Reicht die Lokaltherapie nicht, nennt die Leitlinie Dupilumab oder Nemolizumab als systemische erste Wahl. Beide sind für Erwachsene mit mittelschwerer bis schwerer nodulärer Prurigo zugelassen. UV-Phototherapie ist eine weitere Möglichkeit.|Lokal tedavi yetmezse kılavuz sistemik ilk seçenek olarak dupilumab veya nemolizumabı sayar. İkisi de orta ve ağır nodüler prurigolu erişkinlerde ruhsatlıdır. UV fototerapisi bir başka olanaktır.|If local treatment is not enough, the guideline names dupilumab or nemolizumab as the systemic first choice. Both are licensed for adults with moderate to severe nodular prurigo. UV phototherapy is a further option.",
  reconsider: "Haben Sie die Erschöpfung ebenso ernst genommen wie die Knoten?|Tükenmişliği nodüller kadar ciddiye aldınız mı?|Did you take exhaustion as seriously as the nodules?",
  detail: "Die Aussparung schwer erreichbarer Areale stützt einen Kratzanteil, keine rein psychische Ursache.|Ulaşılması güç alanların korunması kaşımanın katkısını destekler, salt psikolojik nedeni göstermez.|Sparing inaccessible areas supports scratching as a contributor, not a purely psychological cause.",
  gap: "Welche regionale Unterstützung gibt es bei Schlafverlust?|Uyku kaybında hangi yerel destekler var?|What local help is available for sleep loss?"
})
