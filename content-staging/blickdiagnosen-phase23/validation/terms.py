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
bruise|Bruise (haematoma)|Morluk (hematom)|Hämatom
callus|Callus|Nasır (kallus)|Schwiele
cand|Cutaneous candidiasis|Kutanöz kandidiyaz|Kutane Candidose
carp|Confluent and reticulated papillomatosis|Konfluen ve retiküle papillomatoz|Konfluierende und retikulierte Papillomatose
cellu|Cellulitis|Selülit|Phlegmone
cherry|Cherry angioma|Kiraz anjiyom|Seniles Angiom
chil|Chilblains (perniosis)|Perniyo (soğuk şişliği)|Perniones (Frostbeulen)
cle|Chilblain lupus|Perniyo lupus|Chilblain-Lupus
clm|Cutaneous larva migrans|Kutanöz larva migrans|Larva migrans cutanea
cscab|Crusted scabies|Kurutlu uyuz|Scabies crustosa
cyst|Infected epidermoid cyst|Enfekte epidermoid kist|Entzündete Epidermoidzyste
dh|Dermatitis herpetiformis|Dermatitis herpetiformis|Dermatitis herpetiformis
dhsv|Disseminated herpes simplex|Yaygın herpes simpleks|Disseminierter Herpes simplex
dhz|Disseminated herpes zoster|Yaygın herpes zoster|Disseminierter Herpes zoster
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
green|Green nail syndrome (Pseudomonas)|Yeşil tırnak sendromu (Pseudomonas)|Grünes-Nagel-Syndrom (Pseudomonas)
gutt|Guttate psoriasis|Guttat psoriazis|Psoriasis guttata
habit|Habit-tic deformity of the nails|Alışkanlık tiki tırnak deformitesi|Habit-Tic-Deformität der Nägel
hfmd|Hand, foot and mouth disease|El-ayak-ağız hastalığı|Hand-Fuß-Mund-Krankheit
hs|Hidradenitis suppurativa|Hidradenitis süpürativa|Hidradenitis suppurativa / Acne inversa
hsv|Herpes simplex|Herpes simpleks|Herpes simplex
hyphand|Hyperkeratotic hand eczema|Hiperkeratotik el egzaması|Hyperkeratotisches Handekzem
hz|Herpes zoster|Herpes zoster (zona)|Herpes zoster
hzx|Herpes zoster|Herpes zoster (zona)|Herpes zoster
icd|Irritant contact dermatitis|İritan kontakt dermatit|Irritatives Kontaktekzem
igh|Idiopathic guttate hypomelanosis|İdiyopatik guttat hipomelanoz|Idiopathische guttate Hypomelanose
ih|Infantile haemangioma|İnfantil hemanjiyom|Infantiles Hämangiom
impbull|Bullous impetigo|Büllöz impetigo|Bullöse Impetigo
impetigo|Impetigo|İmpetigo|Impetigo contagiosa
insect|Insect bite reaction|Böcek ısırığı reaksiyonu|Insektenstichreaktion
invpso|Inverse psoriasis|İnvers psoriazis|Psoriasis inversa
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
npso|Nail psoriasis|Tırnak psoriazisi|Nagelpsoriasis
numm|Nummular eczema|Numuler egzama|Nummuläres Ekzem
ony|Onychomycosis|Onikomikoz|Onychomykose
palba|Pityriasis alba|Pitriyazis alba|Pityriasis alba
pcos0|Drug-induced acneiform eruption|İlaca bağlı akneiform döküntü|Medikamentöses akneiformes Exanthem
pg|Pyogenic granuloma|Piyojenik granülom|Granuloma pyogenicum
pih|Post-inflammatory pigment change|Postinflamatuvar pigment değişikliği|Postinflammatorische Pigmentstörung
pih0|Post-inflammatory hypopigmentation|Postinflamatuvar hipopigmentasyon|Postinflammatorische Hypopigmentierung
pn|Prurigo nodularis|Prurigo nodülaris|Prurigo nodularis
pr|Pityriasis rosea|Pitriyazis rozea|Pityriasis rosea
pso|Plaque psoriasis|Plak psoriazis|Plaque-Psoriasis
psopp|Palmoplantar psoriasis|Palmoplantar psoriazis|Palmoplantare Psoriasis
pv|Pityriasis versicolor|Pitriyazis versikolor|Pityriasis versicolor
pvhypo|Pityriasis versicolor|Pitriyazis versikolor|Pityriasis versicolor
pwb|Port-wine stain|Porto şarabı lekesi|Feuermal (Naevus flammeus)
pyo|Pyoderma gangrenosum|Piyoderma gangrenozum|Pyoderma gangraenosum
ray|Raynaud phenomenon|Raynaud fenomeni|Raynaud-Phänomen
rosacea|Rosacea|Rozase|Rosazea
scab|Scabies|Uyuz (skabiyes)|Skabies
sccis|Squamous cell carcinoma in situ|İn situ skuamöz hücreli karsinom|Plattenepithelkarzinom in situ (Morbus Bowen)
scct|Squamous cell carcinoma in an ulcer|Ülser zemininde skuamöz hücreli karsinom|Plattenepithelkarzinom im Ulkus
scle|Subacute cutaneous lupus erythematosus|Subakut kutanöz lupus eritematozus|Subakut-kutaner Lupus erythematodes
scpso|Scalp psoriasis|Saçlı deri psoriazisi|Kopfhautpsoriasis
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
tpedm|Tinea of the sole|Ayak tabanı mantarı|Tinea der Fußsohle
traction|Traction alopecia|Traksiyon alopesisi|Traktionsalopezie
traumnail|Traumatic nail change|Travmatik tırnak değişikliği|Traumatische Nagelveränderung
ttm|Trichotillomania|Trikotillomani|Trichotillomanie
urt|Urticaria|Ürtiker|Urtikaria
var|Varicella|Varisella (suçiçeği)|Varizellen
vit|Vitiligo|Vitiligo|Vitiligo
vlu|Venous leg ulcer|Venöz bacak ülseri|Venöses Beinulkus
vmal|Venous malformation|Venöz malformasyon|Venöse Malformation
wart|Viral wart|Viral siğil|Viruswarze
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
shins|Shins|Bacak ön yüzleri|Schienbeine
forearm|Forearm|Ön kol|Unterarm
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
autoimmune|Autoimmune and blistering diseases|Otoimmün ve büllöz hastalıklar|Autoimmune und bullöse Erkrankungen
venereology|Venereology|Venereoloji|Venerologie
vascular|Vascular leg disease|Damar kaynaklı bacak hastalığı|Gefäßbedingte Beinerkrankung
tumour|Common benign tumours|Sık iyi huylu tümörler|Häufige gutartige Tumoren
other|Drug, urticarial and granulomatous reactions|İlaç, ürtiker ve granülomatöz reaksiyonlar|Arznei-, Urtikaria- und granulomatöse Reaktionen
''')
CONF = T('''
histo|Histopathology|Histopatoloji|Histopathologie
lab|Laboratory test|Laboratuvar testi|Labortest
patch|Patch test|Yama testi|Epikutantest
derm|Clinical and dermoscopic|Klinik ve dermoskopik|Klinisch und dermatoskopisch
clin|Clinical diagnosis|Klinik tanı|Klinische Diagnose
expert|Dataset or expert label|Veri seti veya uzman etiketi|Datensatz- oder Expertenangabe
''')
LEVEL = T('''
b|Beginner|Başlangıç|Einsteiger
i|Intermediate|Orta|Fortgeschritten
a|Advanced|İleri|Experte
''')
NONSPEC = T('''
red|Redness occurs in many inflammatory and infectious skin diseases.|Kızarıklık birçok inflamatuvar ve enfeksiyöz deri hastalığında görülür.|Rötung kommt bei vielen entzündlichen und infektiösen Hautkrankheiten vor.
scale|Scale alone does not separate eczema, psoriasis and fungal infection.|Skuam tek başına egzama, psoriazis ve mantarı ayırt ettirmez.|Schuppung allein trennt Ekzem, Psoriasis und Pilzinfektion nicht.
crust|Crusts can follow scratching, infection or any broken skin.|Kurut kaşıma, enfeksiyon veya herhangi bir deri bütünlüğü bozulmasını izleyebilir.|Krusten können nach Kratzen, Infektion oder jeder Hautverletzung entstehen.
pust|Pustules may be infectious or sterile.|Püstüller enfeksiyöz veya steril olabilir.|Pusteln können infektiös oder steril sein.
ves|Vesicles occur in viral, allergic and autoimmune diseases.|Veziküller viral, alerjik ve otoimmün hastalıklarda görülür.|Bläschen kommen bei viralen, allergischen und autoimmunen Erkrankungen vor.
alo|Hair loss as such does not show its cause.|Saç kaybı tek başına nedenini göstermez.|Haarverlust allein zeigt die Ursache nicht.
naild|Broken or lifted nails occur in fungal, inflammatory and traumatic disease.|Bozulmuş veya ayrılmış tırnak mantar, inflamasyon ve travmada görülür.|Zerstörte oder abgelöste Nägel kommen bei Pilz, Entzündung und Trauma vor.
yel|Yellow or green nail colour is not proof of one germ.|Sarı veya yeşil tırnak rengi tek bir etkeni kanıtlamaz.|Gelbe oder grüne Nagelfarbe beweist keinen bestimmten Erreger.
hypo|Light patches have many causes; degree of whiteness and scale matter.|Açık lekelerin birçok nedeni vardır; beyazlık derecesi ve skuam önemlidir.|Helle Flecken haben viele Ursachen; Weißgrad und Schuppung zählen.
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
wood|Wood's lamp|Wood lambası|Wood-Licht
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
insuf|Insufficient information from the photograph alone|Yalnızca fotoğrafla bilgi yetersiz|Allein anhand des Fotos nicht ausreichend beurteilbar
srcf|Findings reported by the source|Kaynağın bildirdiği bulgular|Befunde laut Quelle
nonsp|Non-specific findings|Özgül olmayan bulgular|Unspezifische Befunde
helpi|Helpful additional information|Yararlı ek bilgi|Hilfreiche Zusatzinformationen
draft|Draft awaiting clinician review|Klinisyen incelemesi bekleyen taslak|Entwurf, ärztliche Prüfung ausstehend
''')
