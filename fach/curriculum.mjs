// German WBO scope, editorial priorities (1 core, 2 further study, 3 supplementary).
// National model and recommendations, then a regional example. Only the
// applicable regional regulations are binding. No exam-frequency data.
export const framework = [
  'https://www.bundesaerztekammer.de/themen/aerzte/aus-fort-und-weiterbildung/aerztliche-weiterbildung/muster-weiterbildungsordnung',
  'https://www.bundesaerztekammer.de/fileadmin/user_upload/BAEK/Themen/Aus-Fort-Weiterbildung/Weiterbildung/FEWP/FA_SP-WB/20201112_13_FEWP_HautGeschlechtskrankheiten.pdf',
  'https://www.aekno.de/fileadmin/user_upload/aekno/downloads/2020/wbo/wbo-2020-10-hautkrankheiten.pdf'
];

export const groups = {};
export const topics = [];
// id, DE, TR, EN, synonyms, canonical reference, core case
function section(group, labels, rows) {
  groups[group] = labels;
  for (const [id, priority, de, tr, en, aliases = '', disease, caseId] of rows) {
    topics.push({ id, priority, group, name: [de, tr, en], aliases, disease, caseId });
  }
}

section('onc', ['Dermatoonkologie','Dermatoonkoloji','Cutaneous oncology'], [
  ['mel',1,'Malignes Melanom','Malign melanom','Cutaneous melanoma','MM schwarzer Hautkrebs','cutaneous-melanoma','case-g18-01'],
  ['bcc',1,'Basalzellkarzinom','Bazal hücreli karsinom','Basal cell carcinoma','BCC BZK Basaliom BHK','basal-cell-carcinoma','case-g18-13'],
  ['scc',1,'Plattenepithelkarzinom der Haut','Kutanöz skuamöz hücreli karsinom','Cutaneous squamous cell carcinoma','SCC cSCC PEK Spinaliom SHK','cutaneous-squamous-cell-carcinoma'],
  ['ak',1,'Aktinische Keratose und Feldkanzerisierung','Aktinik keratoz ve alan kanserleşmesi','Actinic keratosis and field cancerisation','AK solare Keratose field cancerization','actinic-keratosis','case-g30-01'],
  ['dfsp',2,'Dermatofibrosarcoma protuberans','Dermatofibrosarkoma protuberans','Dermatofibrosarcoma protuberans','DFSP','dermatofibrosarcoma-protuberans','case-d20261224-07'],
  ['paget',3,'Extramammärer Morbus Paget','Ekstramammaryan Paget hastalığı','Extramammary Paget disease','EMPD','extramammary-paget-disease'],
  ['mcc',2,'Merkelzellkarzinom','Merkel hücreli karsinom','Merkel cell carcinoma','MCC','merkel-cell-carcinoma'],
  ['ctcl',1,'Mycosis fungoides und Sézary-Syndrom','Mikozis fungoides ve Sézary sendromu','Mycosis fungoides and Sézary syndrome','MF CTCL kutanes T-Zell-Lymphom','mycosis-fungoides'],
  ['para',2,'Paraneoplastische Dermatosen','Paraneoplastik dermatozlar','Paraneoplastic dermatoses'],
  ['bowen',1,'Morbus Bowen','Bowen hastalığı','Bowen disease','SCC in situ','squamous-cell-carcinoma-in-situ'],
  ['ks',2,'Kaposi-Sarkom','Kaposi sarkomu','Kaposi sarcoma','HHV8','kaposi-sarcoma','case-d20261224-03'],
  ['ka',2,'Keratoakanthom','Keratoakantom','Keratoacanthoma','KA','keratoacanthoma','case-g18-16']
]);
section('derm', ['Dermatoskopie','Dermoskopi','Dermoscopy'], [
  ['nevus',1,'Melanozytäre Nävi','Melanositik nevüsler','Melanocytic naevi','Naevus Nevus Muttermal nevi',undefined,'case-g25-02'],
  ['blue',2,'Blauer Nävus','Mavi nevüs','Blue naevus','blue nevus',undefined,'case-g21-06'],
  ['acral',1,'Akrales Melanom','Akral melanom','Acral melanoma','ALM','acral-melanoma','case-g25-04'],
  ['lm',1,'Lentigo maligna','Lentigo maligna','Lentigo maligna','LM','lentigo-maligna','case-g25-05'],
  ['sk',1,'Seborrhoische Keratose','Seboreik keratoz','Seborrhoeic keratosis','SK Alterswarze seborrheic keratosis','seborrheic-keratosis','case-g21-02'],
  ['df',2,'Dermatofibrom','Dermatofibrom','Dermatofibroma','Histiozytom','dermatofibroma','case-g29-01']
]);
section('infl', ['Entzündliche Dermatosen','İnflamatuvar dermatozlar','Inflammatory dermatoses'], [
  ['pso',1,'Psoriasis','Psoriazis','Psoriasis','Schuppenflechte sedef','plaque-psoriasis'],
  ['acne',1,'Akne vulgaris','Akne vulgaris','Acne vulgaris','acne','acne-vulgaris'],
  ['af',2,'Akne fulminans','Akne fulminans','Acne fulminans'],
  ['hs',1,'Akne inversa / Hidradenitis suppurativa','Hidradenitis süpürativa','Hidradenitis suppurativa','HS acne inversa'],
  ['lp',1,'Lichen ruber planus','Liken planus','Lichen planus','LP','lichen-planus'],
  ['pr',2,'Pityriasis rosea','Pitriyazis rozea','Pityriasis rosea','Röschenflechte'],
  ['pg',1,'Pyoderma gangraenosum','Piyoderma gangrenozum','Pyoderma gangrenosum','PG'],
  ['ros',1,'Rosazea','Rozase','Rosacea','Rosacea','rosacea'],
  ['sarc',2,'Sarkoidose','Sarkoidoz','Sarcoidosis','Morbus Boeck'],
  ['em',1,'Erythema multiforme','Eritema multiforme','Erythema multiforme','EEM'],
  ['sweet',2,'Sweet-Syndrom','Sweet sendromu','Sweet syndrome'],
  ['prp',3,'Pityriasis rubra pilaris','Pitriyazis rubra pilaris','Pityriasis rubra pilaris','PRP']
]);
section('ecz', ['Ekzemerkrankungen','Egzamalar','Eczema'], [
  ['ad',1,'Atopische Dermatitis','Atopik dermatit','Atopic dermatitis','AD Neurodermitis atopisches Ekzem','atopic-dermatitis'],
  ['hand',1,'Handekzem','El egzaması','Hand eczema'],
  ['contact',1,'Kontaktekzem','Kontakt dermatit','Contact dermatitis','Kontaktdermatitis','contact-dermatitis'],
  ['seb',1,'Seborrhoisches Ekzem','Seboreik dermatit','Seborrhoeic dermatitis','seborrheic dermatitis','seborrheic-dermatitis'],
  ['num',2,'Nummuläres Ekzem','Nümüler egzama','Nummular eczema']
]);
section('allergy', ['Allergologie','Alerjoloji','Allergology'], [
  ['drug',1,'Arzneimittelexantheme einschließlich AGEP und DRESS','AGEP ve DRESS dahil ilaç erüpsiyonları','Drug eruptions including AGEP and DRESS','SCAR Arzneimittelreaktionen'],
  ['ana',1,'Insektengiftallergie und Anaphylaxie','Böcek zehri alerjisi ve anafilaksi','Insect venom allergy and anaphylaxis','Biene Wespe Hymenoptera'],
  ['patch',1,'Epikutantestung','Yama testi','Patch testing','Pflastertest'],
  ['mast',2,'Mastozytose','Mastositoz','Mastocytosis'],
  ['urt',1,'Urtikaria','Ürtiker','Urticaria','Nesselsucht CSU hives','chronic-urticaria'],
  ['angio',1,'Angioödem','Anjiyoödem','Angioedema','HAE']
]);
section('auto', ['Autoimmundermatosen','Otoimmün dermatozlar','Autoimmune dermatoses'], [
  ['le',1,'Lupus erythematodes','Lupus eritematozus','Lupus erythematosus','SLE CLE DLE SCLE','discoid-lupus-erythematosus'],
  ['dm',1,'Dermatomyositis','Dermatomiyozit','Dermatomyositis','DM','dermatomyositis'],
  ['ssc',1,'Systemische Sklerose','Sistemik skleroz','Systemic sclerosis','Sklerodermie scleroderma'],
  ['morph',2,'Morphea','Morfea','Morphoea','zirkumskripte Sklerodermie']
]);
section('bull', ['Blasenbildende Dermatosen','Büllöz dermatozlar','Blistering disorders'], [
  ['bp',1,'Bullöses Pemphigoid','Büllöz pemfigoid','Bullous pemphigoid','BP','bullous-pemphigoid'],
  ['pv',1,'Pemphigus vulgaris','Pemfigus vulgaris','Pemphigus vulgaris','PV','pemphigus-vulgaris'],
  ['mmp',2,'Schleimhautpemphigoid','Muköz membran pemfigoidi','Mucous membrane pemphigoid','MMP','mucous-membrane-pemphigoid'],
  ['dh',2,'Dermatitis herpetiformis Duhring','Dermatitis herpetiformis','Dermatitis herpetiformis','DH','dermatitis-herpetiformis']
]);
section('inf', ['Infektiologie','Enfeksiyonlar','Infectious diseases'], [
  ['ery',1,'Erysipel','Erizipel','Erysipelas','Wundrose','erysipelas'],
  ['zoster',1,'Herpes zoster','Zona','Herpes zoster','Gürtelrose shingles VZV','herpes-zoster'],
  ['lyme',1,'Lyme-Borreliose','Lyme hastalığı','Lyme disease','Erythema migrans'],
  ['scab',1,'Skabies','Uyuz','Scabies','Krätze','scabies'],
  ['hsv',1,'Herpes simplex','Herpes simpleks','Herpes simplex','HSV','herpes-simplex'],
  ['fol',2,'Follikulitis','Folikülit','Folliculitis','','bacterial-folliculitis'],
  ['erythr',2,'Erythrasma','Eritrazma','Erythrasma','','erythrasma']
]);
section('myco', ['Mykologie','Mikoloji','Mycology'], [
  ['tinea',1,'Tinea / Dermatophytosen','Tinea / Dermatofitozlar','Tinea / dermatophytoses','Ringworm Tinea corporis','tinea-corporis'],
  ['onych',1,'Onychomykose','Onikomikoz','Onychomycosis','Nagelpilz Tinea unguium','onychomycosis'],
  ['cap',1,'Tinea capitis','Tinea kapitis','Tinea capitis','Kerion','tinea-capitis'],
  ['ped',1,'Tinea pedis','Tinea pedis','Tinea pedis','Fußpilz','tinea-pedis'],
  ['crur',2,'Tinea cruris','Tinea kruris','Tinea cruris','','tinea-cruris'],
  ['cand',1,'Kutane Kandidose','Kutanöz kandidiyaz','Cutaneous candidiasis','Candida Candidose','cutaneous-candidiasis'],
  ['vers',2,'Pityriasis versicolor','Pitriyazis versikolor','Pityriasis versicolor','Malassezia Tinea versicolor','pityriasis-versicolor']
]);
section('sti', ['Venerologie','Veneroloji','Venereology'], [
  ['syph',1,'Syphilis','Sifiliz','Syphilis','Lues frengi'],
  ['hpv',1,'Condylomata acuminata','Genital siğiller','Anogenital warts','HPV Feigwarzen'],
  ['gc',1,'Gonorrhö','Gonore','Gonorrhoea','gonorrhea Tripper'],
  ['ct',1,'Chlamydieninfektion','Klamidya enfeksiyonu','Chlamydial infection','Chlamydia trachomatis'],
  ['hiv',1,'Hautbefunde bei HIV','HIV enfeksiyonunda deri bulguları','Skin manifestations of HIV','AIDS']
]);
section('child', ['Pädiatrische Dermatologie','Pediatrik dermatoloji','Paediatric dermatology'], [
  ['imp',1,'Impetigo contagiosa','İmpetigo','Impetigo','Borkenflechte','impetigo'],
  ['var',1,'Varizellen','Suçiçeği','Varicella','Windpocken chickenpox'],
  ['fifth',2,'Ringelröteln','Beşinci hastalık','Erythema infectiosum','Parvovirus B19'],
  ['sixth',2,'Dreitagefieber','Altıncı hastalık','Roseola','Exanthema subitum'],
  ['scar',1,'Scharlach','Kızıl','Scarlet fever'],
  ['meas',1,'Masern','Kızamık','Measles','Morbilli'],
  ['kp',3,'Keratosis pilaris','Keratozis pilaris','Keratosis pilaris','Reibeisenhaut'],
  ['moll',2,'Mollusca contagiosa','Molluskum kontagiozum','Molluscum contagiosum','Dellwarzen','molluscum-contagiosum']
]);
section('hair', ['Haarerkrankungen','Saç hastalıkları','Hair disorders'], [
  ['aa',1,'Alopecia areata','Alopesi areata','Alopecia areata','AA kreisrunder Haarausfall','alopecia-areata'],
  ['aga',1,'Androgenetische Alopezie','Androgenetik alopesi','Androgenetic alopecia','AGA','androgenetic-alopecia'],
  ['te',1,'Telogenes Effluvium','Telojen effluviyum','Telogen effluvium'],
  ['ttm',2,'Trichotillomanie','Trikotillomani','Trichotillomania'],
  ['ae',2,'Anagenes Effluvium','Anajen effluviyum','Anagen effluvium']
]);
section('nail', ['Nagelerkrankungen','Tırnak hastalıkları','Nail disorders'], [
  ['np',1,'Nagelpsoriasis','Tırnak psoriazisi','Nail psoriasis','','nail-psoriasis'],
  ['nlp',2,'Nagel-Lichen-planus','Tırnak liken planusu','Nail lichen planus','','nail-lichen-planus'],
  ['par',1,'Chronische Paronychie','Kronik paronişi','Chronic paronychia','','chronic-paronychia'],
  ['club',2,'Uhrglasnägel und Trommelschlegelfinger','Çomak parmak','Digital clubbing'],
  ['spoon',2,'Koilonychie','Koilonişi','Koilonychia','Löffelnägel spoon nails'],
  ['nbar',2,'Beau-Reil-Furchen','Beau çizgileri','Beau lines'],
  ['nmel',1,'Longitudinale Melanonychie','Longitudinal melanonişi','Longitudinal melanonychia']
]);
section('vein', ['Phlebologie','Fleboloji','Phlebology'], [
  ['cvi',1,'Chronisch venöse Insuffizienz','Kronik venöz yetmezlik','Chronic venous insufficiency','CVI Varikose'],
  ['dvt',1,'Tiefe Venenthrombose','Derin ven trombozu','Deep vein thrombosis','TVT DVT'],
  ['compression',1,'Kompressionstherapie','Kompresyon tedavisi','Compression therapy']
]);
section('vascular', ['Gefäßerkrankungen','Damar hastalıkları','Vascular disorders'], [
  ['liv',2,'Livedo racemosa und Livedovaskulopathie','Livedo rasemoza ve livedoid vaskülopati','Livedo racemosa and livedoid vasculopathy'],
  ['lcv',1,'Kutane Kleingefäßvaskulitis','Kutanöz küçük damar vasküliti','Cutaneous small vessel vasculitis','LCV Leukozytoklasie'],
  ['pad',1,'Periphere arterielle Verschlusskrankheit','Periferik arter hastalığı','Peripheral arterial disease','pAVK PAD']
]);
section('occ', ['Berufsdermatologie','Mesleki dermatoloji','Occupational dermatology'], [
  ['bk',1,'Berufsdermatosen und BK-Verfahren','Mesleki dermatozlar ve Almanya’da BK süreci','Occupational dermatoses and the German BK process','BK 5101 Hautarztverfahren'],
  ['uv',2,'Beruflich bedingter Hautkrebs','Almanya’da mesleki deri kanseri','Occupational skin cancer in Germany','BK 5103']
]);
section('acute', ['Dermatologische Notfälle','Dermatolojik aciller','Dermatological emergencies'], [
  ['sjs',1,'Stevens-Johnson-Syndrom und toxische epidermale Nekrolyse','Stevens-Johnson sendromu ve toksik epidermal nekroliz','Stevens-Johnson syndrome and toxic epidermal necrolysis','SJS TEN Lyell SCAR'],
  ['eh',1,'Eczema herpeticatum','Egzama herpetikum','Eczema herpeticum','Kaposi'],
  ['nf',1,'Nekrotisierende Fasziitis','Nekrotizan fasiit','Necrotising fasciitis'],
  ['ssss',1,'Staphylokokkenbedingtes Lyell-Syndrom (SSSS)','Stafilokoksik haşlanmış deri sendromu','Staphylococcal scalded skin syndrome','Morbus Ritter'],
  ['tss',1,'Toxisches Schocksyndrom','Toksik şok sendromu','Toxic shock syndrome','TSS']
]);
section('hist', ['Dermatohistopathologie','Dermatopatoloji','Dermatopathology'], [
  ['iface',2,'Interface-Dermatitis','İnterfaz dermatiti','Interface dermatitis'],
  ['spong',1,'Spongiotische Dermatitis','Spongiyotik dermatit','Spongiotic dermatitis'],
  ['gran',2,'Granulomatöse Entzündung','Granülomatöz inflamasyon','Granulomatous inflammation']
]);
section('surg', ['Operative Dermatologie','Dermatolojik cerrahi','Dermatological surgery'], [
  ['bx',1,'Hautbiopsie und Exzision','Deri biyopsisi ve eksizyon','Skin biopsy and excision'],
  ['flap',2,'Lokale Lappenplastiken','Lokal flepler','Local flaps'],
  ['la',1,'Lokalanästhesie','Lokal anestezi','Local anaesthesia']
]);
section('photo', ['Physikalische Therapie und Phototherapie','Fiziksel tedavi ve fototerapi','Physical therapy and phototherapy'], [
  ['nb',1,'Schmalspektrum-UVB','Dar bant UVB','Narrowband UVB','NB-UVB'],
  ['puva',2,'Photochemotherapie','Fotokemoterapi','Photochemotherapy','PUVA'],
  ['cryo',1,'Kryotherapie','Kriyoterapi','Cryotherapy']
]);
section('system', ['Systemtherapie und Biologika','Sistemik tedavi ve biyolojik ajanlar','Systemic therapy and biologics'], [
  ['mtx',1,'Methotrexat und Laborkontrollen','Metotreksat ve laboratuvar izlemi','Methotrexate and laboratory monitoring','MTX'],
  ['bio',1,'Infektionsscreening vor Biologika','Biyolojik tedavi öncesi enfeksiyon taraması','Infection screening before biologics'],
  ['jak',2,'Risikobewertung bei JAK-Inhibitoren','JAK inhibitörlerinde risk değerlendirmesi','Risk assessment with JAK inhibitors']
]);
section('gene', ['Genodermatosen','Genodermatozlar','Genodermatoses'], [
  ['eb',2,'Hereditäre Epidermolysis bullosa','Kalıtsal epidermolizis bülloza','Inherited epidermolysis bullosa','EB'],
  ['ich',2,'Ichthyosen','İktiyozlar','Ichthyoses'],
  ['xp',3,'Xeroderma pigmentosum','Kseroderma pigmentozum','Xeroderma pigmentosum','XP']
]);
section('pig', ['Pigmentstörungen','Pigment bozuklukları','Pigment disorders'], [
  ['vit',1,'Vitiligo','Vitiligo','Vitiligo','Weißfleckenkrankheit','vitiligo'],
  ['mls',2,'Melasma','Melazma','Melasma','Chloasma'],
  ['solar',2,'Lentigo solaris','Solar lentigo','Solar lentigo','Altersfleck','solar-lentigo','case-g21-04']
]);
section('wound', ['Wundversorgung','Yara bakımı','Wound care'], [
  ['ulcer',1,'Ulcus cruris venosum','Venöz bacak ülseri','Venous leg ulcer'],
  ['pressure',1,'Dekubitus','Bası yarası','Pressure injury'],
  ['debrid',2,'Wunddébridement','Yara debridmanı','Wound debridement']
]);
section('test', ['Diagnostische Verfahren','Tanı yöntemleri','Diagnostic procedures'], [
  ['us',1,'Sonografie der Haut und Lymphknoten','Deri ve lenf nodu ultrasonografisi','Skin and lymph node ultrasonography','Ultraschall Sonographie'],
  ['dif',1,'Direkte Immunfluoreszenz','Direkt immünfloresan','Direct immunofluorescence','DIF'],
  ['koh',1,'Mykologisches Nativpräparat','Direkt mikolojik inceleme','Direct microscopy for fungi','KOH Kalilauge']
]);
