// Original, fictional pattern comparisons and recall prompts. The older AFP
// reviews are used only for morphology, mechanisms and differential diagnosis.
import { topics } from './curriculum.mjs';
const afp = (title, path) => ({ title: 'Am Fam Physician · ' + title,
  url: 'https://www.aafp.org/pubs/afp/issues/' + path + '.html', date: path.slice(0,4) });
const cdc = (title, path, date) => ({ title: 'CDC · ' + title,
  url: 'https://www.cdc.gov/' + path + '.html', date });
export const sources = {
  msdVers: {title:'MSD Manual Professional · Tinea Versicolor',url:'https://www.msdmanuals.com/professional/dermatologic-disorders/fungal-skin-infections/tinea-versicolor', date:'2026-12-29'},
  afpRash: afp('The Generalized Rash: Part I. Differential Diagnosis', '2010/0315/p726'),
  afpHair: afp('Hair Loss: Common Causes and Treatment', '2017/0915/p371'),
  afpNail: afp('Evaluation of Nail Abnormalities', '2012/0415/p779'),
  afpTinea: afp('Diagnosis and Management of Tinea Infections', '2014/1115/p702'),
  cdcZoster: cdc('Clinical Features of Shingles', 'shingles/hcp/clinical-signs/index', '2024-05-10'),
  cdcImpetigo: cdc('Clinical Guidance for Group A Streptococcal Impetigo', 'group-a-strep/hcp/clinical-guidance/impetigo', '2025-08-05'),
  cdcLyme: cdc('Signs and Symptoms of Untreated Lyme Disease', 'lyme/signs-symptoms/index', '2026-12-10'),
  cdcScabies: cdc('Symptoms of Scabies', 'scabies/signs-symptoms/index', '2024-01-12'),
  cdcScarlet: cdc('Clinical Guidance for Scarlet Fever', 'group-a-strep/hcp/clinical-guidance/scarlet-fever', '2026-02-20'),
  cdcMeasles: cdc('Clinical Overview of Measles', 'measles/hcp/clinical-overview/index', '2026-11-20'),
  cdcVaricella: cdc('Clinical Features of Chickenpox', 'chickenpox/hcp/clinical-signs/index', '2024-06-05')
};
export const items = [];
const labels = new Map(topics.map(t => [t.id, t.name]));
const triple = s => s.split('|');
function add(topic, skill, source, level, question, answer, reason, options) {
  const item = { id: 'pattern-' + topic + '-' + skill, topic, skill, level,
    source, version: 1, reviewStatus: 'clinician review required', fictional: true,
    q: triple(question), a: answer, why: triple(reason) };
  if (options) item.options = options;
  items.push(item);
}
function compare(source, key, choices, stem, contrast, level = 2) {
  const options = choices.split(' ').map(id => labels.get(id));
  const prompt = ['Was passt am ehesten?', 'En olası tanı nedir?', 'Which diagnosis fits best?'];
  add(key, 'dd', source, level, triple(stem).map((s,i) => s + ' ' + prompt[i]).join('|'),
    labels.get(key), contrast, options);
}
function recall(key, skill, source, q, a, why, level = 2) {
  add(key, skill, source, level, q, triple(a), why);
}

// Tables 1–3. Options compare observable features, without inferring a
// definitive diagnosis or claiming that the vignettes describe real images.
compare('afpRash','lp','pso lp pr',
  'Juckende violette Papeln mit flacher Oberfläche am Handgelenk, weißes Netz auf der Wangenschleimhaut.|El bileğinde kaşıntılı, mor, düz tepeli papüller ve yanak mukozasında beyaz ağsı çizgiler var.|Itchy flat-topped purple wrist papules and a white lace-like pattern inside the cheeks.',
  'Wickham-Streifen stützen den Verdacht. Für Psoriasis wären silbrige Schuppen, für Röschenflechte ovale Stammherde typischer.|Wickham çizgileri tanıyı destekler. Psoriaziste gümüşî skuamlar, pitriyazis rozeada gövdede oval lezyonlar beklenir.|Wickham striae support this choice. Silvery scale suggests psoriasis and oval trunk lesions favour pityriasis rosea.',1);
compare('afpRash','pr','tinea pso pr',
  'Erst ein einzelner großer Schuppenherd, dann viele kleinere ovale Herde entlang der Spaltlinien am Rücken.|Önce tek büyük skuamlı plak, ardından sırtta deri çizgileri boyunca küçük oval lezyonlar gelişiyor.|A single large scaly patch precedes multiple smaller ovals following cleavage lines on the back.',
  'Primärmedaillon und Verteilung sind wegweisend. Tinea zeigt eher randbetonte Ringe, Psoriasis dickere Plaques.|Öncü plak ve dağılım ayırt ettirir. Tineada kenarı belirgin halkalar, psoriaziste kalın plaklar ön plandadır.|The herald patch and distribution are key. Tinea tends to form rings with prominent edges and psoriasis thicker plaques.',1);
compare('afpRash','em','em urt lp',
  'Symmetrisch an Hand- und Fußrücken entstehen aus dunklen Papeln typische Kokarden.|El ve ayak sırtlarında simetrik koyu papüller tipik hedef lezyonlara dönüşüyor.|Dusky papules evolve into classic targets symmetrically on the backs of hands and feet.',
  'Akral betonte Kokarden unterscheiden sich von flüchtigen Quaddeln und planen polygonalen Papeln des Lichen ruber.|Akral hedef lezyonlar, geçici ürtiker plaklarından ve liken planusun yassı poligonal papüllerinden ayrılır.|Acral targets differ from transient wheals and the flat polygonal papules of lichen planus.',1);
compare('afpRash','scab','fol contact scab',
  'Heftiger Juckreiz, Papeln zwischen den Fingern und feine gewundene Gänge am Handgelenk.|Şiddetli kaşıntı, parmak aralarında papüller ve el bileğinde ince kıvrımlı tüneller var.|Severe itching, papules in finger webs and fine winding burrows at the wrists.',
  'Gänge sind ein starker Hinweis. Follikulitis ist haarzentriert, ein Kontaktekzem folgt oft der Kontaktfläche.|Tüneller uyuzu düşündürür. Folikülit kıl merkezlidir, kontakt dermatit genellikle temas alanını izler.|Burrows are a strong clue. Folliculitis centres on hairs and contact dermatitis often follows the contact area.',1);
compare('afpRash','contact','contact scab dh',
  'Ein scharf rechteckiges, nässendes Bläschenfeld deckt sich genau mit dem aufgeklebten Pflaster.|Dikdörtgen biçimli sızıntılı veziküller tam olarak flaster alanına uyuyor.|A sharply rectangular field of weeping vesicles exactly matches an adhesive dressing.',
  'Der Abdruck spricht für Kontakt. Skabies zeigt eher Gänge, Duhring symmetrische Streckseitenherde. Der Auslöser bleibt zu klären.|Şekil teması düşündürür. Uyuzda tüneller, Duhring hastalığında simetrik ekstansör tutulum beklenir. Etken henüz belli değildir.|The outline suggests contact. Look for burrows in scabies and symmetric extensor lesions in dermatitis herpetiformis. The trigger is still unknown.');
compare('afpRash','seb','pso seb tinea',
  'Fettige Schuppen betreffen gleichzeitig Brauen, Nasolabialfalten und retroaurikuläre Haut.|Kaşlarda, nazolabial oluklarda ve kulak arkasında eş zamanlı yağlı skuamlar var.|Greasy scale simultaneously affects the eyebrows, nasolabial folds and skin behind the ears.',
  'Die Verteilung ergänzt die Schuppenqualität. Silbrige Plaques sprächen für Psoriasis, Ringe mit zentraler Abblassung für Tinea.|Dağılım ve skuam tipi birlikte anlamlıdır. Gümüşî plaklar psoriazisi, ortası açılan halkalar tineayı düşündürür.|Distribution complements scale texture. Silvery plaques favour psoriasis, rings with central clearing favour tinea.',1);
compare('afpRash','dh','dh scab bp',
  'Gruppierte, stark zerkratzte Bläschen symmetrisch an Ellenbogen und Gesäß bei bekannter Zöliakie.|Çölyak hastasında dirseklerde ve kalçalarda simetrik gruplar hâlinde ekskoriye veziküller var.|Grouped, excoriated vesicles symmetrically affect elbows and buttocks in someone with coeliac disease.',
  'Streckseiten und Zöliakie passen zusammen. Gänge würden Skabies, großflächige Blasen an Beugeseiten eher Pemphigoid stützen.|Ekstansör dağılım ve çölyak uyumludur. Tüneller uyuzu, fleksural bölgelerde yaygın büller pemfigoidi destekler.|Extensor distribution and coeliac disease fit together. Burrows suggest scabies and widespread flexural bullae favour pemphigoid.');
compare('afpRash','urt','lp em urt',
  'Erhabene ödematöse Herde wechseln rasch Größe und Form, zentral blass, mit rotem Hof.|Orta kısmı soluk, çevresi kırmızı ödemli kabarıklıkların şekli ve boyutu hızla değişiyor.|Raised oedematous lesions with pale centres and red halos rapidly change shape and size.',
  'Flüchtige Quaddeln unterscheiden sich von den planen Papeln des Lichen ruber und den sich entwickelnden Kokarden des Erythema multiforme.|Geçici kabarıklıklar liken planusun yassı papüllerinden ve eritema multiformenin hedef lezyonlarından ayrılır.|Transient wheals differ from flat lichen planus papules and the evolving targets of erythema multiforme.',1);
compare('afpRash','ctcl','num ctcl pso',
  'Ein vermeintliches Ekzem bleibt therapieresistent. Unscharfe Plaques zeigen Atrophie, Pigmentwechsel und Teleangiektasien.|Egzama sanılan lezyonlar tedaviye dirençli. Sınırları belirsiz plaklarda atrofi, pigment değişimi ve telenjiektazi var.|Presumed eczema persists despite treatment. Ill-defined plaques show atrophy, mottled pigment and telangiectasia.',
  'Poikilodermie lenkt den Verdacht auf Mycosis fungoides. Scharf begrenzte Münzherde oder dicke silbrige Plaques wären andere Muster. Eine Biopsie kann klären.|Poikiloderma mikozis fungoidesi düşündürür. Keskin sınırlı madeni para biçimli lezyonlar veya kalın gümüşî plaklar farklı örüntülerdir. Biyopsi yardımcı olabilir.|Poikiloderma raises suspicion of mycosis fungoides. Sharply defined coin lesions or thick silvery plaques suggest other patterns. Biopsy can help clarify.',3);
compare('afpRash','kp','fol kp acne',
  'Raue, winzige follikuläre Papeln sitzen beidseits außen an den Oberarmen. Komedonen und Pusteln fehlen.|Her iki üst kolun dış yüzünde küçük pürtüklü foliküler papüller var. Komedon ve püstül yok.|Tiny rough follicular papules affect both outer upper arms. No comedones or pustules are seen.',
  'Die tastbare Rauigkeit an den Oberarmen passt. Komedonen würden Akne stützen, haarzentrierte Pusteln Follikulitis.|Kol dış yüzündeki pürtükler tipiktir. Komedonlar akneyi, kıl merkezli püstüller foliküliti destekler.|The palpable roughness at this site is typical. Comedones would support acne and follicular pustules would favour folliculitis.');
compare('afpRash','fol','fol var scab',
  'Mehrere gleichartige Pusteln am behaarten Oberschenkel. Zentral tritt jeweils ein Haar aus.|Uylukta birbirine benzeyen çok sayıda püstülün her birinin ortasından bir kıl çıkıyor.|Multiple similar pustules on the thigh each have a hair emerging from the centre.',
  'Der Follikelbezug ist entscheidend. Varizellen zeigen verschiedene Stadien nebeneinander, Skabies kann Gänge bilden. Der Erreger ist damit nicht bestimmt.|Folikül ilişkisi belirleyicidir. Suçiçeğinde farklı evreler bir aradadır, uyuzda tünel olabilir. Etken bu bulguyla belirlenemez.|Follicular localisation is key. Chickenpox shows mixed stages and scabies may produce burrows. The organism remains unknown.',1);
compare('afpRash','prp','pso lp prp',
  'Ein vermeintlicher Psoriasisschub zeigt orange-rote Follikelpapeln und ausgesparte Hautinseln im Erythem.|Psoriazis alevlenmesi sanılan tabloda turuncu-kırmızı foliküler papüller ve eritem içinde sağlam deri adaları var.|Presumed psoriasis shows orange-red follicular papules and islands of spared skin in the erythema.',
  'Die Kombination der Aussparungen mit follikulären Papeln ist typisch. Silbrige Schuppen bzw. violette plane Papeln würden die Alternativen stützen.|Sağlam adalar ile foliküler papüllerin birlikteliği tipiktir. Diğer seçeneklerde gümüşî skuamlar veya mor yassı papüller beklenir.|Sparing combined with follicular papules is characteristic. Silvery scale or purple flat papules would favour the alternatives.',3);
compare('afpRash','fifth','meas fifth sixth',
  'Leuchtend rote Wangen bei freiem Nasenrücken, danach girlandenförmiges Exanthem an Armen und Beinen.|Burun sırtını tutmayan parlak kırmızı yanakları kol ve bacaklarda ağsı döküntü izliyor.|Bright red cheeks spare the nasal bridge and are followed by a lacy rash on the limbs.',
  'Das Netz ist typisch. Bei Masern helfen Koplik-Flecken, beim Dreitagefieber der Ausschlag nach Entfieberung.|Ağsı görünüm tipiktir. Kızamıkta Koplik lekeleri, altıncı hastalıkta ateşin düşmesiyle beliren döküntü yol gösterir.|The lacy pattern is characteristic. Koplik spots suggest measles and a rash at defervescence suggests roseola.',1);
compare('afpRash','sixth','sixth scar var',
  'Beim Kleinkind fällt das hohe Fieber abrupt ab. Erst jetzt erscheinen feine rosa Flecken am Rumpf.|Küçük çocukta yüksek ateş aniden düştüğünde gövdede ince pembe maküller beliriyor.|A toddler’s high fever breaks abruptly just as small pink spots appear on the trunk.',
  'Der zeitliche Ablauf ist typisch. Scharlach wirkt sandpapierartig, Varizellen zeigen oft Bläschen neben Krusten.|Zamanlama tipiktir. Kızılda zımpara hissi, suçiçeğinde kabuklarla birlikte veziküller beklenir.|Timing is characteristic. Scarlet fever feels rough and chickenpox often shows vesicles alongside crusts.',1);
compare('afpRash','sweet','urt prp sweet',
  'Druckschmerzhafte rote Papeln an Handrücken, Hals und Armen werden zu schmerzhaften Plaques. Fieber kommt hinzu.|El sırtları, boyun ve kollarda dokunmakla hassas kırmızı papüller ağrılı plaklara dönüşüyor. Ateş ekleniyor.|Tender red papules on dorsal hands, neck and arms become painful plaques accompanied by fever.',
  'An eine febrile neutrophile Dermatose denken und histologisch prüfen. Flüchtige Quaddeln oder orange Follikelpapeln passen schlechter.|Febril nötrofilik dermatoz düşünülüp histolojiyle değerlendirilir. Geçici kabarıklıklar veya turuncu foliküler papüller daha az uyumludur.|Consider a febrile neutrophilic dermatosis and correlate with histology. Transient wheals and orange follicular papules fit less well.',3);
compare('afpRash','ssss','scar ssss var',
  'Schmerzhaftes Erythem in den Beugen eines Kleinkindes, dann große schlaffe Blasen. Die Epidermis lässt sich verschieben.|Küçük çocukta kıvrımlarda ağrılı eritemi büyük gevşek büller izliyor. Epidermis kaydırılabiliyor.|Painful flexural erythema in a toddler progresses to large flaccid bullae with epidermal shearing.',
  'Das positive Nikolsky-Zeichen und schlaffe Blasen passen besser als ein raues Scharlachexanthem oder die gemischten Stadien bei Varizellen. Das Zeichen allein ist unspezifisch.|Pozitif Nikolsky bulgusu ve gevşek büller, pürtüklü kızıl döküntüsünden veya suçiçeğinin farklı evrelerinden daha uyumludur. Bulgu tek başına özgül değildir.|A positive Nikolsky sign with flaccid bullae fits better than a rough scarlet fever rash or mixed stages of chickenpox. The sign alone lacks specificity.',2);
compare('afpRash','tss','tss scar meas',
  'Postoperativ Fieber, Hypotonie, Diarrhö und diffuses sonnenbrandartiges Erythem, später palmoplantare Schuppung.|Ameliyat sonrası ateş, hipotansiyon, ishal ve güneş yanığına benzer yaygın eritemi avuç ve tabanlarda soyulma izliyor.|After surgery, fever, hypotension, diarrhoea and sunburn-like erythema precede peeling of palms and soles.',
  'Kreislaufbeteiligung und Verlauf sind wegweisend. Bei Scharlach helfen Pastia-Linien, bei Masern Koplik-Flecken.|Dolaşım tutulumu ve seyir yol gösterir. Kızılda Pastia çizgileri, kızamıkta Koplik lekeleri ayırt ettirir.|Circulatory involvement and evolution are key. Pastia lines favour scarlet fever and Koplik spots favour measles.');
compare('afpTinea','num','tinea pr num',
  'Münzförmige Plaques sind flächig beschuppt. Weder zentraler Rückgang noch eine zeitlich vorausgehende Einzelplaque.|Madeni para biçimli plakların tüm yüzeyi skuamlı. Ortada açılma veya öncü tek plak yok.|Coin-shaped plaques are uniformly scaly with neither central clearing nor a preceding solitary patch.',
  'Flächige Schuppung stützt ein Ekzem. Ein aktiver Rand spräche für Tinea, ein Primärmedaillon für Pityriasis rosea.|Yaygın skuam egzamayı destekler. Aktif kenar tineayı, öncü plak pitriyazis rozeayı düşündürür.|Confluent scale favours eczema. An active edge suggests tinea and a herald patch suggests pityriasis rosea.');
compare('afpTinea','tinea','tinea num em',
  'Juckender Ring mit aktivem schuppendem Rand und zentraler Abblassung am Bauch.|Karında ortası açılmış, aktif skuamlı kenarı olan kaşıntılı halka var.|An itchy ring on the abdomen has central clearing and an active scaly edge.',
  'Randschuppung stützt eine Dermatophytose. Nummuläres Ekzem schuppt eher flächig, Kokarden beim Erythema multiforme meist gar nicht.|Kenarda skuam dermatofitozu destekler. Nümüler egzama genelde tüm yüzeyde skuamlıdır, eritema multiforme hedefleri çoğunlukla skuamsızdır.|Peripheral scale favours dermatophytosis. Nummular eczema scales more diffusely and erythema multiforme targets usually lack scale.',1);
compare('afpTinea','crur','cand crur erythr',
  'Schuppender aktiver Rand an den Oberschenkelinnenseiten, Skrotum ausgespart, keine Satelliten.|Uyluk içlerinde aktif skuamlı kenar var. Skrotum korunmuş, uydu lezyon yok.|A scaly active margin affects the inner thighs, sparing the scrotum, without satellites.',
  'Skrotale Aussparung stützt Tinea. Candida befällt oft das Skrotum, Erythrasma zeigt keinen aktiven Rand.|Skrotumun korunması tineayı destekler. Candida sıkça skrotumu tutar, eritrazmada aktif kenar beklenmez.|Scrotal sparing supports tinea. Candida often involves the scrotum and erythrasma lacks an active border.');
compare('afpTinea','erythr','crur cand erythr',
  'Rotbraune Leistenflecken ohne aktiven Rand fluoreszieren korallenrot unter Wood-Licht.|Kasıkta aktif kenarı olmayan kırmızı kahverengi lekeler Wood ışığında mercan kırmızısı floresans gösteriyor.|Red-brown groin patches lacking an active edge fluoresce coral red under a Wood lamp.',
  'Die Fluoreszenz spricht für Corynebacterium minutissimum. Tinea zeigt eher aktive Ränder, Candida Satelliten.|Floresans Corynebacterium minutissimum lehinedir. Tineada aktif kenar, Candida enfeksiyonunda uydu lezyonlar daha tipiktir.|Fluorescence suggests Corynebacterium minutissimum. Active borders favour tinea and satellites favour Candida.');
compare('afpTinea','cand','erythr cand crur',
  'Ein kräftig rotes, gleichmäßiges Leistenerythem erfasst das Skrotum und zeigt kleine Satellitenherde.|Homojen, parlak kırmızı kasık eritemi skrotumu tutuyor ve küçük uydu lezyonlar var.|Uniform vivid groin erythema extends onto the scrotum with small satellite lesions.',
  'Satelliten stützen Candida. Erythrasma ist eher rotbraun, Tinea cruris spart das Skrotum häufig aus.|Uydu lezyonlar Candida lehinedir. Eritrazma daha çok kırmızı kahverengidir, tinea kruris genelde skrotumu korur.|Satellites support Candida. Erythrasma tends to be red-brown and tinea cruris often spares the scrotum.');
compare('afpTinea','cap','cap aa seb',
  'Herdweiser Haarverlust mit Schuppung und tastbaren okzipitalen Lymphknoten.|Skuamlı bölgesel saç kaybına ele gelen oksipital lenf nodları eşlik ediyor.|Patchy hair loss with scaling and palpable occipital nodes.',
  'Schuppen sprechen gegen typische Alopecia areata. Beim seborrhoischen Ekzem sind Haarverlust und Lymphadenopathie ungewöhnlich.|Skuam tipik alopesi areata ile bağdaşmaz. Seboreik dermatitte saç kaybı ve lenfadenopati olağandışıdır.|Scale argues against typical alopecia areata. Hair loss and lymphadenopathy are unusual in seborrhoeic dermatitis.');
compare('afpTinea','ttm','aa cap ttm',
  'Unregelmäßige kahle Areale ohne Schuppen mit verschieden langen Haarresten. Auch Brauen und Wimpern sind betroffen.|Skuamsız düzensiz alopesi alanlarında farklı uzunlukta saçlar var. Kaşlar ve kirpikler de etkilenmiş.|Irregular patches without scale contain hairs of varying lengths. Eyebrows and lashes are also affected.',
  'Die Längenvariation ist ein Hinweis. Ausrufezeichenhaare stützen Alopecia areata, Schuppung eher Tinea. Der Befund beweist kein Verhalten.|Uzunluk farkı ipucudur. Ünlem saçlar alopesi areatayı, skuam tineayı destekler. Bulgular davranışı kanıtlamaz.|Unequal lengths are a clue. Exclamation hairs favour alopecia areata and scale favours tinea. Appearance alone cannot prove a behaviour.');
compare('afpTinea','aa','ttm aa cap',
  'Ein glatter kahler Herd ohne Schuppung zeigt randständig Ausrufezeichenhaare und zusätzlich finden sich Tüpfelnägel.|Düzgün, skuamsız alopesi alanının kenarında ünlem saçlar ve tırnaklarda çukurcuklar var.|A smooth non-scaly patch of alopecia has exclamation hairs at its edge. Nails show pitting.',
  'Diese Kombination stützt Alopecia areata. Verschiedene Bruchhöhen deuten eher auf Trichotillomanie, Schuppen auf Tinea.|Bu birliktelik alopesi areatayı destekler. Farklı düzeylerde kırıklar trikotillomaniyi, skuam tineayı düşündürür.|This combination supports alopecia areata. Uneven breakage suggests trichotillomania and scale suggests tinea.',1);
compare('afpHair','aga','aga ae te',
  'Über Jahre zunehmende frontotemporale Lichtung und Ausdünnung am Wirbel wie beim Vater.|Babada olduğu gibi yıllar içinde şakak ve tepe bölgesinde seyrelme gelişiyor.|Gradual frontotemporal and vertex thinning over years mirrors the father’s pattern.',
  'Der familiäre Musterverlust ist typisch. Beide Effluvien fallen eher durch plötzliches diffuses Ausfallen auf.|Ailevi dağılım tipiktir. Her iki effluviyum genellikle ani ve yaygın dökülmeyle fark edilir.|Familial patterned loss is typical. Both effluvia tend to present as abrupt diffuse shedding.',1);
compare('afpHair','te','ae aga te',
  'Mehrere Monate nach einem schweren fieberhaften Infekt gehen beim Duschen plötzlich büschelweise Haare aus. Die Kopfhaut ist unauffällig.|Ağır ateşli enfeksiyondan birkaç ay sonra duşta aniden tutam tutam saç dökülüyor. Saçlı deri normal.|Months after severe febrile illness, clumps of hair suddenly come out in the shower. The scalp looks normal.',
  'Die Latenz passt zum verzögerten Ausfall nach Stress. Anagenes Effluvium tritt nach Zellschädigung rascher auf, androgenetische Alopezie verläuft schleichend.|Gecikme stres sonrası dökülmeyle uyumludur. Anajen dökülme hücre hasarından daha kısa süre sonra başlar, androgenetik alopesi yavaş ilerler.|This delay fits stress-related shedding. Anagen loss follows cell injury sooner and patterned alopecia evolves gradually.');
compare('afpHair','ae','te ae aga',
  'Kurz nach Beginn einer zytotoxischen Chemotherapie setzt rascher diffuser Haarverlust ein.|Sitotoksik kemoterapinin başlamasından kısa süre sonra hızlı, yaygın saç kaybı gelişiyor.|Rapid diffuse hair loss develops shortly after starting cytotoxic chemotherapy.',
  'Gestörte Zellteilung trifft wachsende Haare. Telogener Ausfall wäre verzögert, androgenetischer Haarverlust eher langsam progredient.|Hücre bölünmesinin bozulması büyüyen kılları etkiler. Telojen dökülme gecikir, androgenetik kayıp ise yavaş ilerler.|Impaired mitosis affects growing hairs. Telogen shedding would be delayed and androgenetic loss gradual.');

// Recall prompts use self-assessment only.
recall('par','counsel','afpNail',
  'Die Nagelfalze sind seit Monaten geschwollen und gerötet. Welche beruflichen Belastungen gezielt erfragen?|Tırnak kıvrımları aylardır şiş ve kızarık. Hangi mesleki maruziyetler sorgulanmalı?|Nail folds have been swollen and red for months. Which occupational exposures should you explore?',
  'Feuchtarbeit und Kontakt zu Reizstoffen.|Islak iş ve tahriş edici maddelerle temas.|Wet work and exposure to irritants.',
  'Auch nichtinfektiöse Faktoren können eine chronische Paronychie unterhalten.|Enfeksiyon dışı etkenler de kronik paronişinin sürmesine yol açabilir.|Noninfectious factors can sustain chronic paronychia.');
recall('club','dx','afpNail',
  'Bei Verdacht auf Trommelschlegelfinger legt man beide Zeigefingernägel Rücken an Rücken. Worauf achten?|Çomak parmak şüphesinde iki işaret tırnağı sırt sırta getirilir. Neye bakılır?|In suspected clubbing, both index nails are opposed dorsal surface to dorsal surface. What do you check?',
  'Fehlt das rautenförmige Fenster?|Eşkenar dörtgen biçimindeki boşluk kaybolmuş mu?|Is the diamond-shaped window absent?',
  'Veränderte Nagelwinkel lassen den normalen Spalt verschwinden. Das Schamroth-Zeichen klärt die Ursache nicht.|Tırnak açısının değişmesi normal aralığı kapatır. Schamroth bulgusu nedeni göstermez.|Altered nail angles close the normal gap. The Schamroth sign cannot determine the cause.');
recall('spoon','dd','afpNail',
  'Mehrere Nägel sind löffelförmig eingesunken. Welchen Mangel bedenken, selbst bei normalem Hämoglobin?|Birden çok tırnak kaşık şeklinde çökük. Hemoglobin normal olsa da hangi eksiklik düşünülmeli?|Several nails are spoon-shaped. Which deficiency should you consider even with normal haemoglobin?',
  'Eisenmangel.|Demir eksikliği.|Iron deficiency.',
  'Koilonychie kann auch ohne Anämie damit einhergehen. Trauma ist eine weitere mögliche Ursache.|Koilonişi anemi olmadan da demir eksikliğiyle ilişkili olabilir. Travma da olasıdır.|Koilonychia can accompany iron deficiency without anaemia. Trauma is another possibility.',1);
recall('nbar','path','afpNail',
  'Nach schwerer Allgemeinerkrankung haben mehrere Nägel tastbare Querfurchen. Was ist passiert?|Ağır sistemik hastalık sonrası birkaç tırnakta elle hissedilen enine oluklar var. Mekanizma nedir?|Several nails show palpable transverse grooves after severe illness. What happened?',
  'Das Nagelwachstum war vorübergehend gestört.|Tırnak büyümesi geçici olarak aksadı.|Nail growth was temporarily interrupted.',
  'Gleichzeitige Beau-Reil-Furchen passen zu einem systemischen Ereignis. Die Furche ist ein Reliefdefekt.|Eş zamanlı Beau çizgileri sistemik olayı destekler. Oluk yüzeyde gerçek bir çöküntüdür.|Simultaneous Beau lines suggest a systemic event. The groove is an actual surface depression.');
recall('nmel','red','afpNail',
  'Ein einzelner Nagel trägt ein braunes Längsband. Welche zwei Verlaufsbefunde verstärken den Melanomverdacht?|Tek tırnakta uzunlamasına kahverengi bant var. İzlemde hangi iki bulgu melanom şüphesini artırır?|One nail has a brown longitudinal band. Which two changes heighten concern for melanoma?',
  'Rasche Veränderung des Bandes und Pigmentübertritt auf den Nagelfalz.|Bandın hızla değişmesi ve pigmentin tırnak kıvrımına yayılması.|Rapid change in the band and pigment extending onto the nail fold.',
  'Auch eine zerstörte Nagelplatte ist verdächtig. Das Hutchinson-Zeichen allein beweist kein Melanom.|Tırnak plağında yıkım da şüphelidir. Hutchinson bulgusu tek başına melanomu kanıtlamaz.|Nail plate disruption is also suspicious. Hutchinson sign alone does not establish melanoma.');
recall('aa','class','afpHair',
  'Wie unterscheiden sich Alopecia totalis und Alopecia universalis hinsichtlich der Ausdehnung?|Alopesi totalis ile universalis tutulum açısından nasıl ayrılır?|How do alopecia totalis and universalis differ in extent?',
  'Totalis betrifft das gesamte Kopfhaar, universalis die gesamte Körperbehaarung einschließlich Kopfhaar.|Totaliste saçların tamamı, universaliste saçlar dahil tüm vücut kılları kaybolur.|Totalis affects all scalp hair, universalis all body hair including scalp hair.',
  'Die Begriffe beschreiben die Verteilung. Auch Brauen, Wimpern und Körperhaare untersuchen.|Terimler dağılımı tanımlar. Kaş, kirpik ve vücut kıllarını da değerlendirin.|The terms describe distribution. Examine eyebrows, lashes and body hair too.',1);
recall('aga','clinical','afpHair',
  'Welche Verteilung stützt bei langsamem Haarverlust einer Frau eine androgenetische Alopezie?|Kadında yavaş saç kaybında hangi dağılım androgenetik alopesiyi destekler?|Which distribution supports androgenetic alopecia in a woman with gradual thinning?',
  'Lichtung am Oberkopf bei häufig erhaltener frontaler Haarlinie.|Ön saç çizgisi çoğunlukla korunurken tepede seyrelme.|Vertex thinning with a frequently preserved frontal hairline.',
  'Andere Ursachen wie Eisenmangel können ähnlich aussehen. Das Muster ist ein Hinweis.|Demir eksikliği gibi nedenler benzer görünebilir. Dağılım bir ipucudur.|Other causes such as iron deficiency may mimic this pattern. Distribution is a clue.');
recall('te','path','afpHair',
  'Warum kann der Auslöser bei telogenem Effluvium längst vorbei sein, wenn der Haarverlust auffällt?|Telojen effluviyum fark edildiğinde tetikleyici olay neden çoktan geçmiş olabilir?|Why might the trigger be long past by the time telogen effluvium becomes obvious?',
  'Viele Haare wechseln gemeinsam in die Ruhephase und fallen erst später aus.|Birçok saç birlikte dinlenme evresine geçer ve daha sonra dökülür.|Many hairs enter the resting phase together and shed later.',
  'Bei der Anamnese deshalb auch die Monate vor dem Beginn berücksichtigen.|Bu nedenle öyküde dökülmeden önceki ayları da sorgulayın.|Include the months before onset when taking the history.');
recall('tinea','dx','afpTinea',
  'Eine atypische ringförmige Plaque verschlechtert sich unter Steroidcreme. Wie lässt sich ein Dermatophytenbefall prüfen?|Atipik halka biçimli plak steroidli kremle kötüleşiyor. Dermatofit nasıl araştırılır?|An atypical annular plaque worsens with steroid cream. How can you investigate dermatophyte infection?',
  'Hautschuppen im KOH-Präparat untersuchen, gegebenenfalls Pilzkultur.|Deri kazıntısını KOH ile inceleyin, gerekirse mantar kültürü yapın.|Examine skin scrapings in KOH and consider fungal culture.',
  'Tinea kann ein Ekzem imitieren. Die Verschlechterung verstärkt den Verdacht, ersetzt aber keinen Nachweis.|Tinea egzamayı taklit edebilir. Kötüleşme şüpheyi artırır ama kanıt oluşturmaz.|Tinea can mimic eczema. Deterioration raises suspicion without confirming infection.');
recall('erythr','dx','afpTinea',
  'Trotz typischer braunroter Leistenflecken fehlt die korallenrote Fluoreszenz. Welche Frage kann einen falsch negativen Befund erklären?|Tipik kahverengi kırmızı kasık lekelerinde mercan kırmızısı floresans yok. Hangi soru yalancı negatifliği açıklayabilir?|Typical red-brown groin patches lack coral fluorescence. Which question might explain a false negative result?',
  'Wurde die Haut kurz zuvor gewaschen?|Bölge kısa süre önce yıkandı mı?|Was the area washed shortly beforehand?',
  'Ein kürzliches Bad kann die Wood-Licht-Untersuchung falsch negativ ausfallen lassen.|Yakın zamanda banyo yapılması Wood incelemesinde yalancı negatifliğe yol açabilir.|Recent bathing can produce a false negative Wood lamp examination.',3);
recall('ped','dd','afpTinea',
  'Juckende Füße nach Wechsel der Schuhe. Welche Verteilung spricht eher für Tinea pedis als für ein Schuhkontaktekzem?|Ayakkabı değişiminden sonra ayaklar kaşınıyor. Hangi dağılım ayakkabı egzamasından çok tinea pedisi destekler?|Itchy feet after changing shoes. Which distribution favours tinea pedis over footwear dermatitis?',
  'Mazeration und Fissuren zwischen den Zehen.|Parmak aralarında maserasyon ve fissürler.|Maceration and fissures between the toes.',
  'Schuhkontaktekzeme folgen oft der Kontaktfläche und sparen die Zehenzwischenräume aus.|Ayakkabı egzamaları genellikle temas yüzeyini izler ve parmak aralarını korur.|Footwear dermatitis often follows contact surfaces and spares toe webs.');
recall('vers','path','afpTinea',
  'Warum führt die Bezeichnung „Tinea versicolor“ bei der Erregersuche in die Irre?|Etken araştırırken “tinea versikolor” adı neden yanıltıcı olabilir?|Why can the label “tinea versicolor” mislead when identifying the organism?',
  'Es handelt sich um Malassezia-Hefen.|Etken Malassezia mayalarıdır.|Malassezia yeasts are responsible.',
  'Die Erkrankung gehört zu den oberflächlichen Mykosen, aber nicht zu den Dermatophytosen.|Hastalık yüzeyel mikozlar arasındadır ancak dermatofitoz değildir.|This is a superficial mycosis outside the dermatophyte group.',1);
recall('lp','morph','afpRash',
  'Nach Kratzen entsteht bei Lichen ruber eine lineare Reihe typischer Papeln. Wie heißt die Reaktion, und ist sie spezifisch?|Liken planusta kaşıma sonrası çizgisel tipik papüller beliriyor. Bu tepkinin adı nedir ve özgül müdür?|A scratch in lichen planus is followed by a line of typical papules. Name the response and discuss specificity.',
  'Köbner-Phänomen, nicht spezifisch.|Köbner fenomeni, özgül değildir.|Koebner phenomenon, not specific.',
  'Auch bei Psoriasis können typische Herde an traumatisierter Haut entstehen.|Psoriaziste de travma bölgesinde tipik lezyonlar gelişebilir.|Psoriasis can also produce typical lesions at sites of injury.');
recall('dh','dx','afpRash',
  'Symmetrische juckende Streckseitenbläschen ohne Darmbeschwerden. Welche Untersuchung kann Morbus Duhring sichern?|Bağırsak yakınması olmadan ekstansör yüzlerde simetrik kaşıntılı veziküller var. Duhring hastalığını hangi inceleme doğrulayabilir?|Symmetric itchy extensor vesicles without bowel symptoms. What test can confirm dermatitis herpetiformis?',
  'Hautbiopsie für direkte Immunfluoreszenz.|Direkt immünfloresan için deri biyopsisi.|Skin biopsy for direct immunofluorescence.',
  'Eine assoziierte Zöliakie kann klinisch stumm bleiben. Fehlende Darmbeschwerden schließen die Dermatose nicht aus.|Eşlik eden çölyak sessiz olabilir. Bağırsak yakınması olmaması dermatozu dışlamaz.|Associated coeliac disease may be silent. Absence of bowel symptoms does not exclude the skin disease.');
recall('scab','counsel','cdcScabies',
  'Eine enge Kontaktperson hat noch keinen Juckreiz. Warum ist das bei Erstbefall keine Entwarnung?|Yakın temaslıda henüz kaşıntı yok. İlk enfestasyonda bu neden güvence sağlamaz?|A close contact has no itch yet. Why is this insufficient reassurance after a first infestation?',
  'Beschwerden können erst nach Wochen einsetzen. Eine Übertragung ist vorher möglich.|Belirtiler haftalar sonra başlayabilir. Öncesinde bulaş mümkündür.|Symptoms can take weeks to develop and transmission is possible earlier.',
  'Der Juckreiz beruht auf einer Reaktion auf Milben und ihre Produkte. Bei erneutem Befall tritt er oft rascher auf.|Kaşıntı akar ve ürünlerine tepkidir. Tekrar enfestasyonda genellikle daha erken gelişir.|Itch reflects a response to mites and their products. Reinfestation often causes earlier symptoms.');
recall('scab','clinical','cdcScabies',
  'Bei Skabiesverdacht im Säuglingsalter wären nur Fingerzwischenräume und Handgelenke untersucht worden. Welche zusätzlichen Regionen sind gerade für dieses Alter typisch?|Uyuz şüphesi olan bebekte sadece parmak araları ve bilekler incelenmiş. Bu yaşa özgü hangi ek bölgeler incelenmelidir?|In suspected infant scabies only finger webs and wrists were examined. Which additional sites are particularly typical at this age?',
  'Kopf, Gesicht, Hals, Handflächen und Fußsohlen.|Baş, yüz, boyun, avuç içleri ve ayak tabanları.|Head, face, neck, palms and soles.',
  'Bei sehr jungen Kindern sind diese Areale häufig mitbetroffen. Gänge können schwer erkennbar sein.|Çok küçük çocuklarda bu alanlar sık tutulur. Tüneller zor görülebilir.|These sites are often involved in very young children. Burrows can be hard to find.');
recall('zoster','clinical','cdcZoster',
  'Auf brennende Schmerzen folgen einseitige thorakale Bläschen. Welche räumliche Begrenzung stützt lokalisierten Zoster?|Yanıcı ağrı sonrası göğüste tek taraflı veziküller çıkıyor. Hangi dağılım lokalize zonayı destekler?|Unilateral chest vesicles follow burning pain. Which boundaries support localised zoster?',
  'Ein Dermatom oder zwei benachbarte Dermatome, meist ohne Mittellinienüberschreitung.|Genellikle orta hattı geçmeden bir veya komşu iki dermatom.|One or two adjacent dermatomes, usually respecting the midline.',
  'Schmerzen können dem Ausschlag im selben Areal vorausgehen. Allein sind sie unspezifisch.|Aynı bölgedeki ağrı döküntüden önce başlayabilir. Tek başına özgül değildir.|Pain may precede the rash in that area but lacks specificity alone.',1);
recall('zoster','red','cdcZoster',
  'Warum ist ein Zoster im Versorgungsgebiet des ersten Trigeminusastes besonders relevant?|Trigeminal sinirin birinci dalında zona neden özellikle önemlidir?|Why is zoster in the first trigeminal division especially concerning?',
  'Augenbeteiligung mit möglichem Sehverlust.|Görme kaybına yol açabilen göz tutulumu.|Ocular involvement with possible sight loss.',
  'Zoster ophthalmicus kann sowohl akute als auch chronische Augenfolgen haben.|Oftalmik zona akut veya kronik göz sorunlarına neden olabilir.|Herpes zoster ophthalmicus can produce acute and chronic ocular sequelae.',1);
recall('zoster','comp','cdcZoster',
  'Vier Monate nach schwerem Zoster schmerzt das abgeheilte Areal weiterhin. Welche Folge liegt nahe und wer ist besonders gefährdet?|Ağır zonadan dört ay sonra iyileşen bölgede ağrı sürüyor. Hangi komplikasyon olasıdır ve kim daha fazla risk altındadır?|Four months after severe shingles the healed site still hurts. Which complication is likely and who is at higher risk?',
  'Postzosterneuralgie, besonders in höherem Alter.|Özellikle ileri yaşta postherpetik nevralji.|Postherpetic neuralgia, especially in older adults.',
  'Ausgedehnter Ausschlag und starke Akutschmerzen erhöhen ebenfalls das Risiko.|Yaygın döküntü ve şiddetli akut ağrı da riski artırır.|Extensive rash and severe acute pain also increase risk.');
recall('imp','dx','cdcImpetigo',
  'Beweisen honiggelbe Krusten bei nichtbullöser Impetigo eine Streptokokkeninfektion?|Bülsüz impetigoda bal rengi kabuklar streptokok enfeksiyonunu kanıtlar mı?|Do honey-coloured crusts in nonbullous impetigo establish streptococcal infection?',
  'Nein. Auch Staphylococcus aureus oder eine Mischinfektion kommt infrage.|Hayır. Staphylococcus aureus veya karma enfeksiyon da olabilir.|No. Staphylococcus aureus or mixed infection is also possible.',
  'Das Aussehen trennt die Erreger nicht sicher. Bei Bedarf kann eine Exsudatkultur helfen.|Görünüm etkenleri güvenle ayıramaz. Gerekirse eksüda kültürü yardımcı olur.|Appearance cannot reliably separate these organisms. Exudate culture can help if needed.');
recall('imp','path','cdcImpetigo',
  'Welcher Erreger mit welcher Eigenschaft erklärt die bullöse Impetigo?|Büllöz impetigoyu hangi mikroorganizmanın hangi özelliği açıklar?|Which organism and property account for bullous impetigo?',
  'Toxinbildender Staphylococcus aureus.|Toksin üreten Staphylococcus aureus.|Toxin-producing Staphylococcus aureus.',
  'Die Blasenform hat eine spezifischere Ursache als die nichtbullöse Impetigo mit mehreren möglichen Erregern.|Büllöz tipin nedeni, birden çok etkeni olabilen bülsüz tipe göre daha özgüldür.|The bullous form has a more specific cause than the nonbullous form with its several possible pathogens.',1);
recall('imp','counsel','cdcImpetigo',
  'Welche praktischen Maßnahmen senken bei Impetigo das Übertragungsrisiko zu Hause?|İmpetigoda ev içinde bulaş riskini hangi pratik önlemler azaltır?|Which practical precautions reduce household spread of impetigo?',
  'Herde abdecken, Hände reinigen, Handtücher getrennt benutzen und waschen.|Lezyonları örtmek, elleri temizlemek, havluları ayrı kullanıp yıkamak.|Cover lesions, clean hands, use separate towels and wash them.',
  'Abdecken begrenzt auch die Verschleppung an andere Körperstellen.|Lezyonların örtülmesi vücudun diğer bölgelerine yayılımı da sınırlar.|Covering lesions also reduces spread to other body sites.',1);
recall('lyme','morph','cdcLyme',
  'Ein Erythem wächst Tage nach Zeckenstich langsam nach außen, bleibt aber zentral rot. Spricht das gegen Erythema migrans?|Kene ısırığından günler sonra kızarıklık yavaşça genişliyor fakat ortası kırmızı kalıyor. Bu eritema migransı dışlar mı?|Days after a tick bite a patch gradually expands but stays red centrally. Does this exclude erythema migrans?',
  'Nein, zentrale Aufhellung ist fakultativ.|Hayır, merkezde açılma şart değildir.|No, central clearing is optional.',
  'Verzögerter Beginn und Größenzunahme sind wichtige Hinweise. Die klassische Zielscheibe kann fehlen.|Gecikmeli başlangıç ve genişleme önemlidir. Klasik hedef görünümü olmayabilir.|Delayed onset and expansion are important clues. The classic bull’s-eye may be absent.',1);
recall('lyme','comp','cdcLyme',
  'Nach unbehandeltem Erythema migrans tritt eine Fazialisparese auf. Welche zwei weiteren Organsysteme können später betroffen sein?|Tedavisiz eritema migrans sonrası yüz felci gelişiyor. Daha sonra başka hangi iki sistem etkilenebilir?|Facial palsy follows untreated erythema migrans. Which two other systems may subsequently be affected?',
  'Herz und Gelenke, etwa mit Rhythmusstörung oder Kniearthritis.|Kalp ve eklemler, örneğin ritim bozukluğu veya diz artritiyle.|Heart and joints, for example with arrhythmia or knee arthritis.',
  'Eine Borreliose kann über die Haut hinaus neurologische, kardiale und artikuläre Manifestationen verursachen.|Lyme hastalığı deri dışında nörolojik, kardiyak ve eklem bulguları verebilir.|Lyme disease may extend beyond the skin to neurological, cardiac and articular manifestations.');
recall('scar','morph','cdcScarlet',
  'Bei Pharyngitis und rauem Exanthem fallen rote Streifen in den Beugen auf. Wie heißen sie und welcher Zungenbefund passt?|Farenjit ve pürtüklü döküntüde kıvrımlarda kırmızı çizgiler var. Adları nedir ve hangi dil bulgusu eşlik edebilir?|Pharyngitis and a rough rash are accompanied by red flexural streaks. Name the streaks and a compatible tongue finding.',
  'Pastia-Linien und Erdbeerzunge.|Pastia çizgileri ve çilek dili.|Pastia lines and a strawberry tongue.',
  'Das Exanthem ist in den Beugen betont. Nach Ablösung des Zungenbelags treten die Papillen deutlich hervor.|Döküntü kıvrımlarda belirginleşir. Dil kaplaması kalkınca papillalar öne çıkar.|The eruption is accentuated in creases. Papillae stand out as the tongue coating clears.');
recall('scar','dx','cdcScarlet',
  'Welcher Erreger lässt sich bei Scharlach mit Pharyngitis im Rachenabstrich suchen und wie?|Farenjitli kızılda boğaz sürüntüsünde hangi etken nasıl araştırılır?|In scarlet fever with pharyngitis, which organism can be sought on a throat swab and how?',
  'Gruppe-A-Streptokokken mittels Antigen-Schnelltest, Nukleinsäurenachweis oder Kultur.|A grubu streptokoklar hızlı antijen testi, nükleik asit testi veya kültürle.|Group A streptococci by rapid antigen test, nucleic acid testing or culture.',
  'Ein negativer Antigen-Schnelltest ist wegen der geringeren Sensitivität weniger aussagekräftig.|Duyarlılığı daha düşük olduğu için negatif hızlı antijen testinin dışlama gücü sınırlıdır.|A negative rapid antigen test is less conclusive because of lower sensitivity.');
recall('meas','clinical','cdcMeasles',
  'Fieber, Husten, Schnupfen und Konjunktivitis gehen einem makulopapulösen Exanthem voraus. Welches Enanthem stützt Masern?|Ateş, öksürük, burun akıntısı ve konjonktiviti makülopapüler döküntü izliyor. Hangi enantem kızamığı destekler?|Fever, cough, coryza and conjunctivitis precede a maculopapular rash. Which enanthem supports measles?',
  'Koplik-Flecken.|Koplik lekeleri.|Koplik spots.',
  'Die Kombination aus Prodrom und Enanthem ist richtungsweisend. Die Laborsicherung bleibt wichtig.|Prodrom ve enantem birlikteliği yol gösterir. Laboratuvar doğrulaması önemini korur.|Prodrome and enanthem together are suggestive. Laboratory confirmation remains important.',1);
recall('meas','dx','cdcMeasles',
  'Welche Proben erlauben bei Masernverdacht gleichzeitig direkten Virusnachweis und Serologie?|Kızamık şüphesinde hangi örnekler doğrudan virüs saptanmasına ve serolojiye olanak verir?|Which specimens support both direct viral detection and serology in suspected measles?',
  'Rachen- oder Nasopharyngealabstrich für RT-PCR und Serum für spezifisches IgM.|RT-PCR için boğaz veya nazofarenks sürüntüsü ve özgül IgM için serum.|Throat or nasopharyngeal swab for RT-PCR and serum for specific IgM.',
  'Die PCR weist Virus-RNA nach, die Serologie die Immunantwort.|PCR viral RNA’yı, seroloji bağışıklık yanıtını gösterir.|PCR detects viral RNA while serology detects the immune response.');
recall('var','morph','cdcVaricella',
  'Was erklärt bei klassischen Varizellen den gleichzeitigen Befund von Flecken, Bläschen und Krusten?|Klasik suçiçeğinde makül, vezikül ve kabukların aynı anda görülmesi nasıl açıklanır?|Why are macules, vesicles and crusts seen together in classic chickenpox?',
  'Herde unterschiedlichen Alters durchlaufen die Stadien zeitversetzt.|Farklı yaşlardaki lezyonlar evrelerden farklı zamanlarda geçer.|Lesions of different ages progress through stages asynchronously.',
  'Aus Makeln entstehen Papeln, dann Bläschen und schließlich Krusten. Mehrere Stadien nebeneinander sind typisch.|Makülleri papüller, veziküller ve kabuklar izler. Farklı evrelerin bir arada olması tipiktir.|Macules become papules, then vesicles and crusts. Coexisting stages are characteristic.',1);
recall('var','dd','cdcVaricella',
  'Nach Varizellenkontakt entwickelt eine vor Jahren geimpfte Person wenige Papeln ohne Fieber. Schließt das eine Durchbruchsinfektion aus?|Yıllar önce aşılanan kişide suçiçeği teması sonrası ateşsiz birkaç papül gelişiyor. Aşıya rağmen enfeksiyon dışlanır mı?|After exposure, a person vaccinated years ago develops a few papules without fever. Does this exclude breakthrough varicella?',
  'Nein. Ein mildes makulopapulöses Bild ist möglich.|Hayır. Hafif makülopapüler tablo görülebilir.|No. A mild maculopapular presentation is possible.',
  'Bei Geimpften können typische Bläschen fehlen, sodass der Labornachweis an Bedeutung gewinnt.|Aşılı kişilerde tipik veziküller olmayabilir, bu nedenle laboratuvar doğrulaması önem kazanır.|Classic vesicles may be lacking after vaccination, increasing the value of laboratory confirmation.');
recall('var','comp','cdcVaricella',
  'Welche Komplikationen dominieren bei Varizellen je nach Alter im Kindes- bzw. Erwachsenenalter?|Suçiçeğinde çocuklarda ve erişkinlerde hangi komplikasyonlar öne çıkar?|Which complications predominate in children versus adults with chickenpox?',
  'Bei Kindern bakterielle Haut- und Weichteilinfektionen, bei Erwachsenen Pneumonie.|Çocuklarda bakteriyel deri ve yumuşak doku enfeksiyonları, erişkinlerde pnömoni.|Bacterial skin and soft tissue infections in children, pneumonia in adults.',
  'Das Alter verschiebt das Risikoprofil. Auch neurologische Komplikationen wie Enzephalitis sind möglich.|Yaş risk profilini değiştirir. Ensefalit gibi nörolojik komplikasyonlar da mümkündür.|Risk profiles vary with age. Neurological complications such as encephalitis can also occur.');
recall('ped','class','afpTinea',
  'Wann spricht man bei Tinea pedis vom Mokassin-Typ?|Tinea pediste mokasen tipi ne zaman düşünülür?|What makes tinea pedis a moccasin pattern?',
  'Erythem und Hyperkeratose an Sohle und seitlichen Fußrändern.|Tabanda ve ayağın yan kenarlarında eritem ve hiperkeratoz.|Erythema and hyperkeratosis on the sole and sides of the foot.',
  'Der Begriff beschreibt die flächige Verteilung über die Zehenzwischenräume hinaus.|Terim parmak aralarını aşan yaygın dağılımı tanımlar.|The term describes broad distribution extending beyond the toe webs.');

// A second objective item for topics with a distinct, source-backed discriminator.
// Exact wording of the key remains shared across learning and exam modes.
function choices(key, first, second, contrast) {
  const item = items.find(q => q.id === 'pattern-' + key);
  const notes = triple(contrast);
  item.why = item.why.map((s,i) => s + ' ' + notes[i]);
  item.options = [item.a, triple(first), triple(second)];
}
choices('aa-class',
  'Totalis betrifft alle Körperhaare, universalis nur das Kopfhaar.|Totaliste tüm vücut kılları, universaliste yalnız saçlar kaybolur.|Totalis affects all body hair, universalis only scalp hair.',
  'Totalis betrifft mehrere Kopfhautareale, universalis das gesamte Kopfhaar.|Totaliste saçlı deride birkaç alan, universaliste tüm saçlı deri etkilenir.|Totalis affects several scalp patches, universalis the entire scalp.',
  'Mehrere kahle Herde allein erfüllen keines der beiden Muster.|Birkaç alopesi odağı tek başına iki tanıma da uymaz.|Several patches alone meet neither definition.');
choices('aga-clinical',
  'Glatt begrenzte kahle Inseln an wechselnden Stellen.|Farklı bölgelerde keskin sınırlı, düzgün saçsız adacıklar.|Sharply circumscribed smooth bald islands at different sites.',
  'Unregelmäßige frontoparietale Herde mit Wimpernverlust.|Kirpik kaybıyla birlikte düzensiz frontopariyetal odaklar.|Irregular frontoparietal patches accompanied by eyelash loss.',
  'Glatte Herde passen eher zur Alopecia areata, unregelmäßige mit Wimpernverlust auch zur Trichotillomanie.|Düzgün odaklar alopesi areatayı, kirpik kaybıyla düzensiz odaklar trikotillomaniyi de düşündürür.|Smooth patches suggest alopecia areata, irregular ones with eyelash loss can suggest trichotillomania.');
choices('te-path',
  'Die Zellteilung wachsender Haare bricht akut zusammen.|Büyüyen saçlarda hücre bölünmesi aniden durur.|Cell division abruptly stops in growing hairs.',
  'Mechanische Schäden führen zum Bruch des Haarschafts.|Mekanik hasar saç gövdesinin kırılmasına neden olur.|Mechanical damage leads to shaft breakage.',
  'Akute Mitosehemmung passt zum anagenen Effluvium. Schaftbruch ist ein mechanisch anderer Prozess.|Akut mitoz baskılanması anajen effluviyuma uyar. Gövde kırılması mekanik bir süreçtir.|Acute mitotic inhibition fits anagen effluvium. Shaft breakage is a separate mechanical process.');
choices('tinea-dx',
  'Nach korallenroter Fluoreszenz unter Wood-Licht suchen.|Wood ışığında mercan kırmızısı floresans arayın.|Check for coral-red fluorescence under a Wood lamp.',
  'Nach begleitenden Tüpfelnägeln und silbrigen Plaques suchen.|Eşlik eden tırnak çukurcukları ve gümüşî plakları araştırın.|Look for accompanying nail pitting and silvery plaques.',
  'Korallenrot stützt Erythrasma, silbrige Plaques mit Tüpfelnägeln eher Psoriasis.|Mercan kırmızısı eritrazmayı, çukurcuklarla birlikte gümüşî plaklar psoriazisi destekler.|Coral red suggests erythrasma, silvery plaques with pitting favour psoriasis.');
choices('erythr-dx',
  'Besteht gleichzeitig ein Nagelbefall mit Tüpfelung?|Eşlik eden tırnak çukurcukları var mı?|Is there associated nail pitting?',
  'Sind am Rand kleine Satellitenherde entstanden?|Kenarda küçük uydu lezyonlar gelişti mi?|Have small peripheral satellites developed?',
  'Tüpfelung und Satelliten helfen bei der Abgrenzung von Psoriasis und Candida, erklären aber keine fehlende Fluoreszenz.|Çukurcuklar ve uydu lezyonlar psoriazis ve Candida ayrımına yardım eder ancak floresans kaybını açıklamaz.|Pitting and satellites help distinguish psoriasis and Candida but do not explain false-negative fluorescence.');
choices('lp-morph',
  'Wickham-Streifen, typisch für Lichen ruber.|Wickham çizgileri, liken planus için tipiktir.|Wickham striae, typical of lichen planus.',
  'Auspitz-Zeichen, typisch für Psoriasis.|Auspitz bulgusu, psoriazis için tipiktir.|Auspitz sign, typical of psoriasis.',
  'Wickham-Streifen bilden ein weißes Netz. Das Auspitz-Zeichen bezeichnet punktförmige Blutungen nach Schuppenablösung.|Wickham çizgileri beyaz bir ağ oluşturur. Auspitz bulgusu skuam kaldırılınca oluşan noktasal kanamadır.|Wickham striae form a white network. Auspitz sign refers to pinpoint bleeding after scale removal.');
choices('dh-dx',
  'Mineralölpräparat aus einem Hautgeschabsel.|Deri kazıntısının mineral yağ ile incelenmesi.|Mineral oil preparation of a skin scraping.',
  'Kalilaugenpräparat aus Hautschuppen.|Deri skuamlarının KOH ile incelenmesi.|Potassium hydroxide preparation of scale.',
  'Mineralöl hilft beim Milbennachweis, Kalilauge bei der Pilzsuche.|Mineral yağ akarların, KOH ise mantarların aranmasında kullanılır.|Mineral oil helps detect mites and potassium hydroxide helps identify fungi.');
choices('scab-counsel',
  'Beschwerden beginnen sofort, eine Übertragung erst nach Wochen.|Belirtiler hemen başlar, bulaş haftalar sonra olur.|Symptoms begin immediately but transmission starts weeks later.',
  'Erst nach einer früheren Infestation ist symptomlose Ansteckung möglich.|Belirtisiz bulaş ancak önceden enfestasyon geçirilmişse mümkündür.|Transmission without symptoms requires a previous infestation.',
  'Die Zeit bis zum Juckreiz ist keine ansteckungsfreie Phase.|Kaşıntıya kadar geçen sürede de bulaş olabilir.|The interval before itching is not transmission-free.');
choices('scab-clinical',
  'Vor allem Achseln, Taille und Gesäß.|Özellikle koltuk altı, bel ve kalçalar.|Especially axillae, waist and buttocks.',
  'Vor allem Ellenbeugen, Kniekehlen und Schulterblätter.|Özellikle dirsek içleri, diz arkaları ve kürek kemikleri.|Especially elbow and knee folds and shoulder blades.',
  'Die übrigen Areale gehören zur allgemeinen Untersuchung. Gefragt ist die alterstypische Erweiterung.|Diğer alanlar genel muayeneye dahildir. Sorulan yaşa özgü ek bölgelerdir.|The other sites belong to the general examination. The distinction is age-specific involvement.');
choices('ped-dd',
  'Exakte Übereinstimmung mit einem Schuhriemen.|Ayakkabı kayışının şekline tam uyum.|An exact match with a shoe strap.',
  'Bläschen seitlich an Zehen und Fingern.|El ve ayak parmaklarının yan yüzlerinde veziküller.|Vesicles down the sides of toes and fingers.',
  'Seitliche Bläschen auch an den Fingern passen zu einem dyshidrotischen Ekzem.|El parmaklarının yanlarında da veziküller dishidrotik egzamaya uyar.|Lateral vesicles also affecting the fingers suggest dyshidrotic eczema.');
choices('ped-class',
  'Mazeration und Einrisse allein zwischen den Zehen.|Yalnızca parmak aralarında maserasyon ve çatlaklar.|Maceration and fissures confined to toe webs.',
  'Isolierte schmerzhafte Bläschen zwischen den Zehen.|Parmak aralarına sınırlı ağrılı veziküller.|Isolated painful vesicles between the toes.',
  'Beide Alternativen beschreiben einen interdigitalen Befall.|Diğer iki seçenek parmak arası tutulumunu tanımlar.|Both alternatives describe interdigital disease.');
