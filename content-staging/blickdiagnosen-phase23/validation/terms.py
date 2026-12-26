"""Trilingual display terms (EN | TR | DE). Draft awaiting clinician review."""
def T(s):
    out = {}
    for line in s.strip().splitlines():
        k, en, tr, de = [x.strip() for x in line.split('|')]
        out[k] = dict(en=en, tr=tr, de=de)
    return out
DX = T('''
aa|Alopecia areata|Alopesi areata|Alopecia areata
absc|Bacterial scalp abscess|Saçlı deride bakteriyel apse|Bakterieller Kopfhautabszess
acd|Allergic contact dermatitis|Alerjik kontakt dermatit|Allergisches Kontaktekzem
acne|Acne vulgaris (nodulocystic)|Akne vulgaris (nodülokistik)|Acne vulgaris (nodulozystisch)
ad|Atopic dermatitis|Atopik dermatit|Atopisches Ekzem
aga|Androgenetic alopecia|Androgenetik alopesi|Androgenetische Alopezie
agep|Acute generalized exanthematous pustulosis (AGEP)|Akut generalize ekzantematöz püstüloz (AGEP)|Akute generalisierte exanthematische Pustulose (AGEP)
ak|Actinic keratosis|Aktinik keratoz|Aktinische Keratose
angk|Angiokeratoma|Anjiyokeratom|Angiokeratom
artu|Arterial leg ulcer|Arteriyel bacak ülseri|Arterielles Beinulkus
beau|Beau lines|Beau çizgileri|Beau-Linien
bp|Bullous pemphigoid|Büllöz pemfigoid|Bullöses Pemphigoid
bruise|Bruise (haematoma)|Ekimoz (hematom)|Hämatom
callus|Callus|Nasır (kallus)|Schwiele
cand|Cutaneous candidiasis|Kutanöz kandidiyaz|Kutane Candidose
carp|Confluent and reticulated papillomatosis|Konfluen ve retiküle papillomatoz|Konfluierende und retikulierte Papillomatose
cellu|Cellulitis|Selülit|Phlegmone
cherry|Cherry angioma|Kiraz anjiyomu|Seniles Angiom
chil|Chilblains (perniosis)|Perniyo (soğuk şişliği)|Perniones (Frostbeulen)
cle|Chilblain lupus|Chilblain lupus|Chilblain-Lupus
clm|Cutaneous larva migrans|Kutanöz larva migrans|Larva migrans cutanea
cscab|Crusted scabies|Kurutlu uyuz|Scabies crustosa
cyst|Infected epidermoid cyst|Enfekte epidermoid kist|Entzündete Epidermoidzyste
dh|Dermatitis herpetiformis|Dermatitis herpetiformis|Dermatitis herpetiformis
dhsv|Disseminated herpes simplex|Dissemine herpes simpleks|Disseminierter Herpes simplex
dhz|Disseminated herpes zoster|Dissemine herpes zoster|Disseminierter Herpes zoster
drugex|Viral or drug-induced exanthem|Viral veya ilaca bağlı ekzantem|Virales oder Arzneimittelexanthem
dvt|Deep vein thrombosis|Derin ven trombozu|Tiefe Venenthrombose
dys|Dyshidrotic eczema|Dishidrotik egzama|Dyshidrotisches Ekzem
emig|Erythema migrans|Eritema migrans|Erythema migrans
en|Erythema nodosum|Eritema nodozum|Erythema nodosum
ery|Erysipelas / cellulitis|Erizipel / selülit|Erysipel / Phlegmone
erydys|Erythema dyschromicum perstans|Eritema diskromikum perstans|Erythema dyschromicum perstans
erymm|Erythema multiforme|Eritema multiforme|Erythema multiforme
fde|Fixed drug eruption|Fiks ilaç erüpsiyonu|Fixes Arzneiexanthem
ffa|Frontal fibrosing alopecia|Frontal fibrozan alopesi|Frontal fibrosierende Alopezie
foll|Bacterial folliculitis|Bakteriyel folikülit|Bakterielle Follikulitis
follde|Folliculitis decalvans|Folikülitis dekalvans|Folliculitis decalvans
furun|Furuncle|Furonkül|Furunkel
ga|Granuloma annulare|Granüloma anülare|Granuloma anulare
gmult|Erythema multiforme|Eritema multiforme|Erythema multiforme
green|Green nail syndrome (Pseudomonas)|Yeşil tırnak sendromu (Pseudomonas)|Green-Nail-Syndrom (Pseudomonas)
gutt|Guttate psoriasis|Guttat psoriasis|Psoriasis guttata
habit|Habit-tic deformity of the nails|Alışkanlık tiki tırnak deformitesi|Habit-Tic-Deformität der Nägel
hfmd|Hand, foot and mouth disease|El-ayak-ağız hastalığı|Hand-Fuß-Mund-Krankheit
hs|Hidradenitis suppurativa|Hidradenitis süpürativa|Hidradenitis suppurativa / Acne inversa
hsv|Herpes simplex|Herpes simpleks|Herpes simplex
hyphand|Hyperkeratotic hand eczema|Hiperkeratotik el egzaması|Hyperkeratotisches Handekzem
che|Chronic hand eczema|Kronik el egzaması|Chronisches Handekzem
hz|Herpes zoster|Herpes zoster (zona)|Herpes zoster
hzx|Herpes zoster|Herpes zoster (zona)|Herpes zoster
icd|Irritant contact dermatitis|İritan kontakt dermatit|Irritatives Kontaktekzem
igh|Idiopathic guttate hypomelanosis|İdiyopatik guttat hipomelanoz|Idiopathische guttate Hypomelanose
ih|Infantile haemangioma|İnfantil hemanjiyom|Infantiles Hämangiom
impbull|Bullous impetigo|Büllöz impetigo|Bullöse Impetigo
impetigo|Impetigo|İmpetigo|Impetigo contagiosa
insect|Insect bite reaction|Böcek ısırığı reaksiyonu|Insektenstichreaktion
invpso|Inverse psoriasis|İnvers psoriasis|Psoriasis inversa
ka0|Multiple keratoacanthomas|Çoklu keratoakantom|Multiple Keratoakanthome
lep|Leprosy|Lepra|Lepra
lp|Lichen planus|Liken planus|Lichen planus
lphyp|Hypertrophic lichen planus|Hipertrofik liken planus|Hypertropher Lichen planus
lsc|Lichen simplex chronicus|Liken simpleks kronikus|Lichen simplex chronicus
mel|Melanoma|Melanom|Melanom
moll|Molluscum contagiosum|Molluskum kontagiozum|Molluscum contagiosum
morph|Morphoea|Morfea|Morphea
nlp|Nail lichen planus|Tırnak liken planusu|Lichen planus der Nägel
nmel|Nodular melanoma|Nodüler melanom|Noduläres Melanom
npso|Nail psoriasis|Tırnak psoriasisi|Nagelpsoriasis
numm|Nummular eczema|Numuler egzama|Nummuläres Ekzem
ony|Onychomycosis|Onikomikoz|Onychomykose
palba|Pityriasis alba|Pitriyazis alba|Pityriasis alba
pcos0|Drug-induced acneiform eruption|İlaca bağlı akneiform döküntü|Medikamentöses akneiformes Exanthem
pg|Pyogenic granuloma|Piyojenik granülom|Granuloma pyogenicum
pih|Post-inflammatory pigment change|Postinflamatuvar pigment değişikliği|Postinflammatorische Pigmentstörung
pih0|Post-inflammatory hypopigmentation|Postinflamatuvar hipopigmentasyon|Postinflammatorische Hypopigmentierung
pn|Prurigo nodularis|Prurigo nodülaris|Prurigo nodularis
pr|Pityriasis rosea|Pitriyazis rozea|Pityriasis rosea
pso|Plaque psoriasis|Plak psoriasis|Plaque-Psoriasis
psopp|Palmoplantar psoriasis|Palmoplantar psoriasis|Psoriasis palmoplantaris
pv|Pityriasis versicolor|Pitriyazis versikolor|Pityriasis versicolor
pvhypo|Pityriasis versicolor|Pitriyazis versikolor|Pityriasis versicolor
pwb|Port-wine stain|Porto şarabı lekesi|Feuermal (Naevus flammeus)
pyo|Pyoderma gangrenosum|Piyoderma gangrenozum|Pyoderma gangraenosum
ray|Raynaud phenomenon|Raynaud fenomeni|Raynaud-Phänomen
rosacea|Rosacea|Rozase|Rosazea
scab|Scabies|Uyuz (skabies)|Skabies
sccis|Squamous cell carcinoma in situ|İn situ skuamöz hücreli karsinom|Plattenepithelkarzinom in situ (Morbus Bowen)
scct|Squamous cell carcinoma in an ulcer|Ülser zemininde skuamöz hücreli karsinom|Plattenepithelkarzinom im Ulkus
scle|Subacute cutaneous lupus erythematosus|Subakut kutanöz lupus eritematozus|Subakut-kutaner Lupus erythematodes
scpso|Scalp psoriasis|Saçlı deri psoriasisi|Kopfhautpsoriasis
seb|Seborrhoeic dermatitis|Seboreik dermatit|Seborrhoisches Ekzem
sk|Seborrhoeic keratosis|Seboreik keratoz|Seborrhoische Keratose
subh|Subungual haematoma|Subungual hematom|Subunguales Hämatom
sweet|Sweet syndrome|Sweet sendromu|Sweet-Syndrom
syph|Secondary syphilis|İkincil sifiliz|Sekundäre Syphilis
tcap|Tinea capitis|Tinea kapitis|Tinea capitis
tcorp|Tinea corporis|Tinea korporis|Tinea corporis
te|Telogen effluvium|Telogen effluvium|Telogenes Effluvium
tfac|Tinea faciei|Tinea fasiyei|Tinea faciei
tincog|Tinea incognito (scalp and neck)|Tinea inkognito (saçlı deri ve ense)|Tinea incognita (Kopfhaut und Nacken)
tman|Tinea manuum|Tinea manuum (el mantarı)|Tinea manuum
tped|Tinea pedis|Tinea pedis (ayak mantarı)|Tinea pedis
tpedm|Tinea of the sole|Plantar tinea pedis|Tinea pedis der Fußsohle
traction|Traction alopecia|Traksiyon alopesisi|Traktionsalopezie
traumnail|Traumatic nail change|Travmatik tırnak değişikliği|Traumatische Nagelveränderung
ttm|Trichotillomania|Trikotillomani|Trichotillomanie
urt|Urticaria|Ürtiker|Urtikaria
var|Varicella|Varisella (suçiçeği)|Varizellen
vit|Vitiligo|Vitiligo|Vitiligo
vlu|Venous leg ulcer|Venöz bacak ülseri|Venöses Beinulkus
vmal|Venous malformation|Venöz malformasyon|Venöse Malformation
wart|Viral wart|Viral siğil|Viruswarze
angch|Angular cheilitis|Angüler keilit|Mundwinkelrhagaden (Cheilitis angularis)
artif|Scratch wounds (excoriations)|Ekskoriasyonlar (kaşıma izleri)|Exkoriationen (Kratzwunden)
burn|Scald burn|Haşlanma yanığı|Verbrühung
carb|Carbuncle|Karbonkül (şirpençe)|Karbunkel
ccca|Central centrifugal cicatricial alopecia|Santral sentrifugal sikatrisyel alopesi|Zentrale zentrifugale vernarbende Alopezie
cgpd|Childhood granulomatous periorificial dermatitis|Çocukluk çağı granülomatöz periorifisyel dermatiti|Granulomatöse periorifizielle Dermatitis des Kindesalters
cutle|Acute cutaneous lupus erythematosus|Akut kutanöz lupus eritematozus|Akut-kutaner Lupus erythematodes
demo|Facial demodicosis|Fasiyal demodikoz|Demodikose des Gesichts
derg|Symptomatic dermographism|Semptomatik dermografizm|Symptomatischer Dermographismus (Urticaria factitia)
digcyst|Digital mucous cyst|Dijital mukoid kist|Digitale Mukoidzyste
eb|Epidermolysis bullosa|Epidermolizis bülloza|Epidermolysis bullosa
eh|Eczema herpeticum|Egzama herpetikum|Ekzema herpeticatum
erythr|Erythrasma|Eritrazma|Erythrasma
etr|Rosacea|Rozase|Rosazea
flea|Flea bites|Pire ısırıkları|Flohstiche
fphl|Female pattern hair loss|Kadın tipi saç kaybı|Androgenetische Alopezie der Frau
fpso|Facial psoriasis|Yüz psoriasisi|Gesichtspsoriasis
hae|Hereditary angioedema|Herediter anjiyoödem|Hereditäres Angioödem
hsvl|Herpes labialis|Herpes labialis (uçuk)|Herpes labialis
hzo|Herpes zoster ophthalmicus|Herpes zoster oftalmikus|Zoster ophthalmicus
impad|Impetiginised atopic dermatitis|İmpetijinize atopik dermatit|Impetiginisiertes atopisches Ekzem
lentigo|Solar lentigines|Solar lentigolar|Solare Lentigines
linder|Linear contact dermatitis|Çizgisel kontakt dermatit|Streifenförmiges Kontaktekzem
lpp|Lichen planopilaris|Liken planopilaris|Lichen planopilaris
malf|Malassezia folliculitis|Malassezia foliküliti|Malassezia-Follikulitis
masto|Maculopapular cutaneous mastocytosis|Makülopapüler kutanöz mastositoz|Makulopapulöse kutane Mastozytose
mels|Melasma|Melazma|Melasma
naev|Melanocytic naevi|Melanositik nevüsler|Melanozytäre Nävi
paron|Chronic paronychia|Kronik paronişi|Chronische Paronychie
photo0|Photosensitive rash|Fotosensitif döküntü|Lichtdermatose
pihh|Post-inflammatory hyperpigmentation|Postinflamatuvar hiperpigmentasyon|Postinflammatorische Hyperpigmentierung
pod|Perioral dermatitis|Perioral dermatit|Periorale Dermatitis
ppp0|Palmoplantar pustulosis|Palmoplantar püstüloz|Pustulosis palmoplantaris
pseudof|Pseudofolliculitis barbae|Psödofolikülitis barba|Pseudofolliculitis barbae
sccu|Ulcerated squamous cell carcinoma|Ülsere skuamöz hücreli karsinom|Ulzeriertes Plattenepithelkarzinom
ssss|Staphylococcal scalded skin syndrome|Stafilokoksik haşlanmış deri sendromu|Staphylococcal Scalded Skin Syndrome (SSSS)
stas|Stasis dermatitis|Staz dermatiti|Stauungsdermatitis
tbarb|Tinea barbae|Tinea barba|Tinea barbae
um|Urticaria multiforme|Ürtikarya multiforme|Urticaria multiformis
urtang|Allergic angioedema|Alerjik anjiyoödem|Allergisches (histaminvermitteltes) Angioödem
''')
SITE = T('''
lback|Lower back|Bel bölgesi|Unterer Rücken
hairline|Front hairline and forehead|Ön saç çizgisi ve alın|Vorderer Haaransatz und Stirn
finger|Finger|Parmak|Finger
trunk|Trunk|Gövde|Rumpf
abdomen|Lower abdomen|Alt karın|Unterbauch
cheek|Cheek|Yanak|Wange
legs|Lower legs|Alt bacaklar|Unterschenkel
palm|Palm|Avuç içi|Handfläche
thigh|Thigh|Uyluk|Oberschenkel
thighs|Thighs and knees|Uyluklar ve dizler|Oberschenkel und Knie
limb|Limb; exact site not given|Ekstremite; tam yer belirtilmemiş|Extremität; genaue Stelle nicht angegeben
back|Back|Sırt|Rücken
wrist|Inner forearm near the wrist|Bileğe yakın ön kol iç yüzü|Unterarminnenseite nahe dem Handgelenk
uplimb|Upper limb|Üst ekstremite|Obere Extremität
fnail|Fingernail|El tırnağı|Fingernagel
tnail|Thumbnail|Başparmak tırnağı|Daumennagel
axilla|Armpit|Koltuk altı|Achsel
neckchest|Neck and upper chest|Boyun ve üst göğüs|Hals und obere Brust
handarm|Back of the hand and forearm|El sırtı ve ön kol|Handrücken und Unterarm
knees|Knees|Dizler|Knie
hand|Hand|El|Hand
scalp|Scalp|Saçlı deri|Kopfhaut
neck|Neck and shoulder|Boyun ve omuz|Nacken und Schulter
leg|Lower leg|Alt bacak|Unterschenkel
arm|Arm|Kol|Arm
sole|Sole of the foot|Ayak tabanı|Fußsohle
soles|Soles of the feet|Ayak tabanları|Fußsohlen
foot|Back of the foot|Ayak sırtı|Fußrücken
shins|Shins|Pretibial bölge|Schienbeine
forearm|Forearm|Ön kol|Unterarm
popl|Back of the knee|Popliteal bölge|Kniekehle
palms|Palms|Avuç içleri|Handflächen
efold|Arm; exact site not given|Kol; tam yer belirtilmemiş|Arm; genaue Stelle nicht angegeben
efoldn|Skin fold of the arm|Kol kıvrımı|Beuge des Arms
forearms|Forearms and hands|Ön kollar ve eller|Unterarme und Hände
cheekear|Cheek in front of the ear|Kulak önü yanak|Wange vor dem Ohr
cheeks|Cheeks and nose|Yanaklar ve burun|Wangen und Nase
nosecheek|Nose and cheek|Burun ve yanak|Nase und Wange
perioral|Area around the mouth|Ağız çevresi|Mundumgebung
temple|Temple|Şakak|Schläfe
kneeleg|Knee and lower leg|Diz ve alt bacak|Knie und Unterschenkel
beard|Beard area|Sakal bölgesi|Bartbereich
fingers|Fingers|Parmaklar|Finger
cheekslow|Lower face|Yüzün alt kısmı|Unteres Gesicht
cheekbeard|Cheek and beard area|Yanak ve sakal bölgesi|Wange und Bartbereich
nose|Nose|Burun|Nase
lips|Lips|Dudaklar|Lippen
forehead|Forehead and eye area|Alın ve göz çevresi|Stirn und Augenregion
foreheadm|Forehead|Alın|Stirn
armhand|Arm and hand|Kol ve el|Arm und Hand
chestwall|Chest wall|Göğüs duvarı|Brustwand
chest|Upper chest|Üst göğüs|Obere Brust
hands|Backs of the hands|El sırtları|Handrücken
scalpback|Back of the scalp|Saçlı derinin arkası|Hinterkopf
limbt|Skin; exact site not given|Deri; tam yer belirtilmemiş|Haut; genaue Stelle nicht angegeben
feet|Feet|Ayaklar|Füße
flank|Side of the abdomen|Karın yan tarafı|Seitliche Bauchwand
''')
DOMAIN = T('''
eczema|Eczema and contact dermatitis|Egzama ve kontakt dermatit|Ekzem und Kontaktekzem
papulosquamous|Papulosquamous diseases|Papüloskuamöz hastalıklar|Papulosquamöse Erkrankungen
fungal|Fungal infections|Mantar enfeksiyonları|Pilzinfektionen
bacterial|Bacterial infections|Bakteriyel enfeksiyonlar|Bakterielle Infektionen
viral|Viral infections|Viral enfeksiyonlar|Virusinfektionen
parasitic|Parasitic diseases|Paraziter hastalıklar|Parasitosen
hair|Hair and scalp|Saç ve saçlı deri|Haar und Kopfhaut
nail|Nails|Tırnaklar|Nägel
acne|Acne and follicular diseases|Akne ve folikül hastalıkları|Akne und follikuläre Erkrankungen
paediatric|Paediatric dermatology|Çocuk dermatolojisi|Pädiatrische Dermatologie
pigmentary|Pigment disorders|Pigment bozuklukları|Pigmentstörungen
autoimmune|Autoimmune and blistering diseases|Otoimmün ve büllöz hastalıklar|Autoimmun- und bullöse Erkrankungen
venereology|Venereology|Venereoloji|Venerologie
vascular|Vascular leg disease|Vasküler bacak hastalıkları|Gefäßbedingte Beinerkrankung
tumour|Common benign tumours|Sık benign tümörler|Häufige gutartige Tumoren
other|Drug, urticarial and granulomatous reactions|İlaç, ürtiker ve granülomatöz reaksiyonlar|Arzneireaktionen, Urtikaria und granulomatöse Reaktionen
''')
CONF = T('''
histo|Histopathology|Histopatoloji|Histopathologie
lab|Laboratory test|Laboratuvar testi|Labortest
patch|Patch test|Yama testi|Epikutantest
derm|Clinical and dermoscopic|Klinik ve dermoskopik|Klinisch und dermatoskopisch
clin|Clinical diagnosis|Klinik tanı|Klinische Diagnose
expert|Source label only (dataset or figure legend)|Yalnızca kaynak etiketi (veri seti veya şekil altyazısı)|Nur Quellenangabe (Datensatz oder Bildlegende)
''')
LEVEL = T('''
b|Beginner|Başlangıç|Einsteiger
i|Intermediate|Orta|Fortgeschritten
a|Advanced|İleri|Experte
''')
NONSPEC = T('''
red|Redness occurs in many inflammatory and infectious skin diseases.|Kızarıklık birçok inflamatuvar ve enfeksiyöz deri hastalığında görülür.|Rötung kommt bei vielen entzündlichen und infektiösen Hautkrankheiten vor.
scale|Scale alone does not separate eczema, psoriasis and fungal infection.|Skuam tek başına egzama, psoriasis ve mantarı ayırt ettirmez.|Schuppung allein trennt Ekzem, Psoriasis und Pilzinfektion nicht.
crust|Crusts can follow scratching, infection or any broken skin.|Kurut kaşıma, enfeksiyon veya herhangi bir deri bütünlüğü bozulmasını izleyebilir.|Krusten können nach Kratzen, Infektion oder jeder Hautverletzung entstehen.
pust|Pustules may be infectious or sterile.|Püstüller enfeksiyöz veya steril olabilir.|Pusteln können infektiös oder steril sein.
ves|Vesicles occur in viral, allergic and autoimmune diseases.|Veziküller viral, alerjik ve otoimmün hastalıklarda görülür.|Bläschen kommen bei viralen, allergischen und autoimmunen Erkrankungen vor.
alo|Hair loss as such does not show its cause.|Saç kaybı tek başına nedenini göstermez.|Haarverlust allein zeigt die Ursache nicht.
naild|Broken or lifted nails occur in fungal, inflammatory and traumatic disease.|Bozulmuş veya ayrılmış tırnak mantar, inflamasyon ve travmada görülür.|Dystrophe oder abgelöste Nägel kommen bei Pilz, Entzündung und Trauma vor.
yel|Yellow or green nail colour is not proof of one germ.|Sarı veya yeşil tırnak rengi tek bir etkeni kanıtlamaz.|Gelbe oder grüne Nagelfarbe beweist keinen bestimmten Erreger.
hypo|Light patches have many causes; degree of whiteness and scale matter.|Açık renkli maküllerin birçok nedeni vardır; beyazlık derecesi ve skuam önemlidir.|Helle Flecken haben viele Ursachen; Weißgrad und Schuppung zählen.
pig|Dark colour often remains after inflammation of any kind.|Koyu renk her tür inflamasyondan sonra kalabilir.|Dunkle Farbe bleibt oft nach Entzündungen jeder Art zurück.
ann|A ring shape alone does not give the diagnosis.|Halka biçimi tek başına tanı koydurmaz.|Die Ringform allein ergibt keine Diagnose.
kera|Thick horny skin may be reactive, viral, inflammatory or neoplastic.|Kalın boynuzsu deri reaktif, viral, inflamatuvar veya neoplastik olabilir.|Verdickte Hornhaut kann reaktiv, viral, entzündlich oder neoplastisch sein.
scar|Scars show past damage but not its cause.|Skar geçmiş hasarı gösterir, nedenini göstermez.|Narben zeigen früheren Schaden, nicht die Ursache.
ulc|An ulcer may be venous, arterial, inflammatory, infectious or malignant.|Ülser venöz, arteriyel, inflamatuvar, enfeksiyöz veya malign olabilir.|Ein Ulkus kann venös, arteriell, entzündlich, infektiös oder maligne sein.
''')
HELP = T('''
koh|Direct microscopy for fungi|Mantar için direkt mikroskopi|Direktmikroskopie auf Pilze
cult|Culture (fungi or bacteria as appropriate)|Kültür (duruma göre mantar veya bakteri)|Kultur (je nach Verdacht Pilze oder Bakterien)
contact|Contacts, household and animals|Temas, ev halkı ve hayvanlar|Kontaktpersonen, Haushalt und Tiere
hist|Onset, course and symptoms|Başlangıç, seyir ve yakınmalar|Beginn, Verlauf und Beschwerden
exam|Examination of the whole skin, scalp and nails|Tüm deri, saçlı deri ve tırnak muayenesi|Untersuchung von Haut, Kopfhaut und Nägeln
bx|Biopsy if the diagnosis stays uncertain|Tanı belirsiz kalırsa biyopsi|Biopsie bei unklarer Diagnose
derm|Dermoscopy|Dermoskopi|Dermatoskopie
patch|Patch testing|Yama testi|Epikutantest
sero|Appropriate blood tests, including serology|Seroloji dahil uygun kan testleri|Passende Blutuntersuchungen einschließlich Serologie
drug|Drug history|İlaç öyküsü|Medikamentenanamnese
pcr|Virus PCR from a fresh lesion|Taze lezyondan virüs PCR'ı|Virus-PCR aus frischer Läsion
palp|Palpation|Palpasyon|Palpation
temp|Temperature and general condition|Ateş ve genel durum|Temperatur und Allgemeinzustand
mucosa|Examination of the mucosa|Mukoza muayenesi|Untersuchung der Schleimhäute
dif|Direct immunofluorescence|Direkt immünfloresan|Direkte Immunfluoreszenz
wood|Wood's lamp|Wood ışığı|Wood-Licht
exo|Travel, outdoor and cold exposure|Seyahat, açık hava ve soğuk maruziyeti|Reise-, Freiland- und Kälteexposition
scrape|Skin scraping for mites|Akar için deri kazıntısı|Hautgeschabsel auf Milben
dopp|Pulses, ankle-brachial index and duplex ultrasound|Nabız, ayak bileği-kol indeksi ve dupleks ultrason|Pulse, Knöchel-Arm-Index und Duplexsonographie
''')
UI = T('''
h1|Most likely diagnosis|En olası tanı|Wahrscheinlichste Diagnose
h2|Key clinical finding|Ayırt edici klinik bulgu|Klinischer Schlüsselbefund
h3|Why this diagnosis?|Neden bu tanı?|Warum diese Diagnose?
h4|Why not the alternatives?|Neden diğer tanılar değil?|Warum nicht die anderen Diagnosen?
h5|Diagnostic limitations|Tanısal sınırlamalar|Diagnostische Grenzen
h6|Take-home message|Akılda tut!|Merke!
q|What is the most likely diagnosis?|En olası tanı nedir?|Welche Diagnose ist am wahrscheinlichsten?
insuf|The image alone is insufficient for a reliable diagnosis.|Yalnızca görüntüyle güvenilir tanı konulamaz.|Anhand des Bildes allein ist keine zuverlässige Diagnose möglich.
pit|Common pitfall|Sık yapılan hata|Häufiger Fehler
nxt|Next diagnostic step|Sonraki tanı adımı|Nächster diagnostischer Schritt
res|What would resolve the uncertainty?|Belirsizliği ne giderir?|Was klärt die Unsicherheit?
lev|Level of diagnostic certainty|Tanısal kesinlik düzeyi|Grad der diagnostischen Sicherheit
srcf|Findings reported by the source|Kaynağın bildirdiği bulgular|Befunde laut Quelle
nonsp|Non-specific findings|Özgül olmayan bulgular|Unspezifische Befunde
helpi|Helpful additional information|Yararlı ek bilgi|Hilfreiche Zusatzinformationen
draft|Draft awaiting clinician review|Klinisyen incelemesi bekleyen taslak|Entwurf, ärztliche Prüfung ausstehend
''')
