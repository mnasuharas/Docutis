/* TASLAK — KLİNİSYEN İNCELEMESİ GEREKLİ. Türkçe metin hekim tarafından incelenmemiştir. */
(function (root) {
  "use strict";
  (root.DDX_I18N = root.DDX_I18N || {}).tr = {
    ui: {
      title: "Ayırıcı Tanı Eğitmeni", tagline: "Bu lezyon neden başka bir tanıya benziyor ve hangi bulgular ayırmaya yardımcı oluyor?",
      prototype: "Araştırma prototipi v0.1", draftLocal: "Taslak – klinisyen incelemesi gerekli.",
      disclaimer: "Yalnızca eğitim amaçlıdır. Tanı aracı değildir; klinik değerlendirmenin, histopatolojinin veya güncel kılavuzların yerini tutmaz.",
      sessionOnly: "İlerleme yalnızca bu sekmede tutulur; sekmeyi kapatınca veya yenileyince silinir.",
      language: "Dil", mode: "Öğrenme modu", difficulty: "Zorluk", group: "Tanı grubu", allLevels: "Tüm düzeyler", allGroups: "Tüm gruplar",
      level1: "Temel", level2: "Orta", level3: "İleri", start: "Oturumu başlat", available: "{n} uygun alıştırma", none: "Bu seçime uyan alıştırma yok. Filtrelerden birini genişletin.",
      modeA: "Yan yana karşılaştırma", modeAd: "Tanısı gizlenmiş iki lezyon. Sorulan tanıyı bulun.",
      modeB: "Ayırt ettirici ipucunu bul", modeBd: "En çok yol gösteren, kayıtlı bulguyu seçin.",
      modeC: "Rehberli karşılaştırma", modeCd: "Önce ilk izleniminizi belirtin, ardından ayrıntılı karşılaştırmayı inceleyin.",
      modeD: "Tanısal belirsizlik", modeDd: "Görüntülerin bir tanıyı destekleyip desteklemediğine karar verin.",
      exit: "Oturumu bitir", progress: "Alıştırma {i} / {n}", caseA: "Olgu A", caseB: "Olgu B", dermoscopy: "Dermoskopi", clinical: "Klinik fotoğraf",
      imageAlt: "{case}, {modality}, tanı gizli", imageAltDone: "{case}, {modality}, kayıtlı tanı: {dx}", imageError: "Bu görüntü yüklenemedi.",
      zoomIn: "Yakınlaştır", zoomOut: "Uzaklaştır", reset: "Görünümü sıfırla", enlarge: "Büyüt", close: "Kapat", switchTo: "{case} görüntüsüne geç", showCase: "Gösterilecek olgu",
      viewerHelp: "+ ve − ile yakınlaştırın, ok tuşlarıyla kaydırın, 0 ile sıfırlayın. Yakınlaştırdıktan sonra görüntüyü sürükleyebilirsiniz.",
      letterNote: "Görüntünün üzerindeki basılı harf, kaynak şeklin panel harfidir. Olgu A veya Olgu B ile ilgisi yoktur.",
      arrowNote: "Her iki görüntüdeki renkli okları kaynak yazarları eklemiştir. Docutis işaretlemesi değildir.",
      qA: "Hangi olgunun kayıtlı tanısı “{dx}”?", qB: "Olgulardan birinin kayıtlı tanısı “{dx1}”, diğerininki “{dx2}”. Bu iki görüntüyü ayırmada en çok hangi bulgu işe yarar?",
      qC: "İlk izlenim: Hangi olgunun kayıtlı tanısı “{dx}”?", qD: "“{dx1}” mi, “{dx2}” mi? Bu görüntüler neyi destekliyor?",
      optA: "Olgu A", optB: "Olgu B", optUnsure: "Bu görüntülerle karar veremiyorum", optDA: "Olgu A için “{dx}” daha olası", optDB: "Olgu B için “{dx}” daha olası", optDU: "Yalnızca bu görüntülerle güvenilir bir ayrım yapılamaz",
      confidence: "Ne kadar eminsiniz?", low: "Az", medium: "Orta", high: "Çok", check: "Yanıtı kontrol et", needBoth: "Önce bir yanıt ve emin olma düzeyi seçin.",
      correct: "Kayıtlı bulgularla uyumlu", incorrect: "Kayıtlı bulgularla uyumlu değil", cautious: "Temkinli bir yanıt",
      cautiousText: "Klinikte temkinli davranmak savunulabilir. Ancak bu iki görüntüde kayıtlı bir bulgu taraflardan birini destekliyor.",
      overcall: "Görüntülerin izin verdiğinden fazla kesinlik", overcallHit: "Seçiminiz kayıtlı tanıyla örtüşüyor, ancak kayıtlı bulgular bu sonuca varmak için yeterli değil.", overcallMiss: "Seçiminiz kayıtlı tanıyla örtüşmüyor. Kayıtlı bulgular da güvenilir bir ayrıma izin vermiyor.",
      impression: "İlk izleniminiz kaydedildi", impressionText: "Rehberli karşılaştırma puanlanmaz. İzleniminizi aşağıdaki bulgularla karşılaştırın.",
      yourAnswer: "Yanıtınız", recorded: "Kayıtlı tanı", highWrong: "Çok emindiniz. Yeniden bakmaya en çok değen hatalar bunlardır.",
      whyOptions: "Seçenekler neden uygun veya uygun değil", best: "En yararlı", notBest: "Daha az yararlı",
      compare: "Rehberli karşılaştırma", whySimilar: "Neden birbirine benziyorlar", shared: "Ortak bulgular", differences: "Bu iki görüntüdeki farklar", clue: "Kayıtlı en yararlı ipucu", noClue: "Kayıtlı hiçbir bulgu bu iki görüntüyü güvenilir biçimde ayırmıyor.",
      misleading: "Yanıltabilecek noktalar", trap: "Sık yapılan hata", uncertainty: "Kalan belirsizlik", limits: "Bu görüntülerin sınırları", takeHome: "Akılda kalsın",
      general: "Literatürden genel bilgi", generalNote: "Bu bölüm hastalıkları genel olarak anlatır; bu iki olgunun bulgularını tanımlamaz.",
      evidence: "Kanıt ve görüntü kaynağı", references: "Kaynaklar", caseId: "Olgu kimliği", pairId: "Karşılaştırma kimliği", site: "Yerleşim", verification: "Tanı doğrulaması", sourceNote: "Özgün kaynak notu (İngilizce)", licence: "Lisans", source: "Kaynak", changes: "Görüntü işleme", review: "Klinik inceleme durumu", notReviewed: "Klinisyen tarafından incelenmedi", objective: "Öğrenme hedefi",
      next: "Sonraki alıştırma", finish: "Özeti göster", summary: "Oturum özeti", sumDone: "Yanıtlanan", sumCorrect: "Bulgularla uyumlu", sumCautious: "Temkinli", sumReview: "Tekrar edilecek", sumHigh: "Çok emin olunan uyumsuz yanıt", sumUnscored: "Puanlanmayan izlenim",
      sumNote: "Bu sayılar yalnızca bu oturuma aittir; mesleki yeterlilik ölçüsü değildir.", repeat: "{n} alıştırmayı tekrarla", newSession: "Yeni oturum", item: "Alıştırma", result: "Sonuç", conf: "Emin olma", allClear: "Bu oturumda tekrar edilecek alıştırma yok.",
      tierLesion: "Histopatoloji, kaynak yayında bu lezyon için bildirilmiş", tierStudy: "Histopatoloji çalışmanın geneli için belirtilmiş; bu görüntü için ayrıca belirtilmemiş", tierDataset: "Histopatoloji veri kümesi kaydında yer alıyor; rapor ve preparatlar mevcut değil", tierLabel: "Yalnızca kaynak tanısı var; histopatoloji belgelenmemiş", tierUnspecified: "Histopatoloji belirtilmiş, ancak kaynağı izlenemiyor",
      creditLater: "Görüntü kaynakları ve lisanslar yanıtla birlikte gösterilir.", answered: "Yanıtlandı", chosen: "Seçiminiz", modality: "Görüntüleme yöntemi", skip: "İçeriğe geç",
      translation: "Türkçe metin klinisyen incelemesinden geçmemiştir. Tereddüt halinde İngilizce kaynak metni esas alın."
    },
    groups: {
      "mel-nevus": "Melanom – melanositik nevüs", "mel-sk": "Melanom – seboreik keratoz", "bcc-mel": "Pigmente BHK – melanom", "lm-lentigo": "Lentigo maligna / melanoma in situ – lentigo", "lm-pak": "Lentigo maligna – pigmente aktinik keratoz",
      "df-nevus": "Dermatofibrom – melanositik nevüs", "bcc-sgh": "BHK – sebase hiperplazi", "mel-pink-bcc": "Amelanotik melanom – BHK", "scc-ka": "SHK – keratoakantom", "ak-scc": "Aktinik keratoz – SHK", "vasc-mel": "Vasküler lezyon – melanom",
      "nail-blood": "Subungual hemoraji – tırnak melanomu", "nail-band": "Tırnak matriksi nevüsü – subungual melanoma in situ", "acral": "Akral nevüs – akral melanoma in situ", "bcc-tb": "BHK – trikoblastom"
    },
    sites: {
      "case-g25-01": "Sağ uyluk", "case-g25-02": "Sağ bacak", "case-m20261224-17": "Sırt", "case-m20261224-18": "Sırt", "case-b20261203-10": "Üst ekstremite", "case-b20261203-12": "Sırt",
      "case-d20261224-13": "Baş-boyun", "case-d20261224-14": "Baş-boyun", "case-s20261204-01": "Sırt", "case-s20261204-02": "Gövde ön yüzü", "case-b20261203-07": "Sırt", "case-b20261203-09": "Sırt",
      "case-g25-05": "Yüz, periorbital", "case-g25-06": "Yüz, üst göz kapağı", "case-g30-01": "Yüz, göz altı yanak", "case-m20261224-21": "Baş-boyun", "case-m20261224-22": "Baş-boyun", "case-b20261203-22": "Alt ekstremite", "case-b20261203-14": "Alt ekstremite",
      "case-bcc-nodular-dermoscopy": "Belirtilmemiş", "case-g21-08": "Göğüs", "case-g25-03": "Saçlı deri, verteks", "case-x20261203-09": "Baş-boyun", "case-b20261203-15": "Üst ekstremite", "case-g18-16": "Belirtilmemiş", "case-x20261203-06": "Baş-boyun", "case-x20261203-01": "Baş-boyun",
      "case-b20261203-16": "Alt ekstremite", "case-b20261203-19": "Baş-boyun", "case-d20261224-09": "Gövde ön yüzü", "case-d20261224-10": "Belirtilmemiş", "case-g26-07": "Ayak başparmağı, tırnak ünitesi", "case-g27-06": "Tırnak ünitesi, parmak belirtilmemiş", "case-b20261203-01": "Tırnak ünitesi", "case-g27-05": "El tırnağı",
      "case-g26-03": "Ayak tabanı", "case-g26-02": "Topuk, ayak tabanı", "case-b20261203-03": "Burun kanadı", "case-b20261203-02": "Burun kanadı"
    },
    dx: {
      "case-g25-01": "Melanoma in situ", "case-g25-02": "Sitolojik atipili lentijinöz melanositik nevüs", "case-m20261224-17": "Melanoma in situ", "case-m20261224-18": "Atipik melanositik nevüs", "case-b20261203-10": "Melanom, alt tipi belirtilmemiş", "case-b20261203-12": "Melanositik nevüs",
      "case-d20261224-13": "Kutanöz melanom", "case-d20261224-14": "Seboreik keratoz", "case-s20261204-01": "Kutanöz melanom", "case-s20261204-02": "Seboreik keratoz", "case-b20261203-07": "Bazal hücreli karsinom", "case-b20261203-09": "Melanom, alt tipi belirtilmemiş",
      "case-g25-05": "Lentigo maligna (melanoma in situ)", "case-g25-06": "Solar lentigo", "case-g30-01": "Pigmente aktinik keratoz", "case-m20261224-21": "Melanoma in situ", "case-m20261224-22": "Lentigo, tipi belirtilmemiş", "case-b20261203-22": "Dermatofibrom", "case-b20261203-14": "Melanositik nevüs",
      "case-bcc-nodular-dermoscopy": "Nodüler bazal hücreli karsinom", "case-g21-08": "Sebase hiperplazi", "case-g25-03": "Nodüler melanom, amelanotik", "case-x20261203-09": "Bazal hücreli karsinom", "case-b20261203-15": "Kutanöz skuamöz hücreli karsinom, alt tipi belirtilmemiş", "case-g18-16": "Keratoakantom",
      "case-x20261203-06": "Skuamöz hücreli karsinom", "case-x20261203-01": "Aktinik keratoz", "case-b20261203-16": "Kutanöz skuamöz hücreli karsinom, alt tipi belirtilmemiş", "case-b20261203-19": "Aktinik keratoz", "case-d20261224-09": "Kutanöz melanom", "case-d20261224-10": "Anjiyokeratom",
      "case-g26-07": "Tırnak ünitesi melanomu", "case-g27-06": "Subungual hemoraji", "case-b20261203-01": "Subungual melanoma in situ", "case-g27-05": "Tırnak matriksi nevüsü", "case-g26-03": "Akral lentijinöz melanoma in situ", "case-g26-02": "Akral melanositik nevüs", "case-b20261203-03": "Nodülo-infiltratif bazal hücreli karsinom", "case-b20261203-02": "Trikoblastom"
    },
    pairs: {
      "ddx-001": {
        objective: "Atipik pigment ağının tanıyı ne zaman belirleyemediğini görmek.",
        whySimilar: "İkisi de alt ekstremitede küçük kahverengi maküller. Kaynak yazarları her iki lezyonda da pigment ağını atipik olarak tanımlıyor.",
        shared: ["Merkeze doğru koyulaşan ve kalınlaşan düzensiz kahverengi ağ", "Düzensiz sınır"],
        target: ["Koyu merkezde az sayıda küçük koyu nokta", "Bir kenarda ayrı duran kahverengi lob"],
        other: ["Benzer ağ yapısı; koyu nokta kaydedilmemiş", "Hava kabarcıkları ve kıllar ağın bir bölümünü örtüyor"],
        misleading: ["Merkezdeki noktalar az sayıda ve yalnızca olası olarak kaydedilmiş. Bunlardan kural çıkarılamaz."],
        trap: "Atipik ağı melanomun kanıtı saymak ya da bir lezyonun benign çıkmasına güvenip sonrakini önemsememek.",
        uncertainty: "Bu iki lezyonu dermoskopi değil, histopatoloji ayırdı. İkisi de eksize edildi.",
        limits: "Tek bir yayından, düşük çözünürlüklü iki görüntü. Takip görüntüsü yok.",
        takeHome: "Atipik ağ histopatolojik inceleme için yeterli bir gerekçedir; sonucu önceden söylemez.",
        general: "1285 düz pigmente lezyonu inceleyen bir çalışmada atipik ağ, melanoma in situ ile ilişkiliydi. Yalnızca eksize edilen nevüslerle karşılaştırıldığında ise güçlü gösterge olarak düzensiz hiperpigmente alanlar ve belirginleşmiş deri çizgileri kaldı."
      },
      "ddx-002": {
        objective: "Daha dikkat çekici lezyonun tanıyı kendine çektiğini fark etmek.",
        whySimilar: "İkisi de sırtta yer alan, kenarında daha açık alanlar bulunan koyu kahverengi lezyonlar.",
        shared: ["Ağırlıklı olarak koyu kahverengi", "Periferde daha açık alanlar"],
        target: ["Kenara doğru kızıl kahverengiye dönen büyük oval lezyon", "Merkezde ince açık çizgiler, sol altta sarımsı kahverengi bir köşe"],
        other: ["Köşeli sınırlı dar lezyon", "Merkez dışında birleşen koyu alanlar, iki uçta daha açık bölgeler"],
        misleading: ["Kontrastı daha güçlü ve sınırı daha köşeli olan lezyon nevüs."],
        trap: "Daha ürkütücü görünen görüntünün melanom olması gerektiğini varsaymak.",
        uncertainty: "Kayıtlardaki farklar biçim ve renkle ilgili. Hiçbiri bu çift için geçerliliği gösterilmiş bir ayırt ettirici bulgu değil.",
        limits: "Yalnızca dermoskopi var. Klinik genel görünüm, değişim öyküsü ve hastanın diğer nevüsleriyle karşılaştırma yok.",
        takeHome: "Görüntüler tanıyı açıklamıyorsa bunu açıkça söyleyin ve eksik olanı tamamlayın: klinik bağlam, karşılaştırma lezyonları veya doku.",
        general: "Avrupa kılavuzu, melanom şüphesinde her zaman histopatolojik inceleme gerektiğini belirtir. Yüksek riskli hastalarda ardışık dijital dermoskopi erken tanıya katkı sağlayabilir."
      },
      "ddx-003": {
        objective: "Yalnızca kahverengi pigmenti değil, pembe alanları ve geçişleri de değerlendirmek.",
        whySimilar: "İkisinde de lezyonun tamamını çevreleyen keskin bir sınır olmadan silik açık kahverengi pigment var.",
        shared: ["En azından bir bölümünde sınırı silik kahverengi pigment"],
        target: ["Yaygın pembe alanlar ve yama tarzında kahverengi pigment", "Alanlar arasında belirsiz geçişler"],
        other: ["Tek bir kıvrık kahverengi bant", "Bant kenara doğru açık kahverengiye dönüyor"],
        misleading: ["Soluk pigment zararsız görünür ve lezyonun gerçek yaygınlığını gizleyebilir.", "İki görüntünün renk tonu farklı."],
        clue: "Yama tarzında kahverengi pigmentle birlikte yaygın pembe alanlar; diğerinde ise düzenli biçimde solan tek bir bant.",
        trap: "Az pigmenti düşük riskle eş tutmak.",
        uncertainty: "Pembe renk özgül değildir; inflamasyon veya irritasyonda da görülür.",
        limits: "Yerleşim ve ışık farklı. Melanomun alt tipi ve kalınlığı kayıtlı değil.",
        takeHome: "Az pigmentli bir lezyonda pembe alan da kahverengi alan kadar dikkat ister.",
        general: "Belirgin pigment içermeyen melanomlarda dermoskopinin doğruluğu, daha pigmente melanomlara göre düşüktür. Çok merkezli geniş bir çalışmada düzensiz biçimli depigmentasyon, çok sayıda renk ve merkezde yoğunlaşan damarlar pozitif belirleyiciler arasındaydı.",
        options: [
          ["Yama tarzında kahverengi pigmentle birlikte yaygın pembe alanlar", "Yalnızca bir görüntüde kayıtlı. Karışık yapılı, sınırı belirsiz bir lezyonu tanımlar ve buradaki en yararlı farktır."],
          ["Sınırı silik kahverengi pigment", "Her iki görüntüde de kayıtlı olduğu için ayırt ettirmez."],
          ["Periferde düzensiz çizgilenmeler", "Bilinen bir dermoskopi ölçütü, ancak bu görüntülerin hiçbirinde kayıtlı değil."],
          ["Fotoğraftaki mavimsi renk tonu", "Işık ve kamera ayarından kaynaklanır; derinin özelliği değildir."]
        ]
      },
      "ddx-004": {
        objective: "Saçlı bölgedeki kabarık kahverengi bir lezyonu renk çeşitliliği ve sınır açısından sorgulamak.",
        whySimilar: "İkisi de kıllı deride kabarık kahverengi lezyonlar. Gözden kaçabilir veya seboreik keratoz sanılabilirler.",
        shared: ["Kabarık kahverengi lezyon", "Görüntü alanını kesen kıllar"],
        target: ["Kahverengi, mavi-gri ve siyah alanlar bir arada", "Düzensiz kenar, koyu noktalar ve çevrede ayrı pigment odakları"],
        other: ["Birbirine komşu, eşit tonda kahverengi alanlar", "Keskin kenar ve küçük açık renkli skuamlar; mavi-gri alan görülmüyor"],
        misleading: ["Pürtüklü yüzey keratozu düşündürür, ancak melanomu dışlamaz."],
        clue: "Düzensiz kenarla birlikte mavi-gri ve siyah alanlar.",
        trap: "Saçlı bölgedeki her kabarık kahverengi lezyona seboreik keratoz demek.",
        uncertainty: "Tek bir görüntüde mavi-gri alanın bulunmaması lezyonun benign olduğunu kanıtlamaz.",
        limits: "Kıllar her iki lezyonun bir bölümünü örtüyor. Işık koşulları farklı.",
        takeHome: "Keratoz sanılan bir lezyonda mavi-gri ve siyah varsa benign demeden önce durun.",
        general: "Seboreik keratoza benzeyen ve histolojik olarak kanıtlanmış 134 melanomun %17,9’u dermoskopide de keratoz gibi görünüyordu. Çok değişkenli analizde doğru tanıyla anlamlı ilişki gösteren tek bulgu mavi-siyah renk işaretiydi.",
        options: [
          ["Düzensiz kenarla birlikte mavi-gri ve siyah alanlar", "Bir görüntüde kayıtlı, diğerinde ise görülmediği açıkça belirtilmiş. Kayıtlı en güçlü fark budur."],
          ["Kabarık kahverengi yüzey", "Her iki lezyonda da var."],
          ["Çok sayıda milia benzeri kist", "Genel olarak keratoz için tipik bir ipucu, ancak iki görüntüde de kayıtlı değil."],
          ["Lezyonun üzerinden geçen kıllar", "Lezyonun değil, bölgenin özelliğidir. Yapıları örtebilir."]
        ]
      },
      "ddx-005": {
        objective: "Lezyonları ne kadar çarpıcı göründüklerine göre sınıflandırmaktan kaçınmak.",
        whySimilar: "İkisi de gövdede, güneş hasarlı deride, koyu kahverengi-gri bir odak içeren pigmente lezyonlar.",
        shared: ["Koyu kahverengi-gri odak", "Lezyonun içinde veya çevresinde ince damarlar"],
        target: ["Merkezi daha koyu, asimetrik kahverengi-gri alan", "Yanında silik açık kahverengi pigment yamaları"],
        other: ["Geniş, sıcak açık kahverengi, düzensiz sınırlı plak; merkez dışında koyu bir küme", "Çok küçük açık renkli noktalar"],
        misleading: ["Daha büyük, daha çok renkli ve koyu odağı daha belirgin olan lezyon keratoz.", "Melanom ise küçük ve gösterişsiz."],
        trap: "Daha büyük ve daha renkli lezyonu melanom olarak seçmek.",
        uncertainty: "Çok küçük açık renkli noktalar kayıtlı, ancak milia benzeri kist olarak adlandırılmamış. Keratoz kanıtı sayılmamalı.",
        limits: "Farklı iki hasta ve farklı yerleşimler. Preparatlar ve raporlar mevcut değil.",
        takeHome: "Küçük ve gösterişsiz lezyon melanom olabilir; keratoz da ürkütücü görünebilir.",
        general: "Melanom ve seboreik keratoz dermoskopide ortak yüzey özellikleri gösterebilir. Keratoz benzeri melanomlardan oluşan bir seride komedon benzeri açıklıklar %30,5, milia benzeri kistler %22,4 oranında görüldü."
      },
      "ddx-006": {
        objective: "Mavi-gri ve koyu alanların yalnızca varlığını değil, dizilimini de değerlendirmek.",
        whySimilar: "Sırttaki iki lezyonda da mavi-gri ve kahverengi tonlar içeren birden çok koyu alan var.",
        shared: ["Aralarında daha açık bölgeler bulunan birden çok koyu alan", "Mavi-gri ve kahverengi tonlar"],
        target: ["Birbirinden ayrı, koyu mavi-gri ile kahverengi arası kümeler", "Kümeler arasında pembe doku"],
        other: ["Birden çok düzensiz koyu alan", "Mavi-gri, kahverengi ve pembe tonlar yan yana"],
        misleading: ["Mavi-gri renk her iki lezyonda da var."],
        clue: "Pembe dokuyla birbirinden ayrılan mavi-gri ile kahverengi arası kümeler.",
        trap: "Mavi-griyi melanomla eş anlamlı görmek.",
        uncertainty: "Kayıtta kümelerden söz ediliyor; ovoid yuva veya akçaağaç yaprağı benzeri alan adı kullanılmıyor. BHK alt tipi de belirtilmemiş.",
        limits: "Tek görüntüler. İki kayıtta da damar tanımlanmamış.",
        takeHome: "Mavi-gri pigment gördüğünüzde dağılımını ve pigment ağının bulunup bulunmadığını sorgulayın.",
        general: "Pigmente BHK için klasik model, pigment ağının bulunmamasını ve en az bir pozitif özelliği arar: büyük mavi-gri ovoid yuvalar, akçaağaç yaprağı benzeri alanlar veya arborizan damarlar gibi. Test kümesinde invaziv melanoma karşı özgüllük %93 bulundu.",
        options: [
          ["Aralarında pembe doku bulunan ayrı koyu kümeler", "Bir görüntüde kayıtlı. Diğerinde farklı tonların yan yana geldiği düzensiz koyu alanlar var."],
          ["Mavi-gri renk", "Her iki görüntüde de kayıtlı. Renk tek başına karar verdirmez."],
          ["Tekerlek parmağı benzeri alanlar", "Bilinen bir yapı, ancak iki görüntüde de kayıtlı değil."],
          ["Birden fazla koyu alan", "Her iki lezyonda da birden çok koyu alan var."]
        ]
      },
      "ddx-007": {
        objective: "Yüzde psödo-ağa güvenmek yerine folikül açıklıklarının çevresinde gri renk aramak.",
        whySimilar: "İkisi de göz çevresinde düz kahverengi lezyonlar. Folikül açıklıkları pigmenti bölerek psödo-ağ görünümü oluşturuyor.",
        shared: ["Güneş hasarlı yüz derisinde düz kahverengi lezyon", "Açık renkli folikül açıklıklarıyla bölünen pigment"],
        target: ["Birçok açıklığın çevresinde gri ve gri-kahverengi noktalar (olası olarak kaydedilmiş)", "Bir tarafta daha yoğun ve koyu pigment"],
        other: ["Açıklıkların çevresinde turuncu-kahverengi pigment", "Gri nokta görülmüyor; kenarda ince damarlar ve beyaz skuam"],
        misleading: ["Yüzdeki psödo-ağ her iki lezyonda da var."],
        clue: "Folikül açıklıklarının çevresindeki gri noktalar.",
        trap: "Yüzdeki psödo-ağı görüp rahatlamak.",
        uncertainty: "Gri noktalar yalnızca bazı alanlarda net. Diğer görüntüde görülmemeleri lentigo malignayı dışlamaz.",
        limits: "Histopatoloji her panel için ayrı ayrı değil, çalışmanın geneli için belirtilmiş.",
        takeHome: "Folikül çevresindeki gri renk daha dikkatli bakmayı ve düşük bir biyopsi eşiğini gerektirir.",
        general: "Yüz lezyonlarından oluşan bir seride lentigo malignanın başlıca özellikleri asimetrik pigmente folikül açıklıkları, koyu romboid yapılar ile arduvaz grisi nokta ve globüllerdi. Başka bir seride lentigo maligna olgularının %88,6’sında gri renk vardı.",
        options: [
          ["Folikül açıklıklarının çevresindeki gri noktalar", "Bir görüntüde kayıtlı, diğerinde görülmüyor. Kesinlik düzeyi “olası” olarak kaydedilmiş."],
          ["Açık renkli folikül açıklıklarıyla bölünen pigment", "Bu psödo-ağ görünümü iki görüntüde de var."],
          ["Koyu romboid yapılar", "Genel olarak önemli bir ölçüt, ancak iki görüntüde de kayıtlı değil."],
          ["Kenardaki basılı ölçek", "Fotoğrafın parçasıdır, deri bulgusu değildir."]
        ]
      },
      "ddx-008": {
        objective: "Yüzde birbirine benzeyen iki lezyonu dikkatle ayırmak ve kalan örtüşmeyi kabul etmek.",
        whySimilar: "İkisi de güneş hasarlı deride, psödo-ağ gösteren düz kahverengi periorbital lezyonlar.",
        shared: ["Folikül açıklıklarıyla bölünen kahverengi pigment", "Güneş hasarlı yüz derisi"],
        target: ["Birçok açıklığın çevresinde gri ve gri-kahverengi noktalar (olası olarak kaydedilmiş)", "Bir tarafta daha koyu ve yoğun pigment"],
        other: ["Folikül açıklıklarını koruyan homojen kahverengi retiküler pigment", "Gri nokta görülmüyor; kızarık zeminde ince damarlar"],
        misleading: ["Pigmente aktinik keratoz, lentigo malignayı taklit etmesiyle bilinir. Bu yanılgı iki yönde de olabilir."],
        clue: "Folikül çevresinde gri noktalar ve tek taraflı yoğunluk; diğerinde ise açıklıkları koruyan homojen kahverengi pigment.",
        trap: "Yüzdeki her psödo-ağı lentigo maligna saymak ya da gri renk görülmeyince lezyonu temize çıkarmak.",
        uncertainty: "İki tanının ortak özelliği çoktur. Bu görüntü çifti bir kural değil, tek bir örnek sunuyor.",
        limits: "Histopatoloji çalışma düzeyinde belirtilmiş. Palpasyonda hissedilen pürüzlülük görüntüden değerlendirilemez.",
        takeHome: "Burada bir tanıya ağırlık vermek makuldür; yalnızca görüntüye dayanmak değildir.",
        general: "Çok merkezli bir karşılaştırmada gri romboid yapılar, seçilemeyen foliküller ve yoğun pigmentasyon lentigo maligna lehineydi. Beyaz halkalar, skuam ve kırmızı renk ise pigmente aktinik keratoz lehineydi. Yazarlar, dermoskopinin bu ayrımdaki doğruluğunu sınırlı olarak nitelendiriyor.",
        options: [
          ["Folikül çevresinde gri noktalar ve bir tarafta yoğunlaşan pigment", "Bir görüntüde kayıtlı. Diğerinde gri nokta olmadan homojen kahverengi pigment var."],
          ["Kahverengi psödo-ağ", "İki görüntüde de var ve yüz derisi için tipik."],
          ["Beyaz halkalar", "Literatürde yararlı bir bulgu, ancak iki görüntüde de kayıtlı değil."],
          ["Göz çevresi yerleşimi", "Her iki lezyon da periorbital."]
        ]
      },
      "ddx-009": {
        objective: "Düz, açık kahverengi bir lezyonun tek bir dermoskopi görüntüsüyle sınıflandırılamayabileceğini kabul etmek.",
        whySimilar: "İkisi de baş-boyun bölgesinde, yineleyen açık renkli açıklıklar içeren geniş, açık kahverengi lezyonlar.",
        shared: ["Geniş, açık kahverengi, düz görünümlü lezyon", "Yineleyen küçük yuvarlak açık renkli açıklıklar"],
        target: ["Pembe deri adacıklarını çevreleyen kıvrımlı, oldukça net sınır", "Alt bölümde biraz daha koyu birkaç odak"],
        other: ["Kısa koyu kılların arasında düzensiz sınır", "Açıklıkları birleştiren koyu gri çizgi yok"],
        misleading: ["Melanoma in situnun homojen açık kahverengisi zararsız görünüyor."],
        trap: "Kuşku sürdüğü halde baştaki düz kahverengi lezyona doku almadan lentigo demek.",
        uncertainty: "Daha koyu odaklar çok silik. Melanoma in situ kaydında gri renkten söz edilmiyor; yani alışıldık uyarı rengi yok.",
        limits: "Yalnızca dermoskopi var. Kaynak, lentigonun tipini belirtmiyor; melanomu da lentigo maligna olarak adlandırmıyor.",
        takeHome: "Klasik ölçütlerin görülmemesi melanoma in situyu dışlamaz.",
        general: "Gri renk lentigo malignada sıktır, ancak her zaman bulunmaz. 201 olguluk bir seride yaklaşık her dokuz olgunun birinde yoktu."
      },
      "ddx-010": {
        objective: "Alt ekstremitede klasik merkez-periferi paternini tanımak ve sınırlarını bilmek.",
        whySimilar: "İkisi de alt ekstremitede küçük kahverengimsi lezyonlar.",
        shared: ["Alt ekstremitede küçük, yuvarlağa yakın lezyon", "Açık-orta kahverengi renk"],
        target: ["Merkezde açık renkli yuvarlak alan", "Oldukça düzenli açık kahverengi hale"],
        other: ["Büyük ölçüde homojen kahverengi merkez", "Biraz daha yumuşak geçişli kenar"],
        misleading: ["Merkeze bakılmazsa kahverengi kenar melanositik lezyon düşündürebilir."],
        clue: "Düzenli açık kahverengi haleyle çevrili açık renkli merkez.",
        trap: "Yalnızca kenarın rengine bakıp merkezi değerlendirmemek.",
        uncertainty: "Açık renkli merkez özgül değildir. Skar ve regresyon da açık renkli görünebilir.",
        limits: "Sertlik ve çukurlaşma (dimple) belirtisi ancak palpasyonla değerlendirilir.",
        takeHome: "Alt ekstremitede merkezle periferi karşılaştırın, ardından palpe edin.",
        general: "412 dermatofibromda en sık patern merkezi beyaz alan ve periferik pigment ağıydı, ancak olguların yalnızca %34,7’sini oluşturuyordu. Diğer paternler arasında melanomu taklit edenler de vardı.",
        options: [
          ["Düzenli açık kahverengi haleyle çevrili açık renkli merkez", "Bir görüntüde kayıtlı. Diğerinin merkezi homojen kahverengi."],
          ["Kahverengi renk", "Her iki görüntüde de var."],
          ["Atipik pigment ağı", "İki görüntüde de kayıtlı değil."],
          ["Alt ekstremite yerleşimi", "Her iki lezyon da alt ekstremitede; yerleşim ayırt ettirmiyor."]
        ]
      },
      "ddx-011": {
        objective: "Pembe veya deri renginde papüllerde damarları ve zemin yapısını karşılaştırmak.",
        whySimilar: "İkisi de küçük, pembe veya deri renginde papüller olarak görülebilir ve ikisinde de damar izlenebilir.",
        shared: ["Düzenli pigment ağı tanımlanmamış", "Pembe-sarımsı zemin"],
        target: ["Lezyonu kat eden dallanan, telanjiektatik damarlar", "Yarı saydam-pembe zemin"],
        other: ["Kümelenmiş sarı-beyaz lobüller", "Görüntü alanında gruplanmış birkaç lezyon"],
        misleading: ["Papülün yanında bir damar görülmesi lezyonu BHK yapmaz."],
        clue: "Lezyonu kat eden dallanan damarlar; diğerinde ise kümelenmiş sarı-beyaz lobüller.",
        trap: "Her parlak papüle BHK, her sarımsı papüle sebase hiperplazi demek.",
        uncertainty: "İki görüntü için de belgelenmiş histopatoloji yok. Tanılar kaynak yazarlarına ait.",
        limits: "Sebase hiperplazi göğüste ve çizgisel dizilimli; bu alışılmadık bir tablo. BHK’nin yerleşimi belirtilmemiş.",
        takeHome: "Papülü adlandırmadan önce damarları ve zemini tanımlayın.",
        general: "Bir çalışmada damar izlenen BHK’lerin %82,1’inde, bir sistematik derlemede ise BHK’lerin %59’unda arborizan damar bildirildi. Bir sebase hiperplazi serisinde sarımsı beyaz lobüler yapılar 31 hastanın tümünde, taç damarlar yaklaşık üçte birinde vardı.",
        options: [
          ["Lezyonu kat eden dallanan damarlar", "Bir görüntüde kayıtlı. Diğeri sarı-beyaz lobüllerle tanımlanmış."],
          ["Pembe zemin", "Özgül değil ve bir ölçüde iki görüntüde de var."],
          ["Mavi-gri ovoid yuvalar", "Pigmente BHK için tipik, ancak iki görüntüde de kayıtlı değil."],
          ["Kenardaki jel kabarcığı", "Temas sıvısından kaynaklanan bir artefakt."]
        ]
      },
      "ddx-012": {
        objective: "Pembe bir papülde damar morfolojisini doğru tanımlamak.",
        whySimilar: "İkisi de baş-boyun bölgesinde, damarları görülen, küçük krutlu ve kahverengi ağ içermeyen pembe kabarık lezyonlar.",
        shared: ["Kahverengi ağ içermeyen pembe alan", "Görülebilen damarlar", "Küçük krut"],
        target: ["Kısa ve düzensiz kıvrımlar yapan ince mor-kırmızı çizgiler", "Çevrelerinde dağınık küçük kırmızı noktalar"],
        other: ["Pembe alanın çevresinde belirgin, kıvrımlı kırmızı çizgiler", "Küçük kahverengi-kırmızı krut"],
        misleading: ["Pigmentin olmaması riski azaltmaz.", "Krut her iki lezyonda da var."],
        clue: "Kırmızı noktalarla birlikte ince, kısa, düzensiz damarlar; diğerinde ise geniş ve belirgin damarlar.",
        trap: "Damar görülen her pembe papüle BHK demek.",
        uncertainty: "Melanom görüntüsündeki damarlar ince; bu çözünürlükte ancak olası olarak değerlendirilebilir.",
        limits: "Tek görüntüler. Melanom görüntüsünü beyaz kıllar kesiyor.",
        takeHome: "Pembe bir lezyonda birden çok damar tipi varsa pigment olmasa da biyopsi düşünün.",
        general: "Damar izlenen eksize lezyonlarla yapılan bir çalışmada arborizan damarların BHK için pozitif öngörü değeri %94,1 idi. Melanomda en sık çizgisel düzensiz, noktasal ve polimorf damarlar görüldü.",
        options: [
          ["Kırmızı noktalarla birlikte ince düzensiz damarlar", "Bir görüntüde kayıtlı. Diğerinde geniş, belirgin ve kıvrımlı damarlar var."],
          ["Küçük krut", "Her iki görüntüde de var."],
          ["Kahverengi ağın bulunmaması", "İkisi için de geçerli ve güven verici bir bulgu değil."],
          ["Süt kırmızısı globüller", "Melanomda bilinen bir ipucu, ancak iki görüntüde de kayıtlı değil."]
        ]
      },
      "ddx-013": {
        objective: "Kraterli, keratinize bir nodülün fotoğrafla neden kesin sınıflandırılamayacağını anlamak.",
        whySimilar: "İkisi de merkezinde koyu materyal, çevresinde kırmızı veya pembe kenar bulunan kabarık lezyonlar.",
        shared: ["Merkezde koyu keratin, krut veya tıkaç", "Kırmızı-pembe kenar"],
        target: ["Yoğun krutlu, kabarık, koyu gri-kahverengi nodül", "Pembe kenar"],
        other: ["Görüntünün büyük bölümünü dolduran yuvarlak kırmızı nodül", "Tıkaç veya krater görünümünde daha koyu merkez"],
        misleading: ["Simetrik bir krater ikna edici görünür, ancak keratoakantomu kanıtlamaz."],
        trap: "Keratoakantoma benziyor diye kendiliğinden gerilemesini beklemek.",
        uncertainty: "Keratoakantom tanısı, doku raporu aktarılmamış bir atlas görselinden geliyor. İki lezyonun da büyüme öyküsü bilinmiyor.",
        limits: "Yalnızca klinik fotoğraf var. Atlas görseli bulanık ve ayrıntısı az. SHK görüntüsündeki ikinci küçük lezyon kayıtta tanımlanmamış.",
        takeHome: "Kraterli keratinize nodülü, histopatoloji sonucu gelene kadar olası SHK olarak ele alın.",
        general: "Dermoskopide merkezi keratin keratoakantomda SHK’ye göre daha sıktı (%51,2’ye karşı %30,0), ancak bulgular büyük ölçüde örtüşüyordu. Keratoakantomun ayrı bir antite mi yoksa SHK varyantı mı olduğu tartışılıyor. Avrupa kılavuzuna göre SHK tanısı histopatolojiyle doğrulanır."
      },
      "ddx-014": {
        objective: "Güneş hasarlı deride sınırlı bir keratin kitlesini uyarı işareti olarak tanımak.",
        whySimilar: "İkisi de baş-boyun bölgesinde, keratin veya skuam içeren pembe, güneş hasarlı deri gösteriyor.",
        shared: ["Pembe-kırmızı zemin", "Baş-boyunda güneş hasarlı deri"],
        target: ["Merkezde sarı-beyaz keratin kitlesi", "Çevrede ince kırmızı çizgiler içeren pembe deri"],
        other: ["İnce, açık renkli skuamla birlikte yaygın pembelik", "Birkaç küçük kırmızı nokta; merkezde kalın krut yok"],
        misleading: ["Kızarıklık her iki lezyonda da var."],
        clue: "Sınırlı merkezi keratin kitlesi; diğerinde ise ince ve yaygın skuam.",
        trap: "Keratotik lezyonun tabanını incelemeden kalın aktinik keratoz deyip geçmek.",
        uncertainty: "Hipertrofik aktinik keratoz da kalın keratin taşıyabilir. Keratin invazyonu kanıtlamaz.",
        limits: "Hassasiyet, endürasyon ve büyüme öyküsü kayıtlı değil.",
        takeHome: "Kırmızı tabanda sınırlı kalın keratin varsa palpe edin; biyopsi eşiğiniz düşük olsun.",
        general: "Yüz lezyonlarından oluşan bir seride merkezi keratin kitlesi, beyaz yapısız alanlar, firkete veya çizgisel düzensiz damarlar ve ülserasyon invaziv SHK ile ilişkiliydi. Kırmızı psödo-ağ ise aktinik keratozla ilişkiliydi. Aktinik keratoz ve Bowen hastalığıyla karşılaştırıldığında keratinin SHK veya keratoakantom için pozitif öngörü değeri yalnızca %50 idi.",
        options: [
          ["Sınırlı merkezi keratin kitlesi", "Bir görüntüde kayıtlı. Diğerinin kaydında merkezde kalın krut görülmediği belirtiliyor."],
          ["Pembe zemin", "Her iki görüntüde de var."],
          ["Beyaz halkalar", "Literatürde özgül bir ipucu, ancak iki görüntüde de kayıtlı değil."],
          ["Çevredeki güneş hasarlı deri", "İki lezyonda da ortak."]
        ]
      },
      "ddx-015": {
        objective: "Pembe zemindeki skuamın tümörün invaziv olup olmadığını göstermediğini anlamak.",
        whySimilar: "İkisinde de pembe zeminde düzensiz beyaz skuam var.",
        shared: ["Beyaz skuam", "Altında pembe alan"],
        target: ["Geniş pembe alan üzerinde düzensiz beyaz skuam"],
        other: ["Pembe alan üzerinde düzensiz, dallanan beyazımsı skuam çizgileri"],
        misleading: ["Skuam miktarı kolayca invazyon ölçüsü sanılabilir."],
        trap: "Seyri, tabanı ve tedavi yanıtını hesaba katmadan düz skuamlı lezyona aktinik keratoz demek.",
        uncertainty: "Kayıtlı bulgular neredeyse aynı. Skuamın biçimi, geçerliliği gösterilmiş bir ayırt ettirici bulgu değil.",
        limits: "Yerleşimler farklı. SHK’nin alt tipi ve derinliği kayıtlı değil. Skuam alttaki damarları örtüyor.",
        takeHome: "Skuam tabanı örtüyorsa görüntü eksiktir. Palpe edin, uygunsa skuamı kaldırın ve biyopsiyi düşünün.",
        general: "Aktinik keratoz, intraepidermal karsinom ve invaziv SHK, dermoskopik bulguları örtüşen bir progresyon modeli olarak tanımlanmıştır. Avrupa kılavuzuna göre invaziv SHK tanısı histopatolojiyle doğrulanır."
      },
      "ddx-016": {
        objective: "Keskin sınırlı koyu lakünleri siyah, mavi ve kırmızı karışımından ayırt etmek.",
        whySimilar: "İkisi de siyah ve mavi tonlar içeriyor ve ilk bakışta çok koyu görünüyor.",
        shared: ["Siyah ve mavi tonlar", "Lezyonun içinde veya çevresinde kırmızı ya da pembe alanlar"],
        target: ["Kırmızı alanlar ve beyazımsı çizgiler içeren siyah-mavi-gri nodül", "Koyu krutlu kenar ve taze kan"],
        other: ["Mavi-mor lezyon içinde birkaç yuvarlak, keskin sınırlı siyah alan", "Kahverengi ağ yok"],
        misleading: ["Siyah renk kandan da melaninden de kaynaklanabilir.", "Kanama hem vasküler lezyonlarda hem melanomda görülür."],
        clue: "Mavi-mor zeminde birkaç yuvarlak, keskin sınırlı koyu alan.",
        trap: "Kanayan siyah nodülü tromboze vasküler lezyon diye açıklamak.",
        uncertainty: "Anjiyokeratom tanısı kaynakta dokuyla doğrulanmamış.",
        limits: "Bu çiftte tromboze anjiyom olarak etiketlenmiş bir lezyon yok. Anjiyokeratomun yerleşimi belirtilmemiş.",
        takeHome: "Vasküler lezyon tanısını yalnızca lakünler her yerde net seçiliyorsa koyun. Aksi halde doku alın.",
        general: "256 lezyonluk bir çalışmada koyu lakünlerin soliter anjiyokeratom için duyarlılığı %93,8, özgüllüğü %99,1 idi. İncelenen 32 melanomun hiçbirinde görülmediler.",
        options: [
          ["Birkaç yuvarlak, keskin sınırlı koyu alan", "Bir görüntüde kayıtlı. Literatürdeki koyu lakün tanımına uyuyor."],
          ["Siyah ve mavi tonlar", "Her iki görüntüde de var."],
          ["Atipik pigment ağı", "İki görüntüde de kayıtlı değil."],
          ["Kenardaki ölçek çizgileri", "Lezyonun değil, cihazın parçası."]
        ]
      },
      "ddx-017": {
        objective: "Tırnakta yuvarlak bir kan lekesini uzunlamasına pigment bantlarından ayırt etmek.",
        whySimilar: "İki tırnak da koyu renkli ve tırnak plağı hasarlı.",
        shared: ["Tırnakta koyu renk değişikliği", "Hasarlı tırnak yüzeyi veya plağı"],
        target: ["Genişliği ve rengi değişen, sarı-kahverengiden koyu kahverengiye uzunlamasına bantlar", "Merkezde beyaz skuam ve siyah-kahverengi noktalar içeren fissür"],
        other: ["Homojen siyah-koyu kırmızı alan", "Kenarda yuvarlak kırmızı veya kırmızı-siyah globüller, distal uçta kırmızı çizgilenmeler"],
        misleading: ["Kan lekesinin içindeki çizgiler pigment bandı değil, tırnak plağının dokusudur.", "Kan görülmesi alttaki tümörü dışlamaz."],
        clue: "Genişliği ve rengi değişen uzunlamasına bantlar; diğerinde ise kenarında globüller bulunan homojen kırmızı-siyah alan.",
        trap: "Lekenin tırnakla birlikte uzayıp uzamadığını kontrol etmeden kan deyip rahatlamak.",
        uncertainty: "İki tırnak için de belgelenmiş histopatoloji yok. Kaynak, hemoraji için takip bilgisi vermiyor.",
        limits: "Farklı parmaklar ve farklı kaynaklar. Tek bir görüntü lekenin tırnakla ilerlediğini gösteremez.",
        takeHome: "Kan düşünüyorsanız fotoğraflayın ve tamamen uzayıp çıkana kadar izleyin. Kaybolmuyorsa ileri inceleme yapın.",
        general: "Bir çalışmada düzensiz uzunlamasına bantlar tırnak ünitesi melanomlarının %81’inde görüldü, subungual hemorajilerin hiçbirinde görülmedi. Hemorajilerin %92’sinde homojen patern, %42’sinde globüller vardı.",
        options: [
          ["Genişliği ve rengi değişen uzunlamasına bantlar", "Bir görüntüde kayıtlı. Diğerinin kaydında kahverengi çizgi bandı bulunmadığı belirtiliyor."],
          ["Tırnakta koyu renk değişikliği", "Her iki tırnakta da var."],
          ["Tırnak plağında hasar", "İki görüntüde de görülüyor; travma sonrasında da tümörde de olabilir."],
          ["Görüntüdeki hava kabarcıkları", "Temas sıvısından kaynaklanan bir artefakt."]
        ]
      },
      "ddx-018": {
        objective: "Pigmente her tırnak bandında periungual deriyi de değerlendirmek.",
        whySimilar: "İkisinde de tırnak ünitesinde kahverengi pigment var.",
        shared: ["Tırnak plağında uzunlamasına kahverengi pigment"],
        target: ["Proksimal tırnak kıvrımında düzensiz açık ve koyu kahverengi pigment", "Kıvrımdaki pigment plaktaki pigmentle devam ediyor"],
        other: ["İnce, paralel, eşit aralıklı çizgilerden oluşan dar bant", "Kıvrımda pigment görülmüyor; plak sağlam"],
        misleading: ["Dar ve düzenli bir bant güven vericidir, ancak garanti değildir."],
        clue: "Tırnak kıvrımında plağa doğru devam eden düzensiz pigment.",
        trap: "Yalnızca tırnak plağını inceleyip çevre deriyi atlamak.",
        uncertainty: "Kıvrımdaki pigment benign durumlarda da görülür. Diğer görüntünün periferi net değil.",
        limits: "Melanom görüntüsü çok küçük. İki görüntü tırnak ünitesinin farklı bölümlerini gösteriyor.",
        takeHome: "Tırnak kıvrımını, hiponişyumu ve plağı her zaman birlikte inceleyin.",
        general: "Erken tırnak melanomunun şüpheli özellikleri arasında kahverengi zeminde düzensiz çizgiler, mikro-Hutchinson belirtisi, geniş bant ve üçgen pigmentasyon sayılır. Bir takip çalışmasında ara bulgulu lezyonlar gri alanda kaldı.",
        options: [
          ["Tırnak kıvrımında düzensiz pigment", "Bir görüntüde kayıtlı. Diğerinde kıvrımda pigment görülmüyor."],
          ["Tırnak plağında kahverengi pigment", "Her iki görüntüde de var."],
          ["Tırnak plağında yıkım", "Bu görüntülerin hiçbirinde kayıtlı değil."],
          ["Bandın üçgen biçimli olması", "Literatürde yer alan bir ölçüt, ancak burada kayıtlı değil."]
        ]
      },
      "ddx-019": {
        objective: "Ayak tabanında fibriler paternin yalnızca varlığını değil, düzenliliğini de değerlendirmek.",
        whySimilar: "İkisi de basınç gören plantar deride kısa, oblik kahverengi çizgiler gösteriyor.",
        shared: ["Kısa oblik kahverengi çizgiler", "Plantar yerleşim"],
        target: ["Düzensiz dağılan çizgiler ve küçük noktalar", "Yoğun koyu alanların yanında seyrek açık alanlar"],
        other: ["Eşit aralıklı paralel sıralar halinde ince çizgiler", "Tek tonda açık kahverengi; koyu leke yok"],
        misleading: ["Fibriler dizilimin kendisi her iki lezyonda da var."],
        clue: "Çizgi ve noktaların düzensiz dağılımı; diğerinde ise tek tonda, eşit aralıklı sıralar.",
        trap: "Her fibriler paterne benign demek.",
        uncertainty: "İki görüntüde de sırtlar ve oluklar güvenilir biçimde ayırt edilemiyor.",
        limits: "İki ayrı çalışmadan iki lezyon. Histopatoloji çalışma düzeyinde belirtilmiş.",
        takeHome: "Basınç gören deride paternin adından çok düzenliliği önemlidir.",
        general: "712 akral lezyonla yapılan çok merkezli bir çalışmada melanom için özgüllük, paralel sırt paterninde %99,0, düzensiz diffüz pigmentasyonda %96,6 idi. Sırtlar ayırt edilemediği için bu paternlerin burada var olduğu varsayılmamalı.",
        options: [
          ["Çizgi ve noktaların düzensiz dağılımı", "Bir görüntüde kayıtlı. Diğerinde tek tonda, eşit aralıklı sıralar var."],
          ["Kısa oblik kahverengi çizgiler", "Her iki görüntüde de var."],
          ["Paralel sırt paterni", "Literatürde çok özgül, ancak iki görüntüde de doğrulanamıyor."],
          ["Kenardaki basılı ölçek", "Görüntünün parçası, bulgu değil."]
        ]
      },
      "ddx-020": {
        objective: "Trikoblastom olasılığı varken BHK ölçütlerinin sınırlarını görmek.",
        whySimilar: "İkisi de burun kanadında, dallanan damarlar ve büyük mavi-gri bir alan içeren kısmen pigmente nodüller.",
        shared: ["Dallanan kırmızı damarlar", "Büyük mavi-gri oval alan"],
        target: ["Mavi-gri alanın yakınında daha küçük koyu odaklar"],
        other: ["Yüzeyde koyu krut"],
        misleading: ["Dallanan damarlar ve mavi-gri alanlar BHK ölçütü sayılır, ancak bu trikoblastomda da var."],
        trap: "Dallanan damarları veya mavi-gri alanları BHK’nin kanıtı saymak.",
        uncertainty: "Geriye kalan farklar küçük. Kaynak çalışma da bu özellikleri ayrım için güvenilir bulmuyor.",
        limits: "Çok küçük görüntüler. Basılı oklar bakışı yönlendiriyor. Histopatoloji çalışmanın geneli için tanımlanmış.",
        takeHome: "Bu ayırıcı tanıda dermoskopi histopatolojinin yerini tutamaz.",
        general: "502 BHK ile 61 benign trikoblastik tümörün karşılaştırıldığı çalışmada ülserasyon BHK’de, kahverengi nokta ve globüller ise trikoblastik tümörlerde daha sıktı. Yazarlar bu özelliklere dayanan ayrımın güvenilir olmadığı sonucuna varıyor."
      }
    }
  };
}(typeof window === "undefined" ? globalThis : window));
