(function () {
  "use strict";

  const translations = {
    "Language": "Dil",
    "Docutis | Dermatology Reference Toolkit": "Docutis | Dermatoloji Eğitim ve Başvuru Kaynağı",
    "Learn Melanoma reviewer workspace": "Melanom eğitimi inceleme alanı",
    "Back to Docutis": "Docutis’e dön",
    "Provenance": "Görsel ve kaynak bilgileri",
    "Teaching type": "Eğitim türü",
    "Curriculum level": "Müfredat seviyesi",
    "Recorded diagnosis": "Kayıtlı tanı",
    "Disease record": "Hastalık kaydı",
    "Observation prompts": "Gözlem soruları",
    "Features, certainty, and weight": "Bulgular, kesinlik ve tanısal ağırlık",
    "Case-specific observation": "Vakaya özgü gözlem",
    "Context and image information": "Bağlam ve görsel bilgileri",
    "Closest mimic": "En Çok Benzeyen Tanı",
    "Diagnostic trap": "Tanısal Tuzak",
    "Mentor note": "Eğitmen Notu",
    "Take-home rule": "Akılda Kalacak Kural",
    "Management brief": "Klinik Yaklaşım Özeti",
    "Verification, not a total": "Tanının doğrulanma biçimi",
    "Outside the primary path": "Ana eğitim yolu dışındaki vakalar",
    "None stored on this case.": "Bu vaka için kayıt yok.",
    "None recorded on this case.": "Bu vaka için kayıt yok.",
    "Review required. Not a protocol.": "İnceleme gerekli. Klinik protokol değildir.",
    "Review required. Not clinician reviewed. clinicalReview is null.": "İnceleme gerekli. Hekim incelemesi kaydedilmemiştir.",
    "Review required. This page is for a human reviewer. It is not clinician review, not a score, and not a learner step. Diagnoses are visible here on purpose. No case was approved by generating this page.": "İnceleme gerekli. Bu sayfa incelemeyi yapacak kişi içindir. Hekim incelemesinin sonucu, puanlama veya eğitim adımı değildir. Tanılar burada bilerek gösterilir. Sayfanın oluşturulması hiçbir vakayı onaylamaz.",
    "Learn Melanoma is a teaching sequence. It does not certify competence, estimate a probability, or act as a diagnostic device. New cases stay review required. Teaching type is a lesson shape, not a diagnosis and not a score.": "Melanom eğitimi bir öğrenme dizisidir. Yetkinlik belgelemez, olasılık hesaplamaz ve tanı aracı olarak kullanılmaz. Yeni vakalar inceleme bekler. Eğitim türü dersin biçimini tanımlar.", "Skip to main content": "Ana içeriğe geç",
    "Training": "Eğitim", "Cases": "Vakalar", "Conditions": "Tanılar",
    "Follow-up": "Takip", "Quiz": "Test", "Clinical review": "Klinik inceleme",
    "About": "Hakkında", "Practice": "Poliklinik", "Primary navigation": "Ana gezinme",
    "Docutis Home": "Docutis Ana Sayfa",
    "Dermatology education and reference": "Dermatoloji eğitimi ve başvuru kaynağı",
    "Learn dermatology through cases.": "Dermatolojiyi vakalarla öğrenin.",
    "Work through lesion images step by step or find a condition in the reference library.": "Lezyon görsellerini adım adım inceleyin veya tanı rehberinde bir hastalık arayın.",
    "Start mixed-case training": "Karma vaka eğitimine başla",
    "Browse clinical cases": "Klinik vakaları incele", "Find a Condition": "Tanı Ara",
    "Reference Library": "Tanı Rehberi",
    "Search conditions": "Tanılarda ara", "Search by condition, alias, category or code": "Hastalık adı, diğer adları, kategori veya kod ile ara",
    "Clear": "Temizle", "Current reference coverage": "Güncel kapsam",
    "Case-based learning": "Vaka temelli öğrenme", "Clinical Cases": "Klinik Vakalar",
    "Clinician review required": "Hekim incelemesi gerekli",
    "Dermoscopy Pattern Exercise": "Dermoskopi Patern Egzersizi",
    "Start with clinical impression": "Klinik ilk izlenimle başla",
    "Start pattern exercise": "Patern egzersizine başla",
    "Practise vessel patterns in pink lesions": "Pembe lezyonlarda damar paternlerini çalış",
    "What do you see?": "Ne görüyorsunuz?", "Visibility": "Görülebilirlik",
    "Choose visibility": "Görülebilirliği seç", "Clear": "Net",
    "Possible": "Olası", "Cannot assess": "Değerlendirilemiyor",
    "Image location": "Görseldeki konum", "Choose a region or tap the image": "Bir bölge seç veya görsele dokun",
    "Upper left": "Sol üst", "Upper center": "Üst orta", "Upper right": "Sağ üst",
    "Middle left": "Sol orta", "Center": "Merkez", "Middle right": "Sağ orta",
    "Lower left": "Sol alt", "Lower center": "Alt orta", "Lower right": "Sağ alt",
    "Exact point on image": "Görselde seçilen nokta",
    "Most influential finding": "En etkili bulgu", "Leading diagnosis": "Ön tanı",
    "Closest alternative": "En yakın alternatif", "Main uncertainty": "Temel belirsizlik",
    "Choose an answer": "Bir yanıt seç", "No selection": "Seçim yok",
    "Uneven network": "Düzensiz pigment ağı", "Uniform network": "Düzenli pigment ağı",
    "Dots or globules": "Noktalar veya globüller", "Structureless area": "Yapısız alan",
    "Regular parallel rows": "Düzenli paralel sıralar",
    "Irregular pigment distribution": "Düzensiz pigment dağılımı",
    "Vascular structures": "Damar yapıları", "Image detail": "Görüntü ayrıntısı",
    "Overlapping patterns": "Örtüşen paternler", "Missing history": "Eksik öykü",
    "No major uncertainty": "Belirgin belirsizlik yok",
    "Clinical photograph": "Klinik fotoğraf", "Your clinical impression": "Klinik İlk İzleniminiz",
    "clinical impression": "klinik izlenim", "cropped image": "kırpılmış görüntü", "cropped image ·": "kırpılmış görüntü ·",
    "Which clinical feature guides your first impression?": "İlk izleniminizi hangi klinik bulgu yönlendiriyor?",
    "Colour variation": "Renk çeşitliliği", "Asymmetric outline": "Asimetrik sınır",
    "Uniform appearance": "Düzenli görünüm", "Surface change": "Yüzey değişikliği",
    "Pigment distribution": "Pigment dağılımı", "Vessel pattern": "Damar paterni",
    "Long branching vessels": "Uzun dallanan damarlar",
    "Dotted and short irregular vessels": "Noktasal ve kısa düzensiz damarlar",
    "Hairpin vessels": "Firkete damarlar", "Coiled vessels": "Kıvrımlı damarlar",
    "Reveal and compare": "Tanıyı aç ve karşılaştır",
    "Back to exercises": "Egzersizlere dön",
    "Compare the two cases": "İki vakayı karşılaştır",
    "Independent case": "Bağımsız vaka",
    "Pattern marking": "Patern işaretleme",
    "Open independent case": "Bağımsız vakayı aç",
    "Reveal the independent case": "Bağımsız vakanın tanısını aç",
    "Restart exercise": "Egzersizi yeniden başlat",
    "Show marks on dermoscopy": "Dermoskopide işaretleri göster",
    "Teaching marks · clinician review required": "Eğitici İşaretler · Hekim İncelemesi Gerekli",
    "Your Findings": "Sizin Bulgularınız", "Your Reasoning": "Sizin Akıl Yürütmeniz",
    "What dermoscopy adds": "Dermoskopinin Katkısı",
    "Show the worked comparison": "Açıklamalı karşılaştırmayı göster",
    "Shared finding": "Ortak bulgu", "Diagnostic pitfall": "Tanısal tuzak",
    "Limits of the image comparison": "Görsel karşılaştırmanın sınırları",
    "Save impression and open dermoscopy": "İlk izlenimi kaydet ve dermoskopiyi aç",
    "Save and open case 2": "Kaydet ve ikinci vakayı aç",
    "Compare both cases": "İki vakayı karşılaştır",
    "Review the first two cases": "İlk iki vakayı yeniden incele",
    "Return to independent case review": "Bağımsız vaka incelemesine dön",
    "Practise on another heel lesion": "Başka bir topuk lezyonunda çalış",
    "Compare the heel cases": "Topuk vakalarını karşılaştır",
    "Working diagnosis (or uncertain)": "Ön tanı (veya belirsiz)",
    "Closest alternative": "En yakın alternatif",
    "Next evidence to consider": "Değerlendirilecek sonraki kanıt",
    "Next step": "Sonraki adım", "Reveal diagnosis": "Tanıyı aç",
    "Show dermoscopy": "Dermoskopiyi göster",
    "Melanoma": "Melanom", "Melanoma in situ": "Melanom in situ",
    "Melanocytic nevus": "Melanositik nevüs",
    "Basal cell carcinoma": "Bazal hücreli karsinom",
    "Squamous cell carcinoma": "Skuamöz hücreli karsinom",
    "Actinic keratosis": "Aktinik keratoz",
    "Seborrhoeic keratosis": "Seboreik keratoz",
    "Bowen disease": "Bowen hastalığı",
    "Uncertain": "Belirsiz",
    "Premalignant Lesions": "Premalign lezyonlar",
    "Keratinocytic Malignancies": "Keratinositik maligniteler",
    "Melanocytic Malignancies": "Melanositik maligniteler",
    "Other Cutaneous Malignancies": "Diğer kutanöz maligniteler",
    "Inflammatory and Eczematous Disorders": "İnflamatuvar ve ekzematöz hastalıklar",
    "Acneiform and Sebaceous Disorders": "Akneiform ve sebase hastalıklar",
    "Pigmentary Disorders": "Pigmentasyon bozuklukları",
    "Infectious and Infestation Disorders": "Enfeksiyon ve enfestasyonlar",
    "Autoimmune, Connective-Tissue and Immunobullous Disorders": "Otoimmün, bağ dokusu ve immünobüllöz hastalıklar",
    "Hair and Nail Disorders": "Saç ve tırnak hastalıkları"
  };
  Object.assign(translations, {
    "to focus search": "aramaya odaklan",
    "Examples: melanoma, shingles, eczema, C43": "Örnekler: melanom, zona, egzama, C43",
    "Browse by category": "Kategoriye göre göz at",
    "Open any record for clinical features, dermoscopy, differential diagnosis, treatment, follow-up, coding and sources.": "Klinik bulgular, dermoskopi, ayırıcı tanı, tedavi, takip, kodlama ve kaynaklar için kaydı açın.",
    "No matching condition found.": "Eşleşen tanı bulunamadı.",
    "Try another name, alias, category or classification code.": "Hastalığın diğer adlarıyla, kategorisiyle veya sınıflandırma koduyla aramayı deneyin.",
    "This interactive section requires JavaScript.": "Bu etkileşimli bölüm için JavaScript gereklidir.",
    "Case-based screening practice": "Vaka Temelli Deri Kanseri Tarama Eğitimi",
    "Mixed-Case Screening Training": "Karma Vaka Tarama Eğitimi",
    "Mixed-case screening training": "Karma Vaka Tarama Eğitimi",
    "Unknown lesions from the case library, one at a time: look, commit to a working impression, open dermoscopy where it is stored, then reveal the source diagnosis and its verification. Training only. It is not a diagnostic device, an exam, or a certificate, and it gives no score. Sessions are curated for teaching coverage and do not reflect how often lesions occur.": "Vaka kütüphanesindeki lezyonları sırayla inceleyin. Ön izleniminizi seçin, mevcutsa dermoskopiyi açın ve ardından kaynaktaki tanı ile doğrulama bilgisini görün. Bu bir eğitim oturumudur. Oturumlar öğretim kapsamına göre seçilir ve lezyonların görülme sıklığını yansıtmaz.",
    "Training cannot run because JavaScript is unavailable. No diagnosis or teaching text is substituted.": "JavaScript kullanılamadığı için eğitim başlatılamıyor. Tanı ve eğitim metni gösterilemiyor.",
    "Educational steps only: inspect, observe, differential, reveal, then review. Learn Melanoma is an optional sequence, not a certificate and not a device. Cases are not clinical decision support. Image interpretation here is not physician attestation. The": "Eğitim adımları: incele, gözlemle, ayırıcı tanıyı değerlendir, tanıyı aç ve gözden geçir. Melanomu Öğren isteğe bağlı bir dizidir. Vakalar klinik karar desteği sağlamaz. Görüntü yorumları hekim onayı anlamına gelmez.",
    "reviewer workspace": "inceleme çalışma alanı",
    "contains answers and source diagnoses.": "yanıtları ve kaynakta bildirilen tanıları içerir.",
    "Cases cannot be shown because JavaScript is unavailable. No diagnosis, observation or teaching text is substituted. The published pilot cases remain clinician review required.": "JavaScript kullanılamadığı için vakalar gösterilemiyor. Yayımlanmış pilot vakalar hekim incelemesi bekliyor.",
    "Germany · guideline-based": "Almanya · kılavuz temelli",
    "Dermato-Oncology Follow-Up": "Dermatoonkolojik Takip",
    "Mixed review status": "Farklı inceleme durumları",
    "Structured German guideline-based follow-up for melanoma, basal cell carcinoma and cutaneous squamous cell carcinoma. This reference does not replace individual risk assessment, current guidelines or clinical judgment.": "Melanom, bazal hücreli karsinom ve kutanöz skuamöz hücreli karsinom için Alman kılavuzlarına dayalı yapılandırılmış takip bilgileri. Bireysel risk değerlendirmesi, güncel kılavuzlar ve klinik kararlar ayrıca dikkate alınmalıdır.",
    "Guideline wording or a cited source look wrong? Report the disease and stage shown on screen. No repository id is required.": "Kılavuz metninde veya kaynakta hata mı gördünüz? Ekrandaki hastalığı ve evreyi belirterek bildirin.",
    "Suggest a correction": "Düzeltme öner",
    "Report outdated evidence": "Güncelliğini yitirmiş kanıtı bildir",
    "Disease": "Hastalık", "Stage / risk group": "Evre / risk grubu",
    "Follow-up period or guidance": "Takip dönemi veya öneri",
    "Visual learning pilot": "Görsel eğitim pilotu",
    "Clinical Pattern Quiz": "Klinik Patern Testi",
    "Eight educational questions use structured pilot records. Image-based items use original clinical or dermoscopic photographs with linked credits; other items remain text-based.": "Sekiz eğitim sorusu yapılandırılmış pilot kayıtlarını kullanır. Görsel sorularda kaynak bağlantısı ve atıfı bulunan gerçek klinik veya dermoskopik fotoğraflar yer alır; diğer sorular metin tabanlıdır.",
    "Educational pattern recognition only. This quiz is not clinical decision support and does not replace professional judgment. Check the review status shown with each quiz item.": "Bu test yalnızca patern tanıma eğitimi içindir. Klinik karar desteği değildir ve mesleki değerlendirmenin yerine geçmez. Her sorunun inceleme durumunu kontrol edin.",
    "Question wording or a cited source look wrong? Report it without naming repository files.": "Soru veya kaynakta hata mı gördünüz? İlgili soruyu belirterek bildirin.",
    "Clinical transparency": "Klinik şeffaflık",
    "Evidence Status": "Kanıt Durumu",
    "Live coverage counts are calculated from the published records, follow-up protocols and governed media registry.": "Kapsam sayıları yayımlanan kayıtlardan, takip protokollerinden ve görsel kayıtlarından hesaplanır.",
    "What These States Mean": "Bu durumlar ne anlama geliyor?",
    "Source metadata checked": "Kaynak üst verisi kontrol edildi",
    "Schema validated": "Veri yapısı doğrulandı",
    "Clinician reviewed": "Hekim tarafından incelendi",
    "The content remains educational draft material and has no current physician attestation.": "İçerik eğitim taslağıdır ve güncel hekim onayı bulunmuyor.",
    "The source identity and link metadata were rechecked; this does not verify every clinical statement.": "Kaynağın kimliği ve bağlantı bilgileri yeniden kontrol edildi. Klinik ifadelerin doğruluğu ayrıca değerlendirilmelidir.",
    "Automated checks found the expected data shape, controlled values and source relationships. Automated tests are not clinical review.": "Otomatik kontroller veri yapısını, izin verilen değerleri ve kaynak bağlantılarını doğruladı. Klinik inceleme ayrıca yapılır.",
    "A physician attestation is bound by a content fingerprint to one exact content version. Later clinical changes invalidate that attestation.": "Hekim onayı içeriğin belirli bir sürümüne bağlıdır. Daha sonraki klinik değişiklikler bu onayı geçersiz kılar.",
    "Docutis does not replace professional clinical judgment, diagnosis, treatment decisions or current guidelines.": "Docutis klinik değerlendirme, tanı, tedavi kararı veya güncel kılavuzların yerine geçmez.",
    "Machine-readable public review status (JSON)": "Makine tarafından okunabilir inceleme durumu (JSON)",
    "Found a problem in educational content? Open a sourced correction request. Do not include patient-identifiable information.": "Eğitim içeriğinde hata mı buldunuz? Kaynak göstererek düzeltme talebi açın. Hastayı tanımlayan bilgi eklemeyin.",
    "Include the affected record or page, the claim that needs attention, a verifiable source, and a proposed correction.": "İlgili kaydı veya sayfayı, incelenmesi gereken ifadeyi, doğrulanabilir kaynağı ve önerilen düzeltmeyi belirtin.",
    "Project status": "Proje durumu", "About Docutis": "Docutis Hakkında",
    "Who this preview is for, and what it is not.": "Bu önizlemenin hedef kitlesi ve sınırları.",
    "What It Is": "Nedir?", "Current Status": "Güncel Durum",
    "Limitations": "Sınırlamalar", "Open Source": "Açık Kaynak",
    "Public preview.": "Herkese açık önizleme.",
    "Not validated clinical decision support.": "Klinik karar desteği olarak doğrulanmamıştır.",
    "evidence dashboard": "kanıt panosu",
    "GitHub repository": "GitHub deposu", "Contributing guide": "Katkı rehberi",
    "Roadmap": "Yol haritası", "Changelog": "Değişiklik günlüğü",
    "Releases": "Sürümler", "Contributing": "Katkıda bulun",
    "About / Status": "Hakkında / Durum",
    "Privacy": "Gizlilik",
    "Medical Disclaimer:": "Tıbbi uyarı:",
    "Stadium aus Befund ermitteln": "Patoloji bulgusundan evreyi belirle",
    "Angabe im Befund": "Bulgudaki bilgi",
    "T-Kategorie (z. B. pT1b)": "T kategorisi (ör. pT1b)",
    "Breslow-Dicke und Ulzeration": "Breslow kalınlığı ve ülserasyon",
    "T-Kategorie": "T kategorisi",
    "Bitte wählen": "Lütfen seçin",
    "Breslow-Dicke (mm)": "Breslow kalınlığı (mm)",
    "Histologische Ulzeration": "Histolojik ülserasyon",
    "Unbekannt": "Bilinmiyor", "Nein": "Hayır", "Ja": "Evet",
    "Regionärer Status (N)": "Bölgesel durum (N)",
    "Fernmetastasen (M)": "Uzak metastaz (M)",
    "Unbekannt / unklar": "Bilinmiyor / belirsiz",
    "Resektionsstatus (für IIC-Nachsorge)": "Rezeksiyon durumu (IIC takibi için)",
    "Stadium anzeigen": "Evreyi göster",
    "Nachsorgegruppe ansehen": "Takip grubunu göster"
  });
  Object.assign(translations, {
    "Quiz complete": "Test tamamlandı", "Restart quiz": "Testi yeniden başlat",
    "Correct.": "Doğru.",
    "Image preview": "Görsel Önizleme", "Close image": "Görseli kapat",
    "Check answer": "Yanıtı kontrol et", "Select an answer before checking.": "Kontrol etmeden önce bir yanıt seçin.",
    "Supporting sources": "Destekleyici Kaynaklar", "Clinical review pending": "Klinik inceleme bekleniyor",
    "View score": "Sonucu gör", "Next question": "Sonraki soru",
    "Use the explanations and linked condition records to review each pattern. A score is not a measure of clinical competence.": "Her paterni açıklama ve ilgili tanı kaydıyla yeniden inceleyin. Test sonucu klinik yeterliliği ölçmez.",
    "Source notes": "Kaynak Notları", "Teacher filters": "Eğitici filtreleri",
    "Reset case filters": "Vaka filtrelerini sıfırla",
    "Source page opens after the diagnosis is revealed.": "Kaynak sayfası tanı açıldıktan sonra görüntülenir.",
    "This image has no diagnosis-neutral public file. The stored filename was not used.": "Bu görselin tanıyı gizleyen herkese açık dosyası bulunmuyor.",
    "Zoom out": "Uzaklaştır", "Zoom in": "Yakınlaştır", "Reset zoom": "Yakınlaştırmayı sıfırla",
    "First impression, before you read a diagnosis": "Tanıyı görmeden önce ilk izlenim",
    "Self-assessment only. Not a device output, not a score, and not a diagnosis.": "Kendi değerlendirmeniz içindir. Tanı veya puan değildir.",
    "Hide dermoscopy": "Dermoskopiyi gizle", "Show dermoscopy": "Dermoskopiyi göster",
    "Clinical view": "Klinik Görünüm", "Dermoscopic view": "Dermoskopik Görünüm",
    "This frame is a clinical photograph. It is not a dermoscopic structure.": "Bu görsel klinik fotoğraftır.",
    "What the dermoscopic frame adds": "Dermoskopik Görüntünün Katkısı",
    "Clinical and dermoscopy, after the diagnosis": "Tanı Sonrasında Klinik ve Dermoskopik Görünüm",
    "Look for": "Dikkat Edilecekler", "Hide hint": "İpucunu gizle",
    "Show a hint": "İpucu göster", "Patterns": "Paternler",
    "Patterns in This Case": "Bu Vakadaki Paternler",
    "Observations": "Gözlemler", "Dermoscopic features": "Dermoskopik Bulgular",
    "Interpretations": "Yorumlar",
    "Record your reasoning before the reveal": "Tanı açılmadan önce değerlendirmenizi seçin",
    "Compare your reasoning with the source": "Değerlendirmenizi Kaynakla Karşılaştırın",
    "Source evidence on record": "Kayıtlı Kaynak Kanıtı",
    "Educational next step for this case": "Bu Vakanın Eğitim Açısından Sonraki Adımı",
    "Show recorded differentials": "Kayıtlı ayırıcı tanıları göster",
    "Unlabeled differential": "Adlandırılmamış ayırıcı tanı",
    "Clearly visible": "Net görülüyor", "Probably visible": "Olası",
    "Not assessable": "Değerlendirilemiyor",
    "Clinical photograph available": "Klinik fotoğraf mevcut",
    "Dermoscopy available": "Dermoskopi mevcut",
    "Paired clinical and dermoscopic": "Eşleşmiş klinik ve dermoskopik görseller",
    "All": "Tümü",
    "Mimic": "Taklitçi",
    "Any view": "Tüm görünümler",
    "Teaching case": "Eğitici vaka", "Reasoning case": "Akıl yürütme vakası",
    "Expert-challenge case": "İleri düzey vaka",
    "Your impression": "Sizin izleniminiz",
    "Broad lesion family (optional)": "Geniş lezyon grubu (isteğe bağlı)",
    "Working diagnosis (optional). The same list is offered for every lesion.": "Ön tanı (isteğe bağlı). Her lezyonda aynı liste sunulur.",
    "No working diagnosis": "Ön tanı seçilmedi",
    "Most noticeable finding (optional)": "En belirgin bulgu (isteğe bağlı)",
    "Choose a finding": "Bir bulgu seçin",
    "Colour distribution": "Renk dağılımı", "Border": "Sınır",
    "Surface": "Yüzey", "Pigment pattern": "Pigment paterni",
    "Your description before the diagnosis": "Tanı açılmadan önce seçilen bulgu",
    "Most noticeable finding": "En belirgin bulgu",
    "The same list is offered for every lesion.": "Her lezyon için aynı seçenekler sunulur.",
    "Inspect both images. Select the vessel pattern and your leading diagnosis for each image.": "İki görüntüyü inceleyin. Her biri için damar paternini ve ön tanınızı seçin.",
    "Compare vessels in two pink lesions": "İki pembe lezyonda damarları karşılaştır",
    "Pink lesions · comparison": "Pembe lezyonlar · karşılaştırma",
    "Describe the vessels you can see.": "Gördüğünüz damarları seçin.",
    "Which diagnosis do you favour, and why?": "Ön tanınız hangisi?",
    "Your observations and reasoning": "Gözlemleriniz ve Değerlendirmeniz",
    "Teaching observations · clinician review required": "Eğitici Gözlemler · Hekim İncelemesi Gerekli",
    "Which finding separates these cases?": "Bu Vakaları Hangi Bulgu Ayırıyor?",
    "Another heel lesion": "Başka bir topuk lezyonu",
    "Examine this second lesion before comparing it with the previous heel case.": "Önce ikinci lezyonu değerlendirin, sonra ilk topuk vakasıyla karşılaştırın.",
    "Compare the heel cases": "Topuk vakalarını karşılaştır",
    "Your assessment of the second lesion": "İkinci Lezyon Değerlendirmeniz",
    "What you wanted to check again": "Yeniden Kontrol Etmek İstediğiniz Bulgu",
    "What distinguishes these two images?": "İki Görseli Ne Ayırıyor?",
    "Feature to check again (optional)": "Yeniden kontrol edilecek bulgu (isteğe bağlı)",
    "Pigment distribution": "Pigment dağılımı",
    "How much weight does the shared pattern carry?": "Ortak Paternin Tanısal Ağırlığı Nedir?",
    "Save impression and open dermoscopy": "İzlenimi kaydet ve dermoskopiyi aç",
    "Reinforced it": "İzlenimimi güçlendirdi",
    "Changed it": "İzlenimimi değiştirdi",
    "Still uncertain": "Hâlâ belirsiz",
    "How has dermoscopy changed or reinforced your impression?": "Dermoskopi ilk izleniminizi nasıl etkiledi?",
    "No major uncertainty": "Belirgin belirsizlik yok",
    "Site": "Yerleşim",
    "Source attachment and automated validation do not constitute physician endorsement.": "Kaynak bağlantısı ve otomatik doğrulama hekim onayı anlamına gelmez."
  });
  const variableTranslations = [
    [/^Tap the image to place mark (\d+)$/, "$1. işaret için görüntüye dokun"],
    [/^Dermoscopy of pink lesion (\d+)$/, "$1. pembe lezyonun dermoskopisi"],
    [/^View (\d+) traceable sources?$/, "$1 izlenebilir kaynağı göster"],
    [/^Enlarge image: (.*)$/, function (description) { return "Görseli büyüt: " + piece(description); }],
    [/^Every (\d+(?:–\d+)?) months$/, "$1 ayda bir"],
    [/^Once at (\d+) months$/, "$1. ayda bir kez"],
    [/^At least (\d+)× per year$/, "Yılda en az $1 kez"],
    [/^(\d+(?:–\d+)?)× per year$/, "Yılda $1 kez"],
    [/^Official guideline title: (.*)$/, "Resmî kılavuz başlığı: $1"],
    [/^Guideline jurisdiction: (.*)$/, function (value) { return "Kılavuzun geçerli olduğu yer: " + (translated(value) || value); }],
    [/^Version: (.*)$/, "Sürüm: $1"],
    [/^AWMF register: (.*)$/, "AWMF kayıt numarası: $1"],
    [/^Recommendation location: (.*)$/, function (value) { return "Önerinin kılavuzdaki yeri: " + (translated(value) || value); }],
    [/^Source metadata checked: (.*)$/, "Kaynak bilgileri kontrol tarihi: $1"],
    [/^Question (\d+) of (\d+)$/, "Soru $1 / $2"],
    [/^(\d+) of (\d+) correct$/, "$2 sorudan $1 doğru"],
    [/^Finding (\d+)( \(optional\))?$/, function (index, optional) { return "Bulgu " + index + (optional ? " (isteğe bağlı)" : ""); }],
    [/^Place mark (\d+) on image$/, "Görsele $1. işareti yerleştir"],
    [/^Case (\d+) of (\d+)$/, "Vaka $1 / $2"],
    [/^Site: (.*)$/, function (value) { return "Yerleşim: " + (translated(value) || value); }],
    [/^Pattern marking · Case (\d+) of (\d+)$/, "Patern işaretleme · Vaka $1 / $2"],
    [/^Case (\d+) · clinical impression$/, "Vaka $1 · klinik izlenim"],
    [/^Case (\d+) · (.+)$/, function (index, rest) { return "Vaka " + index + " · " + (translated(rest) || rest); }],
    [/^Case (\d+)$/, "Vaka $1"],
    [/^Finding (\d+) marked (\d+)% from the left, (\d+)% from the top\.$/, "Bulgu $1 işaretlendi: soldan %$2, üstten %$3."],
    [/^Finding (\d+) has no mark\.$/, "Bulgu $1 için işaret yok."],
    [/^(\d+)% from the left, (\d+)% from the top$/, "soldan %$1, üstten %$2"],
    [/^Tap the image to place mark (\d+)\. The location menu is available for keyboard entry\.$/, "$1. işareti yerleştirmek için görüntüye dokun. Klavye için konum menüsü de kullanılabilir."],
    [/^(.+?) and coauthors · cropped image ·\s*$/, function (name) { return name + " ve diğer yazarlar · kırpılmış görüntü ·"; }],
    [/^(.+?) and coauthors$/, function (name) { return name + " ve diğer yazarlar"; }],
    [/^(.+?) · cropped image ·\s*$/, function (name) { return name + " · kırpılmış görüntü ·"; }],
    [/^(.+?) and coauthors ·\s*$/, function (name) { return name + " ve diğer yazarlar ·"; }],
    [/^(\d+) condition shown\.$/, function (count) { return count + " tanı gösteriliyor."; }],
    [/^(\d+) conditions shown\.$/, function (count) { return count + " tanı gösteriliyor."; }],
    [/^ICD-O ([\d.]+) morphology: (.+)$/, "ICD-O $1 morfoloji: $2"],
    [/^Alternative name: (.*)$/, function (name) { return "Diğer ad: " + piece(name); }],
    [/^Close details for (.*)$/, function (name) { return "Ayrıntıları kapat: " + piece(name); }],
    [/^Open details for (.*)$/, function (name) { return piece(name) + " ayrıntılarını aç"; }],
    [/^Clinical review status: (.*)$/, function (status) { return "Klinik inceleme durumu: " + piece(status); }],
    [/^(\d+) linked source\(s\)$/, function (count) { return count + " bağlantılı kaynak"; }],
    [/^(\d+) sources attached$/, function (count) { return count + " kaynak eklendi"; }],
    [/^Superseded by (.*)\.$/, function (id) { return "Yerine geçen karar: " + id + "."; }],
    [/^Evidence for (.+) \((\d+)\)$/, function (label, count) { return piece(label) + " için kanıt (" + count + ")"; }],
    [/^(\d{4}-\d{2}-\d{2}) · (.+)$/, function (date, verdict) { return date + " · " + piece(verdict); }],
    [/^Media review: (.*)$/, function (status) { return "Medya incelemesi: " + piece(status); }],
    [/^(.+) review status: (.*)$/, function (label, status) { return piece(label) + " inceleme durumu: " + piece(status); }],
    [/^Start guided cases(?: \((\d+)\))?$/, function (count) { return count ? "Yönlendirmeli vakalara başla (" + count + ")" : "Yönlendirmeli vakalara başla"; }],
    [/^(.+) · Lesion (\d+) of (\d+)$/, function (title, index, total) { return piece(title) + " · Lezyon " + index + " / " + total; }],
    [/^Lesion (\d+) of (\d+)$/, function (index, total) { return "Lezyon " + index + " / " + total; }],
    [/^(.+), (\d+) lesions$/, function (label, count) { return piece(label) + ", " + count + " lezyon"; }],
    [/^Unknown lesion (\d+) of (\d+): (.*)$/, function (index, total, title) { return "Tanısı gizli lezyon " + index + " / " + total + ": " + (translated(title) || title); }],
    [/^Source supporting (.+): (.+) \(opens in a new tab\)$/, function (label, title) { return piece(label) + " bölümünü destekleyen kaynak: " + title + " (yeni sekmede açılır)"; }],
    [/^Organization or journal: (.*)$/, function (name) { return "Kurum veya dergi: " + name; }],
    [/^Source type: (.*)$/, function (type) { return "Kaynak türü: " + piece(type); }],
    [/^Publication year: (.*)$/, function (year) { return "Yayın yılı: " + year; }],
    [/^Diagnosis: (.*)$/, function (name) { return "Tanı: " + piece(name); }],
    [/^Anatomical site: (.*)$/, function (site) { return "Anatomik yerleşim: " + piece(site); }],
    [/^License: (.*)$/, function (license) { return "Lisans: " + piece(license); }],
    [/^Attribution: (.*)$/, function (attribution) { return "Atıf: " + piece(attribution); }],
    [/^Patient-identifiable content: (.*)$/, function (value) { return "Hastayı tanımlayan içerik: " + (value === "No" ? "Hayır" : piece(value)); }],
    [/^Consent basis: (.*)$/, function (value) { return "Onam dayanağı: " + piece(value); }],
    [/^(Schematic|Quiz|Follow-up protocol|Case)\. (No (?:original schematic|quiz item|German follow-up protocol|pilot case) is published for this record\.)$/, function (label, rest) { return piece(label) + ". " + piece(rest); }],
    [/^(.+) \(opens in a new tab\)$/, function (title) { return piece(title) + " (yeni sekmede açılır)"; }],
    [/^(.+) \(new tab\)$/, function (title) { return piece(title) + " (yeni sekme)"; }],
    [/^(\d+) cases? shown\. Diagnosis stays hidden until you reveal it inside a case\.$/, function (count) { return count + " vaka gösteriliyor. Tanı, vakanın içinde siz açana kadar gizli kalır."; }],
    [/^Curriculum level (\d+): (.+)$/, function (level, title) { return "Müfredat seviyesi " + level + ": " + piece(title); }],
    [/^(\d+)\. (Recognition|Differentiation|Pattern integration|Diagnostic traps|Advanced reasoning)$/, function (level, title) { return level + ". " + piece(title); }],
    [/^\s*·\s*(.+?) and coauthors\s*·\s*$/, function (name) { return " · " + name + " ve diğer yazarlar · "; }],
    [/^Image zoom (\d+) percent$/, function (n) { return "Görsel yakınlaştırma yüzde " + n; }],
    [/^(\d+) years, per the figure caption$/, function (years) { return years + " yaşında (şekil açıklamasına göre)"; }],
    [/^Clinical photograph · (.+?)\. Diagnostic caption stays hidden until you reveal the diagnosis\.$/, function (site) { return "Klinik fotoğraf · " + (translated(site) || site) + ". Tanısal açıklama, tanıyı açana kadar gizli kalır."; }],
    [/^Dermoscopic image · (.+?)\. Diagnostic caption stays hidden until you reveal the diagnosis\.$/, function (site) { return "Dermoskopik görüntü · " + (translated(site) || site) + ". Tanısal açıklama, tanıyı açana kadar gizli kalır."; }],
    [/^pattern: (.+)$/, function (name) { return "patern: " + (translated(name) || name); }],
    [/^Certainty: (.+)\. Case weight: (.+)\.$/, function (certainty, weight) { return "Belirginlik: " + (translated(certainty) || certainty) + ". Vaka ağırlığı: " + (translated(weight) || weight) + "."; }],
    [/^Why it fits: (.+)$/, function (value) { return "Neden uyuyor: " + (translated(value) || value); }],
    [/^Why not: (.+)$/, function (value) { return "Neden uymuyor: " + (translated(value) || value); }],
    [/^Why not (.+): (.+)$/, function (name, value) { return "Neden " + (translated(name) || name) + " değil: " + (translated(value) || value); }],
    [/^Discriminator: (.+)$/, function (value) { return "Ayırt edici bulgu: " + (translated(value) || value); }],
    [/^Common trap: (.+)$/, function (value) { return "Sık tuzak: " + (translated(value) || value); }],
    [/^Limits: (.+)$/, function (value) { return "Sınırlamalar: " + (translated(value) || value); }],
    [/^Compared with: (.+) \((.+)\)$/, function (title, diagnosis) { return "Şununla karşılaştır: " + (translated(title) || title) + " (" + (translated(diagnosis) || diagnosis) + ")"; }],
    [/^Verification of that case: (.+)$/, function (value) { return "Bu vakanın doğrulaması: " + (translated(value) || value); }],
    [/^Your lesion family: (.+)$/, function (value) { return "Lezyon grubunuz: " + (translated(value) || value); }],
    [/^Your working diagnosis: (.+)$/, function (value) { return "Çalışma tanınız: " + (translated(value) || value); }],
    [/^Take-home rule \(review required\): (.+)$/, function (value) { return "Akılda kalacak kural (hekim incelemesi gerekli): " + (translated(value) || value); }],
    [/^Image caption on record: (.+)$/, function (value) { return "Kayıttaki görsel açıklaması: " + (translated(value) || value); }],
    [/^(.+)\. Recorded diagnosis: (.+)\.$/, function (title, diagnosis) { return (translated(title) || title) + ". Kayıtlı tanı: " + (translated(diagnosis) || diagnosis) + "."; }],
    [/^After reveal, open the linked Docutis (.+) condition record for reference context\. Do not treat from this case\.$/, function (name) { return "Tanıyı açtıktan sonra kaynak bağlamı için Docutis'teki " + (translated(name) || name) + " tanı kaydını açın. Bu vakaya dayanarak tedavi uygulamayın."; }],
    [/^Open (.+) condition record$/, function (name) { return (translated(name) || name) + " tanı kaydını aç"; }],
    [/^Step (\d+) of (\d+): (.+)\. (.+)$/, function (i, n, title, rest) { return "Adım " + i + " / " + n + ": " + (translated(title) || title) + ". " + (translated(rest) || rest); }],
    [/^Step (\d+) of (\d+): (.+)$/, function (i, n, title) { return "Adım " + i + " / " + n + ": " + (translated(title) || title); }],
    [/^(\d+)\. (Inspect|Observe|Differential|Reveal|Review), step (\d+) of (\d+)$/, function (n, name, i, total) { return n + ". " + piece(name) + ", adım " + i + " / " + total; }],
    [/^(\d+)\. (Inspect|Observe|Differential|Reveal|Review)$/, function (n, name) { return n + ". " + piece(name); }],
    [/^Diagnosis revealed: (.+)\.?$/, function (label) { const clean = label.replace(/\.$/, ""); return "Tanı açıldı: " + (translated(clean) || clean) + "."; }],
    [/^Recorded in this page session: (.+)\. Not submitted and not scored\.$/, function (value) { return "Bu sayfa oturumunda kayıtlı: " + piece(value) + ". Gönderilmedi ve puanlanmadı."; }],
    [/^Pair provenance: (.+)\.$/, function (value) { return "Çift kaynak bilgisi: " + piece(value.replace(/\.$/, "")) + "."; }],
    [/^Clinical clue: (.+)$/, function (value) { return "Klinik ipucu: " + piece(value); }],
    [/^Dermoscopic clue: (.+)$/, function (value) { return "Dermoskopik ipucu: " + piece(value); }],
    [/^Added information: (.+)$/, function (value) { return "Eklenen bilgi: " + piece(value); }],
    [/^Diagnostic conflict: (.+)$/, function (value) { return "Tanısal çatışma: " + piece(value); }],
    [/^Teaching rule: (.+)$/, function (value) { return "Öğretim kuralı: " + piece(value); }],
    [/^Supports: (.+)$/, function (value) { return "Destekleyen: " + piece(value); }],
    [/^Against: (.+)$/, function (value) { return "Karşıt: " + piece(value); }],
    [/^Evidence type on record: (.+)\.$/, function (value) { return "Kayıttaki kanıt türü: " + piece(value) + "."; }],
    [/^Features favouring (.+)$/, function (value) { return "Destekleyen bulgular: " + piece(value); }],
    [/^Compare with: (.+)$/, function (value) { return "Karşılaştır: " + piece(value); }],
    [/^Next curriculum case: (.+)$/, function (value) { return "Sıradaki vaka: " + piece(value); }],
    [/^Open case: (.+)$/, function (value) { return "Vakayı aç: " + piece(value); }],
    [/^Comparison with (.+)$/, function (value) { return piece(value) + " ile karşılaştırma"; }],
    [/^Canonical name: (.+)\.$/, function (value) { return "Kanonik ad: " + piece(value) + "."; }],
    [/^German term: (.+)\.$/, function (value) { return "Almanca terim: " + value + "."; }],
    [/^International term: (.+)\.$/, function (value) { return "Uluslararası terim: " + value + "."; }],
    [/^Modification: (.+)$/, function (value) { return "Değişiklik: " + piece(value); }],
    [/^Zoom (.+)$/, function (kind) { return piece(kind) + " yakınlaştır"; }],
    [/^Not quite\. The best answer is: (.+)\.$/, function (answer) { return "Tam değil. En uygun yanıt: " + piece(answer) + "."; }],
    [/^Open (.+) reference$/, function (name) { return piece(name) + " kaydını aç"; }],
    [/^Age: (.+)$/, function (value) { return "Yaş: " + patientFact(value, "age"); }],
    [/^Sex: (.+)$/, function (value) { return "Cinsiyet: " + patientFact(value, "sex"); }],
    [/^Trap: (.+)$/, function (value) { return "Tuzak: " + piece(value); }],
    [/^Source diagnosis: (.+)$/, function (value) { return "Kaynak tanı: " + piece(value); }],
    [/^Method: (.+)$/, function (value) { return "Yöntem: " + piece(value); }],
    [/^Strength: (.+)$/, function (value) { return "Doğrulama düzeyi: " + (translated(value) || value); }],
    [/^(.+), (.+)\. No observation text is recorded for this case\.$/, function (kind, site) { return piece(kind) + ", " + piece(site) + ". Bu vaka için gözlem metni kaydedilmemiştir."; }],
    [/^(.+), (.+)\. No diagnosis is included in this image description\.$/, function (kind, site) { return piece(kind) + ", " + piece(site) + ". Bu görsel açıklamasında tanı yoktur."; }],
    [/^(.+)\. No diagnosis is included in this image description\.$/, function (kind) { return piece(kind) + ". Bu görsel açıklamasında tanı yoktur."; }],
    [/^Scope: (.*)\. Content integrity ID: (.*)\.$/, function (scope, fingerprint) {
      const names = scope === "No sections approved" ? piece(scope) : scope.split(", ").map(function (id) {
        return piece(id.replaceAll("-", " ").replace(/\b\w/g, function (character) { return character.toUpperCase(); }));
      }).join(", ");
      return "Kapsam: " + names + ". İçerik bütünlüğü kimliği: " + fingerprint + ".";
    }],
    [/^Start case: (.+)$/, function (title) { return "Vakayı başlat: " + (translated(title) || title); }],
    [/^(.+?),? (\d+) conditions?$/, function (label, count) { return piece(label) + " " + count + " tanı"; }],
    [/^([^:]+): (.+)$/, function (label, rest) { return (translated(label) || label) + ": " + (translated(rest) || rest); }]
  ];
  function patientFact(value, kind) {
    const text = String(value).trim();
    const origin = /, per the (figure caption|source case text|case text)$/.exec(text);
    const source = origin ? origin[1] : "";
    const core = origin ? text.slice(0, origin.index) : text;
    if (kind === "age") {
      const years = /^(\d+) years(?: at these photographs)?$/.exec(core);
      if (years) {
        const timing = core.includes("at these photographs") ? " (fotoğraflar çekildiğinde)" : "";
        const sourceLabel = source === "figure caption" ? " (şekil açıklamasına göre)" : source ? " (kaynak vaka metnine göre)" : "";
        return years[1] + timing + sourceLabel;
      }
      if (core === "adult") return "Yetişkin";
      if (core === "older adult") return "İleri yaştaki yetişkin";
      if (core === "Not reported") return "Belirtilmemiş";
      if (core === "Not reported for this figure") return "Bu şekil için belirtilmemiş";
    }
    if (kind === "sex") {
      const person = core === "Female" || core === "female" ? "Kadın" : core === "Male" || core === "male" ? "Erkek" : null;
      if (person) {
        const sourceLabel = source === "figure caption" ? " (şekil açıklamasına göre)" : source ? " (kaynak metne göre)" : "";
        return person + sourceLabel;
      }
      if (core === "Not reported") return "Belirtilmemiş";
      if (core === "Not reported for this figure") return "Bu şekil için belirtilmemiş";
    }
    return translated(text) || text;
  }
  function piece(value) {
    return Object.prototype.hasOwnProperty.call(translations, value) ? translations[value] : value;
  }
  const crossLinkLabels = new Map([
    ["Practice case", ["Çalışma vakası", "Übungsfall"]],
    ["Dermoscopy pattern", ["Dermoskopi paterni", "Dermatoskopisches Muster"]],
    ["Compare mimics", ["Taklitçileri karşılaştır", "Ähnliche Befunde vergleichen"]],
    ["Practice chapter", ["Poliklinik bölümü", "Praxiskapitel"]],
    ["Patient information", ["Hasta bilgilendirme", "Patienteninformation"]]
  ]);
  function localizedCrossLink(text, languageIndex) {
    const match = /^([^:]+): ([\w.-]+)$/.exec(text);
    const labels = match && crossLinkLabels.get(match[1]);
    return labels ? labels[languageIndex] + ": " + match[2] : "";
  }
  function translated(value) {
    const crossLink = localizedCrossLink(value, 0);
    if (crossLink) return crossLink;
    if (Object.prototype.hasOwnProperty.call(translations, value)) return translations[value];
    for (const [pattern, replacement] of variableTranslations) {
      const source = pattern.source;
      if (!(source.startsWith("^Clinical photograph") || source.startsWith("^Dermoscopic image") || source.startsWith("^(.+?) and coauthors") || source.startsWith("^Age:") || source.startsWith("^Sex:")) || !pattern.test(value)) continue;
      const groups = pattern.exec(value).slice(1);
      return typeof replacement === "function" ? replacement.apply(null, groups) : value.replace(pattern, replacement);
    }
    if (value.includes(" · ")) {
      let changed = false;
      const mapped = value.split(" · ").map(function (part) {
        const next = translated(part);
        if (next && next !== part) changed = true;
        return next || part;
      });
      if (changed) return mapped.join(" · ");
    }
    for (const [pattern, replacement] of variableTranslations) {
      if (!pattern.test(value)) continue;
      if (typeof replacement === "function") {
        return value.replace(pattern, function () {
          const groups = Array.prototype.slice.call(arguments, 1, arguments.length - 2);
          return replacement.apply(null, groups);
        });
      }
      return value.replace(pattern, replacement);
    }
    return null;
  }
  const conditionNames = {
    "Seborrheic Keratosis": "Seboreik keratoz", "Dermatofibroma": "Dermatofibrom", "Solar Lentigo": "Solar lentigo",
    "Actinic Keratosis": "Aktinik keratoz", "Actinic Cheilitis": "Aktinik keilit",
    "Porokeratosis": "Porokeratoz", "Basal Cell Carcinoma": "Bazal hücreli karsinom",
    "Cutaneous Squamous Cell Carcinoma": "Kutanöz skuamöz hücreli karsinom",
    "Squamous Cell Carcinoma in Situ": "Skuamöz hücreli karsinom in situ",
    "Keratoacanthoma": "Keratoakantom", "Cutaneous Melanoma": "Kutanöz melanom",
    "Lentigo Maligna": "Lentigo maligna", "Lentigo Maligna Melanoma": "Lentigo maligna melanomu",
    "Acral Melanoma": "Akral melanom", "Nodular Melanoma": "Nodüler melanom",
    "Desmoplastic Melanoma": "Desmoplastik melanom",
    "Merkel Cell Carcinoma": "Merkel hücreli karsinom",
    "Sebaceous Carcinoma": "Sebase karsinom",
    "Dermatofibrosarcoma Protuberans": "Dermatofibrosarkoma protuberans",
    "Atypical Fibroxanthoma": "Atipik fibroksantom",
    "Pleomorphic Dermal Sarcoma": "Pleomorfik dermal sarkom",
    "Cutaneous Angiosarcoma": "Kutanöz anjiyosarkom",
    "Kaposi Sarcoma": "Kaposi sarkomu",
    "Extramammary Paget Disease": "Ekstramammaryan Paget hastalığı",
    "Microcystic Adnexal Carcinoma": "Mikrokistik adneksiyal karsinom",
    "Eccrine Porocarcinoma": "Ekrin porokarsinom",
    "Mycosis Fungoides": "Mikozis fungoides", "Sézary Syndrome": "Sézary sendromu",
    "Primary Cutaneous Anaplastic Large-Cell Lymphoma": "Primer kutanöz anaplastik büyük hücreli lenfoma",
    "Atopic Dermatitis": "Atopik dermatit", "Contact Dermatitis": "Kontakt dermatit",
    "Seborrheic Dermatitis": "Seboreik dermatit", "Plaque Psoriasis": "Plak psoriazis",
    "Acne Vulgaris": "Akne vulgaris", "Rosacea": "Rozasea",
    "Chronic Urticaria": "Kronik ürtiker", "Vitiligo": "Vitiligo",
    "Impetigo": "İmpetigo", "Bacterial Folliculitis": "Bakteriyel folikülit",
    "Erysipelas": "Erizipel", "Erythrasma": "Eritrazma",
    "Tinea Corporis": "Tinea korporis", "Tinea Cruris": "Tinea kruris",
    "Tinea Pedis": "Tinea pedis", "Tinea Capitis": "Tinea kapitis",
    "Onychomycosis": "Onikomikoz", "Cutaneous Candidiasis": "Kutanöz kandidiyazis",
    "Pityriasis Versicolor": "Pitriyazis versikolor", "Scabies": "Uyuz",
    "Herpes Simplex": "Herpes simpleks", "Herpes Zoster": "Herpes zoster",
    "Molluscum Contagiosum": "Molluskum kontagiozum",
    "Cutaneous Warts": "Kutanöz siğiller", "Bullous Pemphigoid": "Büllöz pemfigoid",
    "Pemphigus Vulgaris": "Pemfigus vulgaris",
    "Discoid Lupus Erythematosus": "Diskoid lupus eritematozus",
    "Dermatomyositis": "Dermatomiyozit", "Lichen Planus": "Liken planus",
    "Alopecia Areata": "Alopesi areata",
    "Androgenetic Alopecia": "Androgenetik alopesi",
    "Mucous Membrane Pemphigoid": "Mukoz membran pemfigoidi",
    "Dermatitis Herpetiformis": "Dermatitis herpetiformis",
    "Nail Psoriasis": "Tırnak psoriazisi",
    "Chronic Paronychia": "Kronik paronişi",
    "Nail Lichen Planus": "Tırnak liken planusu"
  };
  Object.assign(translations, conditionNames, {
    "All conditions": "Tüm tanılar",
    "BCC dermoscopy quiz": "BHK dermoskopi testi",
    "Level": "Seviye", "Spectrum": "Spektrum", "Skill": "Beceri",
    "e.g. hand, back": "ör. el, sırt",
    "Overview": "Genel Bakış", "Clinical features": "Klinik Bulgular",
    "Dermoscopy": "Dermoskopi", "Differential": "Ayırıcı Tanı",
    "Differential diagnosis": "Ayırıcı Tanı", "Treatment": "Tedavi",
    "Treatment overview": "Tedaviye Genel Bakış",
    "Follow-up and escalation": "Takip ve İleri Değerlendirme",
    "Classification and coding": "Sınıflandırma ve Kodlama",
    "Diagnosis classification": "Tanı Sınıflandırması",
    "Oncology context": "Onkolojik Bağlam", "Sources": "Kaynaklar",
    "Educational media": "Eğitici Görseller", "Learning path": "Öğrenme Yolu",
    "Red flags": "Alarm Bulguları", "Referral / escalation": "Sevk / İleri Değerlendirme",
    "Patient information": "Hasta Bilgilendirme",
    "Patient counseling": "Hasta Bilgilendirmesi",
    "Non-pharmacological care": "İlaç Dışı Yaklaşım",
    "Close details": "Ayrıntıları kapat", "Alternative name": "Diğer ad",
    "Uncategorized": "Kategorisiz",
    "condition records": "tanı kaydı", "clinical categories": "klinik kategori",
    "oncology follow-up protocols": "onkolojik takip protokolü",
    "Media supports visual learning and does not replace clinical examination or histopathologic assessment.": "Görseller eğitimi destekler. Klinik muayene ve histopatolojik değerlendirme ayrıca gereklidir.",
    "Educational image unavailable. Source details remain below.": "Eğitici görsel kullanılamıyor. Kaynak bilgileri aşağıda yer alıyor."
  });
  window.DOCUTIS_LOCALE = {
    conditionName: function (name) { return conditionNames[name] || ""; }
  };
  Object.assign(translations, {
    "Asymmetric thickness": "Asimetrik kalınlık",
    "Notched border": "Çentikli sınır",
    "More than one dark color": "Birden fazla koyu renk",
    "Broad uneven brown patch": "Geniş, düzensiz kahverengi alan",
    "Darker focus at one edge": "Bir kenarda koyu odak",
    "Pale center inside a darker rim": "Koyu kenar içinde açık merkez",
    "Nodule touching a pigmented macule": "Pigmente maküle bitişik nodül",
    "Flat area with a raised dark focus": "Kabartılı koyu odak içeren düz alan",
    "Solitary dark papule": "Tek koyu papül",
    "Irregular brown patch": "Düzensiz kahverengi alan",
    "Pink nodule without brown pigment": "Kahverengi pigment içermeyen pembe nodül",
    "More than one vessel shape": "Birden fazla damar biçimi",
    "Destroyed nail plate": "Harap olmuş tırnak plağı",
    "Pigmented streak on the nail fold": "Tırnak kıvrımında pigmentli çizgi",
    "Small pink scaly spot": "Küçük pembe, skuamlı odak",
    "Small erosion": "Küçük erozyon",
    "Solitary shiny red papule": "Tek parlak kırmızı papül",
    "Surface vessels": "Yüzey damarları",
    "Crater or central plug": "Krater veya merkezî keratin tıkacı",
    "Arborizing vessels": "Dallanan damarlar",
    "Telangiectasia": "Telenjiektazi",
    "Maple-leaf-like areas": "Akçaağaç yaprağı benzeri alanlar",
    "Blue-gray ovoid nests": "Mavi gri oval yuvalar",
    "Change outside this frame": "Bu görüntü dışındaki değişim",
    "Measuring scale in the frame": "Görüntüde ölçüm cetveli",
    "Marker ink": "İşaret kalemi izi",
    "Printed pointer": "Basılı işaret oku",
    "Small brown macule": "Küçük kahverengi makül",
    "Rough stuck-on surface": "Pürtüklü, yapışık görünümlü yüzey",
    "Cerebriform ridges": "Serebriform sırtlar",
    "Flat brown macule": "Düz kahverengi makül",
    "Bright red papule": "Parlak kırmızı papül",
    "Blue papule or macule": "Mavi papül veya makül",
    "Grouped skin-colored papules": "Kümelenmiş deri renginde papüller",
    "Yellow-white lobules": "Sarı beyaz lobüller",
    "Atypical pigment network": "Atipik pigment ağı",
    "Parallel ridge pattern": "Paralel sırt paterni",
    "Parallel furrow pattern": "Paralel oluk paterni",
    "Gray dots around follicular openings": "Folikül açıklıkları çevresinde gri noktalar",
    "Facial pseudo-network": "Yüzde psödoağ",
    "Fibrillar pattern": "Fibriler patern",
    "Irregular acral pigmentation": "Düzensiz akral pigmentasyon",
    "Longitudinal pigmented lines in the nail plate": "Tırnak plağında boyuna pigmentli çizgiler",
    "Red to black structureless blood area": "Kırmızı siyah yapısız kanama alanı",
    "Printed circle and scale": "Basılı daire ve ölçek",
    "Thicker, darker central network": "Merkezde daha kalın ve koyu pigment ağı",
    "Fainter lines toward the edge": "Kenara doğru soluklaşan çizgiler",
    "Darker network near the center": "Merkeze yakın daha koyu pigment ağı",
    "Lighter lines above the center": "Merkezin üzerinde daha açık çizgiler",
    "Eccentric dark blotch": "Merkez dışı koyu leke",
    "Compare the central network with the lighter edge. Its unevenness raises concern in this image. The second case shows why the network alone cannot settle the differential.": "Merkezdeki pigment ağını açık renkli kenarla karşılaştırın. Bu görüntüde ağın düzensizliği şüphe uyandırır. İkinci vaka, ağın tek başına ayırıcı tanıyı sonuçlandırmadığını gösterir.",
    "The network varies across this lesion too. Air bubbles and hairs cross the field. The source reports a nevus with cytologic atypia despite the atypical network.": "Bu lezyonda da pigment ağı alanlar arasında değişir. Hava kabarcıkları ve kıllar görüntüyü örter. Kaynak, atipik ağa rağmen sitolojik atipili nevüs bildirmektedir.",
    "On this heel, the off-center blotch and uneven pigment carry the comparison. Broad parallel ridge bands are not visible in this frame. The source identifies the lesion as an acral melanoma, with histopathology documented at study level.": "Bu topuk lezyonunda merkez dışı koyu leke ve düzensiz pigment dağılımı karşılaştırmanın temel bulgularıdır. Geniş paralel sırt bantları bu görüntüde görülmez. Kaynak lezyonu akral melanom olarak tanımlar. Histopatoloji çalışmanın yöntemlerinde bildirilmiştir.",
    "Brown lines form a net, and the net is uneven: lines change in thickness or darkness from one part of the lesion to another, or the net ends abruptly. The ISD terminology consensus names the network as a basic structure. Atypia is a judgement about this net, not a diagnosis.": "Kahverengi çizgiler bir ağ oluşturur. Çizgilerin kalınlığı veya koyuluğu lezyonun farklı alanlarında değişir ya da ağ aniden sonlanır. Atipi, bu yapının görünümüne ilişkin bir yorumdur ve tek başına tanı değildir.",
    "Find the brown net first. Then compare its lines across the lesion. Say where they are thicker, darker, or missing.": "Önce kahverengi ağı bulun. Ardından çizgileri lezyon boyunca karşılaştırın. Kalın, koyu veya eksik oldukları alanları belirleyin.",
    "Your marks are numbered. Teaching marks begin with E and identify example regions. Compare the reasoning as well as the locations.": "İşaretleriniz numaralıdır. E ile başlayan eğitici işaretler örnek bölgeleri gösterir. Konumların yanı sıra değerlendirmeleri de karşılaştırın.",
    "Compare your leading diagnoses. Which finding is shared, and what could you distinguish from the images alone?": "Ön tanılarınızı karşılaştırın. Ortak bulgu hangisi? Yalnızca görsellerden neyi ayırt edebilirsiniz?",
    "Examine this second lesion before comparing it with the previous heel case.": "İlk topuk vakasıyla karşılaştırmadan önce ikinci lezyonu değerlendirin.",
    "The dermoscopic frame shows how the pigment is organized. The clinical frame shows only a small brown macule with a darker centre.": "Dermoskopik görüntü pigmentin düzenini gösterir. Klinik fotoğrafta yalnızca merkezi daha koyu küçük kahverengi bir makül izlenir."
  });
  Object.assign(translations, {
    "A small brown macule with a darker center and a lighter brown rim sits beside a ruler. A small lighter lobe touches one edge.": "Cetvelin yanında, merkezi koyu ve kenarı açık kahverengi küçük bir makül görülür. Kenarlardan birine daha açık renkli küçük bir çıkıntı bitişir.",
    "A net of brown lines covers most of the lesion. The lines are thicker and darker in the center and fainter toward the edge. A few small dark dots sit in the darker center. A separate brown lobe sits at one side, and tick marks lie along the edge of the field.": "Kahverengi çizgilerden oluşan ağ lezyonun büyük bölümünü kaplar. Çizgiler merkezde daha kalın ve koyu, kenarda daha siliktir. Koyu merkezde birkaç küçük nokta görülür. Bir yanda ayrı bir kahverengi çıkıntı, görüntünün kenarında ölçek işaretleri vardır.",
    "Two shades of brown and an uneven outline are visible on a small lesion. The ruler is a scale, not a skin finding.": "Küçük lezyonda iki kahverengi tonu ve düzensiz bir sınır görülür. Cetvel, deri bulgusu değil ölçektir.",
    "The net is not the same everywhere. Thicker, darker central lines and a separate lobe make the net atypical in this frame. The dark dots are few and small. These are reasons for concern, not a diagnosis.": "Ağ her bölgede aynı görünmez. Merkezdeki daha kalın ve koyu çizgiler ile ayrı çıkıntı bu görüntüde ağı atipik kılar. Koyu noktalar az sayıda ve küçüktür. Bu bulgular şüphe uyandırır, tek başlarına tanı koydurmaz.",
    "The dermoscopic frame shows a net of lines with uneven thickness and a few dark dots. The clinical frame shows only two browns and an uneven outline.": "Dermoskopide kalınlığı değişen çizgilerden oluşan ağ ve birkaç koyu nokta görülür. Klinik fotoğrafta yalnızca iki kahverengi tonu ve düzensiz sınır seçilir.",
    "The reading moves from a small brown macule to a lesion with an uneven net. That supports concern and excision. It does not confirm a diagnosis.": "Küçük kahverengi makülün değerlendirmesine düzensiz ağ bulgusu eklenir. Bu, şüpheyi ve eksizyon kararını destekler. Tanıyı doğrulamaz.",
    "The source labels both panels as one case. The panels are crops from one composite figure at modest resolution. The dark dots are small, so their certainty is probable. A nevus in the same figure has a similar net.": "Kaynak iki paneli aynı vaka olarak tanımlar. Görseller, sınırlı çözünürlüklü birleşik bir şekilden kırpılmıştır. Koyu noktalar küçük olduğundan görülme kesinliği olası düzeydedir. Aynı şekildeki bir nevüste benzer ağ vardır.",
    "A small dark brown macule with an uneven outline sits on hair-bearing skin beside a ruler.": "Kıllı deride cetvelin yanında, sınırları düzensiz küçük koyu kahverengi bir makül görülür.",
    "A net of brown lines covers an irregular brown area. The lines are darker and thicker toward the center. Round clear air bubbles, hairs, and black tick marks cross the field.": "Kahverengi çizgilerden oluşan ağ düzensiz kahverengi bir alanı kaplar. Çizgiler merkeze doğru daha koyu ve kalındır. Şeffaf yuvarlak hava kabarcıkları, kıllar ve siyah ölçek çizgileri görüntüden geçer.",
    "The macule is dark and its outline is uneven. The ruler is a scale.": "Makül koyu renkli ve sınırı düzensizdir. Cetvel ölçektir.",
    "The net is uneven, darker and thicker toward the center. That is the same kind of atypical net seen on a melanoma in situ case from the same figure. Bubbles, hairs, and ticks are not structures.": "Ağ düzensizdir, merkeze doğru koyulaşır ve kalınlaşır. Aynı şekildeki melanom in situ vakasında da bu tür atipik ağ görülür. Kabarcıklar, kıllar ve ölçek çizgileri lezyon yapısı değildir.",
    "The dermoscopic frame shows an uneven net that the clinical frame cannot show.": "Dermoskopik görüntü, klinik fotoğrafta seçilemeyen düzensiz ağı gösterir.",
    "The net makes melanoma a fair concern. It does not move the reading toward the benign result.": "Ağ bulgusu melanom kuşkusunu makul kılar. Benign histopatoloji sonucunu önceden öngördürmez.",
    "The source labels both panels as one case. The panels are crops from one composite figure at modest resolution. Bubbles and hairs hide part of the net.": "Kaynak iki paneli aynı vaka olarak tanımlar. Görseller, sınırlı çözünürlüklü birleşik bir şekilden kırpılmıştır. Kabarcıklar ve kıllar ağın bir bölümünü örter.",
    "A small brown macule on the heel. Its centre is darker and elongated, and lighter brown extends to one side.": "Topukta küçük kahverengi bir makül görülür. Merkezi daha koyu ve uzamış görünür. Açık kahverengi alan bir yana uzanır.",
    "Brown pigment of several shades spreads unevenly. A darker brown-violet irregular blotch sits near the centre, and lighter brown areas lie at the edges. No regular rows of lines or broad parallel bands organize the pigment.": "Birden fazla tondaki kahverengi pigment düzensiz dağılır. Merkeze yakın koyu kahverengi morumsu düzensiz bir leke ve kenarlarda daha açık alanlar görülür. Pigmenti düzenleyen sıralı çizgiler veya geniş paralel bantlar yoktur.",
    "The pigment is irregular in colour and distribution, with an off-centre dark blotch. No parallel ridge bands are visible. Their absence does not lower concern.": "Pigmentin rengi ve dağılımı düzensizdir. Merkez dışı koyu bir leke vardır. Paralel sırt bantları görülmez. Bu bulgunun yokluğu şüpheyi azaltmaz.",
    "The source pairs clinical and dermoscopic panels by letter. The histopathology statement is study-level. The panels are small.": "Kaynak klinik ve dermoskopik panelleri harflerle eşleştirir. Histopatoloji bilgisi çalışma düzeyindedir. Paneller küçüktür.",
    "A heel with scale and creases. A faint small brown spot sits where a printed cyan arrow points.": "Topukta skuam ve kıvrımlar görülür. Basılı turkuaz okun gösterdiği yerde silik küçük kahverengi bir odak vardır.",
    "Fine short brown strokes lie obliquely in evenly spaced parallel rows across the whole lesion. The pale spaces between rows are as wide as or wider than the brown strokes. The colour is a single light brown, and no blotch is present.": "İnce ve kısa kahverengi çizgiler, lezyon boyunca eşit aralıklı paralel sıralarda eğik uzanır. Sıralar arasındaki açık boşluklar çizgiler kadar geniş veya daha geniştir. Tek bir açık kahverengi ton vardır ve koyu leke görülmez.",
    "The dermoscopic frame shows the regular rows that the faint clinical spot cannot show.": "Dermoskopi, klinik fotoğraftaki silik odakta seçilemeyen düzenli sıraları gösterir.",
    "The reading moves from a faint heel spot to an organized regular pattern. That supports the source diagnosis in this frame.": "Silik topuk odağının değerlendirmesine düzenli organize patern eklenir. Bu bulgu, bu görüntüde kaynaktaki tanıyı destekler.",
    "The source pairs clinical and dermoscopic panels by letter. The histopathology statement is study-level. The clinical lesion is faint and found by a printed arrow.": "Kaynak klinik ve dermoskopik panelleri harflerle eşleştirir. Histopatoloji bilgisi çalışma düzeyindedir. Klinik lezyon siliktir ve basılı okla gösterilir.",
    "The field is pink. Fine purple-red lines run in short irregular curves in the center, and small red dots are scattered around them. A small orange-brown crust sits to one side. White hairs cross the field.": "Alan pembe renklidir. İnce mor kırmızı çizgiler merkezde kısa ve düzensiz kavisler oluşturur. Çevrelerinde küçük kırmızı noktalar dağılmıştır. Bir kenarda küçük turuncu kahverengi krut, görüntü boyunca beyaz kıllar görülür.",
    "The dermoscopic frame resolves two vessel shapes that the clinical frame shows only as pink color.": "Klinik fotoğrafta yalnızca pembe renk görünürken dermoskopi iki farklı damar biçimini gösterir.",
    "The caption says panel B is the dermoscopic image of the lesion. The vessels are fine at this resolution, so their certainty is probable. Hair covers part of the field.": "Şekil açıklaması B panelini lezyonun dermoskopik görüntüsü olarak tanımlar. Bu çözünürlükte damarlar ince olduğundan görülme kesinliği olası düzeydedir. Kıllar alanın bir bölümünü örter.",
    "Branching / telangiectatic vascular structures are visible.": "Dallanan veya telenjiektatik damar yapıları görülür.",
    "Translucent to pink structural background without a regular pigment network of a banal nevus.": "Pembe yarı saydam zeminde sıradan bir nevüsün düzenli pigment ağı görülmez."
  });
  Object.assign(translations, {
    "Open-source project links": "Açık kaynak proje bağlantıları",
    "Public preview · Educational use only. Check the review status on each item. Docutis is not validated clinical decision support.": "Herkese açık önizleme. Yalnızca eğitim amaçlıdır. Her içeriğin inceleme durumunu kontrol edin. Docutis, doğrulanmış bir klinik karar destek aracı değildir.",
    "Filter conditions by category": "Tanıları kategoriye göre filtrele",
    "Follow-up content feedback": "Takip içeriği hakkında geri bildirim",
    "Quiz content feedback": "Test içeriği hakkında geri bildirim",
    "Clinical review coverage": "Klinik inceleme kapsamı",
    "Clinical content feedback": "Klinik içerik hakkında geri bildirim",
    "Docutis is an open-source, structured dermatology reference and education toolkit for physicians, medical trainees and other healthcare professionals. It organizes concise educational records, follow-up references, visual learning aids and a small quiz behind a transparent clinical-review status model. It is an educational and professional reference in active development (a public preview, not a finished release) and is not a substitute for individual care. Some assets are clinician reviewed; most content is still review required.": "Docutis, hekimler, sağlık alanında eğitim görenler ve diğer sağlık profesyonelleri için açık kaynaklı, yapılandırılmış bir dermatoloji eğitim ve başvuru kaynağıdır. Klinik inceleme durumunu açıkça göstererek kısa eğitim kayıtları, takip kaynakları, görsel eğitim materyalleri ve bir test sunar. Geliştirilmekte olan bu herkese açık önizleme, bireysel sağlık hizmetinin yerine geçmez. Bazı materyaller hekim tarafından incelenmiştir. İçeriklerin çoğu inceleme beklemektedir.",
    "Coverage is incomplete; many dermatology domains remain future work.": "Kapsam henüz tamamlanmamıştır. Dermatolojinin birçok alanı ileride eklenecektir.",
    "Product-specific dosing and jurisdiction-specific information are included only when supported by traceable current guidelines or regulatory product information and still require professional verification before clinical use.": "Ürüne özgü doz bilgileri ve ülkeye özgü bilgiler yalnızca izlenebilir güncel kılavuzlar veya resmi ürün bilgileriyle desteklendiğinde verilir. Klinik kullanımdan önce uzman doğrulaması gerekir.",
    "A published review requires a current physician decision that matches the content version.": "İncelemenin yayımlanması için içerik sürümüyle eşleşen güncel bir hekim kararı gerekir.",
    "Always verify claims against current guidelines and professional judgment.": "Bilgileri her zaman güncel kılavuzlar ve mesleki değerlendirmeyle doğrulayın.",
    "Inspect the code, roadmap and changelog, or propose sourced corrections through GitHub.": "Kodu, yol haritasını ve değişiklik günlüğünü inceleyebilir veya GitHub üzerinden kaynak göstererek düzeltme önerebilirsiniz.",
    "Docutis is intended for educational and informational purposes only. It does not replace professional medical judgment, diagnosis, treatment decisions or consultation of current clinical guidelines.": "Docutis yalnızca eğitim ve bilgilendirme amaçlıdır. Hekim değerlendirmesinin, tanının, tedavi kararlarının veya güncel klinik kılavuzlara başvurmanın yerine geçmez.",
    "Docutis · Open-source dermatology reference toolkit · Public preview": "Docutis · Açık kaynaklı dermatoloji başvuru kaynağı · Herkese açık önizleme",
    "Project documentation and source": "Proje belgeleri ve kaynak kodu",
    "Kutanes Melanom · AJCC 8 · Stadien 0–IIC · Ärztliche Prüfung ausstehend.": "Kutanöz melanom · AJCC 8 · Evre 0–IIC · Hekim incelemesi bekleniyor.",
    "pT1 ohne a/b": "pT1 (a/b belirtilmemiş)",
    "pT2 ohne a/b": "pT2 (a/b belirtilmemiş)",
    "pT3 ohne a/b": "pT3 (a/b belirtilmemiş)",
    "pT4 ohne a/b": "pT4 (a/b belirtilmemiş)",
    "pTX (nicht beurteilbar)": "pTX (değerlendirilemiyor)",
    "T0 (kein nachweisbarer Primärtumor)": "T0 (primer tümör saptanmamış)",
    "cN0 · klinisch negativ": "cN0 · klinik olarak negatif",
    "pN0 · pathologisch negativ": "pN0 · patolojik olarak negatif",
    "N+ · regionäre Metastasierung": "N+ · bölgesel metastaz",
    "cM0 · kein Hinweis": "cM0 · metastaz bulgusu yok",
    "M1 · nachgewiesen": "M1 · metastaz doğrulandı",
    "Unbekannt / kein R0": "Bilinmiyor veya R0 değil",
    "R0 dokumentiert": "R0 belgelendi",
    "N+ umfasst auch Satelliten-, Mikrosatelliten- und In-transit-Metastasen. Bei abweichender oder unbekannter TNM-Version den Befund separat prüfen.": "N+ uydu, mikrouydu ve in-transit metastazları da kapsar. TNM sürümü farklı veya bilinmiyorsa raporu ayrıca değerlendirin.",
    "AJCC 8 · Tabellen 2, 5 und 6": "AJCC 8 · Tablo 2, 5 ve 6",
    "Deutsche S3-Leitlinie Melanom · Version 3.3": "Alman S3 melanom kılavuzu · Sürüm 3.3",
    "Which ABCDE feature explicitly describes change over time?": "ABCDE ölçütlerinden hangisi zaman içindeki değişimi tanımlar?",
    "Evolution means a lesion is changing over time. It is assessed with the overall clinical and dermoscopic pattern, not in isolation.": "Evrim, lezyonun zamanla değişmesidir. Genel klinik ve dermoskopik paternle birlikte değerlendirilir.",
    "Which schematic vascular clue is classically associated with basal cell carcinoma?": "Şemadaki hangi damar bulgusu klasik olarak bazal hücreli karsinomla ilişkilidir?",
    "Arborising vessels are a classically associated high-yield schematic dermoscopic clue for basal cell carcinoma, although diagnosis and subtype assessment still require the full clinical-pathologic context.": "Dallanan damarlar, bazal hücreli karsinomla klasik olarak ilişkili önemli bir dermoskopik ipucudur. Tanı ve alt tip değerlendirmesi klinik ve patolojik bağlamın tamamını gerektirir.",
    "Which distribution best fits the common plaque psoriasis pattern shown in the schematic?": "Şemada gösterilen tipik plak psoriazis paternine en çok hangi dağılım uyar?",
    "Plaque psoriasis commonly involves the scalp and extensor surfaces; site-specific variants can look different.": "Plak psoriazis sıklıkla saçlı deriyi ve ekstansör yüzleri tutar. Bölgeye özgü varyantlar farklı görünebilir.",
    "Which finding most strongly supports acne vulgaris over rosacea in this learning set?": "Bu eğitim setinde hangi bulgu rozaseaya kıyasla akne vulgarisi en güçlü biçimde destekler?",
    "Comparing the clinical and dermoscopic views, which description best matches the dermoscopic pattern?": "Klinik ve dermoskopik görüntüleri karşılaştırdığınızda, dermoskopik paterni en iyi hangi ifade tanımlar?",
    "On this dermoscopic photograph, which vessel pattern is most clearly represented?": "Bu dermoskopik fotoğrafta en belirgin damar paterni hangisidir?",
    "Which lesion morphology is most evident in this clinical photograph?": "Bu klinik fotoğrafta en belirgin lezyon morfolojisi hangisidir?",
    "Which visible lesion supports acne vulgaris over rosacea in this clinical photograph?": "Bu klinik fotoğrafta görülen hangi lezyon akne vulgarisi rozaseaya kıyasla destekler?",
    "Describe the central network and compare it with the periphery before naming a diagnosis. The source identifies this lesion as histopathology-confirmed melanoma in situ; no single visual clue establishes a diagnosis on its own.": "Tanı adı koymadan önce merkezdeki ağı ve çevreyle farkını tarif edin. Kaynak bu lezyonu histopatolojiyle doğrulanmış melanoma in situ olarak bildiriyor; tek bir görsel ipucu tek başına tanı koydurmaz.",
    "The source describes a clinician-authored dermoscopic image of nodular basal cell carcinoma with branching vessels. Pink lesions can have other causes, including amelanotic melanoma; the image alone is not a diagnosis.": "Kaynak, nodüler bazal hücreli karsinom olarak etiketlenmiş hekim kaynaklı dermoskopik görüntüde dallanan damarları tarif ediyor. Pembe lezyonların amelanotik melanom dâhil başka nedenleri olabilir; tek başına görüntü tanı koydurmaz.",
    "The photograph shows sharply demarcated plaques with prominent white scale. Clinical morphology, site and history should be assessed together; this image is an educational example, not a stand-alone diagnosis.": "Fotoğrafta belirgin beyaz skuamlı, keskin sınırlı plaklar görülüyor. Klinik morfoloji, yerleşim ve öykü birlikte değerlendirilmelidir; bu görüntü tek başına tanı koydurmaz.",
    "The clinical photograph shows comedonal acne. Comedones are characteristic of acne and are not a typical rosacea feature; the whole clinical context still matters.": "Klinik fotoğrafta komedonal akne görülüyor. Komedonlar akne için karakteristiktir ve rozaseada tipik değildir; yine de klinik bağlamın tamamı önemlidir.",
    "A uniform network with identical lines throughout": "Tüm alanda aynı çizgilerden oluşan düzenli bir ağ",
    "A darker, thicker central network with a few dark dots": "Merkezde daha koyu ve kalın bir ağ, ayrıca birkaç koyu nokta",
    "Only regular dotted vessels on a red background": "Kırmızı zemin üzerinde yalnızca düzenli noktasal damarlar",
    "Only branching vessels on a translucent background": "Yarı saydam zeminde yalnızca dallanan damarlar",
    "Well-demarcated extensor plaques with adherent white scale": "Yapışık beyaz skuamlı, keskin sınırlı ekstansör plaklar",
    "An annular plaque with central clearing": "Merkezî açılma gösteren halka biçimli plak",
    "Grouped vesicles on an erythematous base": "Eritemli zeminde kümelenmiş veziküller",
    "A flaccid superficial blister": "Gevşek, yüzeyel bir bül",
    "Clinical photograph · Wikimedia Commons": "Klinik fotoğraf · Wikimedia Commons",
    "Clinical photograph · WIKIDERM": "Klinik fotoğraf · WIKIDERM",
    "Clinical view · Figure 2A": "Klinik görüntü · Şekil 2A",
    "Dermoscopy · Figure 2B": "Dermoskopi · Şekil 2B",
    "Dermoscopy · WIKIDERM": "Dermoskopi · WIKIDERM",
    "Clinical review pending": "Hekim incelemesi bekleniyor",
    "Review invalidated after content change": "İçerik değişikliği nedeniyle önceki hekim incelemesi geçersiz",
    "Review required": "Hekim incelemesi gerekli",
    "De Giorgi et al., Cancers 2026, Figure 2A. CC BY 4.0. Cropped from the composite figure by Docutis.": "De Giorgi ve ark., Cancers 2026, Şekil 2A. CC BY 4.0. Docutis tarafından bileşik şekilden kırpılmıştır.",
    "De Giorgi et al., Cancers 2026, Figure 2B. CC BY 4.0. Cropped from the composite figure by Docutis.": "De Giorgi ve ark., Cancers 2026, Şekil 2B. CC BY 4.0. Docutis tarafından bileşik şekilden kırpılmıştır.",
    "Dr. Thomas Brinkmeier, WIKIDERM. CC BY 4.0. Resized by Docutis; no clinical crop or annotation.": "Dr. Thomas Brinkmeier, WIKIDERM. CC BY 4.0. Docutis tarafından yeniden boyutlandırılmıştır; klinik kırpma veya anotasyon yapılmamıştır.",
    "Dr. Gandikota Raghurama Rao, 2702 Psoriasis.jpg. CC BY 4.0. Orientation normalized and recompressed by Docutis.": "Dr. Gandikota Raghurama Rao, 2702 Psoriasis.jpg. CC BY 4.0. Docutis tarafından yönü düzeltilip yeniden sıkıştırılmıştır.",
    "Clinical view of a small pigmented macule": "Küçük pigmentli makülün klinik görüntüsü",
    "Dermoscopy of the same pigmented macule": "Aynı pigmentli makülün dermoskopisi",
    "Dermoscopy of a nodular lesion": "Nodüler lezyonun dermoskopisi",
    "One view from a published clinical and dermoscopic pair. The case diagnosis remains hidden until the learner reveals the answer.": "Yayımlanmış klinik ve dermoskopik görüntü çiftinin bir görünümü. Öğrenen yanıtı açana kadar vaka tanısı gizli kalır.",
    "The source caption pairs this dermoscopic view with the clinical view as one histopathology-confirmed case. The pair supports visual comparison, not image-only diagnosis.": "Kaynak açıklaması bu dermoskopik görüntüyü histopatolojiyle doğrulanmış aynı vakanın klinik görüntüsüyle eşleştirir. Görseller karşılaştırmayı destekler; yalnızca görüntüye dayanarak tanı koydurmaz.",
    "An original clinician-authored dermoscopic photograph with branching vessels. The source labels it as nodular basal cell carcinoma; this clue is not specific enough to diagnose a new lesion alone.": "Dallanan damarların görüldüğü, hekim tarafından çekilmiş özgün dermoskopik fotoğraf. Kaynak bunu nodüler bazal hücreli karsinom olarak tanımlar; bu ipucu yeni bir lezyonda tek başına tanı koyduracak özgüllükte değildir.",
    "A real clinical photograph of scaly plaques replaces the previous body-distribution drawing. It illustrates one clinical morphology, not every psoriasis presentation.": "Skuamlı plakları gösteren gerçek klinik fotoğraf önceki vücut dağılımı çiziminin yerini alır. Tek bir klinik morfoloji örneğidir; psoriazisin tüm görünümlerini temsil etmez.",
    "An original clinician-authored clinical photograph emphasizing comedones as a visible acne lesion. It does not represent every acne phenotype.": "Komedonları görünür akne lezyonları olarak öne çıkaran, hekim tarafından çekilmiş özgün klinik fotoğraf. Aknenin tüm fenotiplerini temsil etmez.",
    "Clinical photograph of extensor plaques": "Ekstansör plakların klinik fotoğrafı",
    "Clinical photograph of comedonal acne": "Komedonal aknenin klinik fotoğrafı",
    "Clinical close-up of a small brown macule with a darker center and a lighter rim beside a blue ruler.": "Mavi bir cetvelin yanında, merkezi daha koyu ve çevresi daha açık küçük kahverengi makülün yakın klinik görüntüsü.",
    "Dermoscopy of the matching brown lesion showing a darker central network, several dark dots and a small peripheral lobe.": "Aynı kahverengi lezyonun dermoskopisinde merkezde daha koyu ağ, birkaç koyu nokta ve periferde küçük bir lob görülüyor.",
    "Dermoscopic close-up of a nodular lesion with branching vessels on a translucent pink background.": "Yarı saydam pembe zeminde dallanan damarlar içeren nodüler lezyonun dermoskopik yakın görüntüsü.",
    "Clinical photograph showing sharply bordered, scaly plaques over both extensor knees.": "Her iki ekstansör dizde keskin sınırlı, skuamlı plakları gösteren klinik fotoğraf.",
    "Clinical photograph showing sharply bordered, thickly scaly plaques over paired extensor skin; the source does not specify the exact site.": "Kaynağın tam yerleşimini belirtmediği, eşleşen ekstansör deri alanlarında keskin sınırlı ve yoğun skuamlı plakları gösteren klinik fotoğraf.",
    "Close-up clinical photograph of forehead skin with many small, skin-coloured follicular papules and a comedonal texture.": "Alın derisinde çok sayıda küçük, deri renginde foliküler papül ve komedonal doku görünümünü gösteren yakın klinik fotoğraf.",
    "Well-demarcated plaques with adherent white scale": "Yapışık beyaz skuamlı, keskin sınırlı plaklar",
    "Comedones": "Komedonlar",
    "Thicker/darker central network with a few dark dots": "Merkezde kalınlaşmış/koyulaşmış ağ ve birkaç koyu nokta",
    "Comedones are characteristic acne lesions and are not a typical rosacea feature.": "Komedonlar aknenin karakteristik lezyonlarıdır. Rozaseada tipik değildir.",
    "What is the appropriate next diagnostic step when an actinic keratosis is persistently thickened, tender or concerning for invasion?": "Aktinik keratozda kalıcı kalınlaşma, hassasiyet veya invazyon şüphesi varsa bir sonraki tanısal adım nedir?",
    "Diagnostic uncertainty or concern for invasive squamous cell carcinoma warrants biopsy or specialist assessment.": "Tanısal belirsizlikte veya invaziv skuamöz hücreli karsinom şüphesinde biyopsi ya da uzman değerlendirmesi gerekir.",
    "Which option belongs in the first-line treatment hierarchy for atopic dermatitis?": "Atopik dermatitin ilk basamak tedavisine hangi seçenek dahildir?",
    "Regular moisturization and appropriately selected topical anti-inflammatory therapy form the first-line structured approach; escalation depends on severity and response.": "Düzenli nemlendirme ve uygun topikal antiinflamatuvar tedavi ilk basamağı oluşturur. Üst basamağa geçiş şiddete ve yanıta bağlıdır.",
    "Which finding should prompt consideration of ophthalmic assessment in rosacea?": "Rozaseada hangi bulgu göz hastalıkları değerlendirmesini düşündürmelidir?",
    "Ocular symptoms are an escalation clue and may require ophthalmic assessment.": "Göze ait belirtiler, değerlendirmeyi derinleştirmek için bir uyarıdır ve göz hastalıkları değerlendirmesi gerektirebilir.",
    "When tinea corporis morphology is atypical or treatment fails, which step supports confirmation?": "Tinea korporis atipik görünüyorsa veya tedavi başarısızsa hangi adım tanıyı doğrulamaya yardımcı olur?",
    "Microscopy or culture can support confirmation when morphology is atypical or treatment fails; corticosteroid monotherapy can obscure infection.": "Atipik görünümde veya tedavi başarısızlığında mikroskopi ya da kültür tanıyı destekleyebilir. Kortikosteroid monoterapisi enfeksiyonu maskeleyebilir.",
    "Border irregularity": "Sınır düzensizliği",
    "Evolution": "Zamanla değişim",
    "Color variation": "Renk çeşitliliği",
    "Arborising vessels": "Dallanan damarlar",
    "Regular dotted vessels": "Düzenli noktasal damarlar",
    "Comma vessels": "Virgül biçimli damarlar",
    "Glomerular vessels": "Glomerüler damarlar",
    "Dermatomal trunk only": "Yalnızca gövdede dermatomal dağılım",
    "Scalp and extensor surfaces": "Saçlı deri ve ekstansör yüzler",
    "Finger webs only": "Yalnızca el parmak araları",
    "Unilateral eyelid only": "Yalnızca tek taraflı göz kapağı",
    "Open and closed comedones": "Açık ve kapalı komedonlar",
    "Persistent centrofacial erythema": "Kalıcı sentrofasiyal eritem",
    "Ocular irritation": "Oküler irritasyon",
    "Ignore the change": "Değişikliği göz ardı etmek",
    "Biopsy or specialist assessment": "Biyopsi veya uzman değerlendirmesi",
    "Assign melanoma staging": "Melanom evresi belirlemek",
    "Use dermoscopy as definitive proof": "Dermoskopiyi kesin kanıt olarak kullanmak",
    "Regular moisturization with appropriate topical anti-inflammatory therapy": "Düzenli nemlendirme ve uygun topikal antiinflamatuvar tedavi",
    "Routine systemic therapy for every presentation": "Her olguda rutin sistemik tedavi",
    "Surgery": "Cerrahi",
    "No barrier care": "Deri bariyerine yönelik bakım uygulamamak",
    "An isolated comedone": "Tek bir komedon",
    "Ocular symptoms": "Oküler belirtiler",
    "A single freckle": "Tek bir çil",
    "Stable scalp scale": "Değişmeyen saçlı deri skuamı",
    "Microscopy or culture": "Mikroskopi veya kültür",
    "Corticosteroid monotherapy": "Kortikosteroid monoterapisi",
    "Oncology staging": "Onkolojik evreleme",
    "No reassessment": "Yeniden değerlendirme yapmamak"
  });
  Object.assign(translations, {
    "Cutaneous melanoma": "Kutanöz melanom",
    "Cutaneous squamous cell carcinoma": "Kutanöz skuamöz hücreli karsinom",
    "Melanoma in situ (Stage 0)": "Melanom in situ (Evre 0)",
    "German S3 follow-up schedule: No Stage 0-specific structured follow-up interval is defined. The formal risk-adapted follow-up tables begin with Stage IA.": "Alman S3 takip şemasında Evre 0’a özgü yapılandırılmış takip aralığı tanımlanmamıştır. Resmî risk uyarlamalı tablolar Evre IA ile başlar.",
    "German clinical-practice context": "Almanya’daki klinik uygulama",
    "Formal German S3 surveillance tables begin at Stage IA. German expert information for melanoma in situ separately supports dermatology follow-up at least annually, with shorter intervals for multiple or atypical nevi, a previous melanoma, relevant family history or other clinically significant melanoma-risk features.": "Alman S3 izlem tabloları Evre IA ile başlar. Almanya’daki uzman kaynakları, melanom in situ için en az yılda bir dermatolojik izlemi destekler. Çok sayıda veya atipik nevüs, önceki melanom, ilgili aile öyküsü ya da başka klinik risk etkenleri varsa aralık kısaltılabilir.",
    "Self-examination": "Kendi kendine muayene",
    "Monthly skin self-examination should be encouraged, with help for difficult-to-see areas when needed.": "Ayda bir kendi kendine deri muayenesi teşvik edilmelidir. Görülmesi zor bölgeler için gerektiğinde yardım alınabilir.",
    "International context": "Uluslararası kılavuz bağlamı",
    "American Academy of Dermatology guidance supports ongoing dermatologist-led complete skin examinations after melanoma, with frequency individualized by stage and risk and at least annual examinations after more frequent follow-up ends. This context does not replace or extend the German S3 Stage 0 schedule.": "Amerikan Dermatoloji Akademisi, melanom sonrasında dermatolog tarafından düzenli tam deri muayenesini destekler. Sıklık evreye ve riske göre belirlenir. Daha sık takip dönemi bitince en az yılda bir muayene yapılır. Bu bilgi Alman S3 Evre 0 şemasının yerine geçmez ve kapsamını genişletmez.",
    "Guidance without a Stage 0-specific S3 interval": "Evre 0 için S3 aralığı bulunmadığında takip yaklaşımı",
    "The absence of a Stage 0-specific S3 schedule does not mean that dermatologic surveillance is unnecessary, and the Stage IA schedule must not be extrapolated to Stage 0.": "Evre 0’a özgü S3 şeması bulunmasa da dermatolojik izlem gereklidir. Evre IA şeması Evre 0’a uygulanmamalıdır.",
    "Regular dermatologic surveillance is appropriate. German expert information supports at least annual full-skin examination, with shorter intervals when additional melanoma risk factors are present.": "Düzenli dermatolojik izlem uygundur. Almanya’daki uzman kaynakları en az yılda bir tam deri muayenesini destekler. Ek melanom risk etkenleri varsa aralık kısaltılabilir.",
    "Not routinely recommended for Stage 0. The German S3 risk-adapted algorithm assigns ultrasound only in selected invasive-stage groups.": "Evre 0’da rutin önerilmez. Alman S3 algoritmasında ultrason yalnızca bazı invaziv evre gruplarında yer alır.",
    "Not routinely recommended for Stage 0. The German S3 risk-adapted algorithm assigns S100B only in selected invasive-stage groups.": "Evre 0’da rutin önerilmez. Alman S3 algoritmasında S100B yalnızca bazı invaziv evre gruplarında yer alır.",
    "Not routinely recommended in asymptomatic Stage 0 patients. Symptoms or another clinical indication require diagnostic assessment outside routine surveillance.": "Semptomsuz Evre 0 hastalarında rutin önerilmez. Belirti veya başka klinik endikasyon varsa rutin izlem dışında tanısal değerlendirme gerekir.",
    "Stage IA": "Evre IA",
    "Cutaneous melanoma, stage IA.": "Kutanöz melanom, Evre IA.",
    "The German guideline recommends 10 years of follow-up for invasive melanoma and lifelong self-examination.": "Alman kılavuzu invaziv melanomda 10 yıl izlem ve yaşam boyu kendi kendine muayene önerir.",
    "Years 1–3": "1–3. yıllar",
    "Years 4–5": "4–5. yıllar",
    "Years 6–10": "6–10. yıllar",
    "Stages IB–IIB": "Evre IB–IIB",
    "Stages IB through IIB; the ultrasound recommendation assumes correct pathological staging with sentinel lymph node biopsy.": "Evre IB–IIB. Ultrason önerisi, sentinel lenf nodu biyopsisiyle doğru patolojik evrelemenin yapılmış olmasına dayanır.",
    "Only after correct pathological staging with sentinel lymph node biopsy; otherwise use the stage IIC schedule.": "Yalnızca sentinel lenf nodu biyopsisiyle doğru patolojik evreleme sonrasında uygulanır. Aksi halde Evre IIC şeması kullanılır.",
    "Stages IIC–IV (R0 resected)": "Evre IIC–IV (R0 rezeksiyon)",
    "Completely resected disease (R0) only; active metastatic disease requires an individualized treatment and monitoring plan.": "Yalnızca tam rezeke edilmiş (R0) hastalık için geçerlidir. Aktif metastatik hastalıkta bireysel tedavi ve izlem planı gerekir.",
    "The guideline recommends regular self-examination. Patients should be counselled on UV protection, with particular emphasis on patients with BCC syndromes or chronic immunosuppression. Other modalities are not assigned fixed routine intervals in the follow-up section. Chronic immunosuppression does not create a separate numerical follow-up schedule in this protocol.": "Kılavuz düzenli kendi kendine muayene önerir. Özellikle bazal hücreli karsinom sendromu veya kronik immünsüpresyonu olanlara UV korunması anlatılmalıdır. Takip bölümünde diğer yöntemler için sabit rutin aralıklar veya kronik immünsüpresyon için ayrı bir sayısal şema tanımlanmaz.",
    "Isolated, surgically treated, low-recurrence-risk BCC": "Cerrahi tedavi uygulanmış, nüks riski düşük tek bazal hücreli karsinom",
    "Isolated, surgically treated BCC with a low risk of recurrence.": "Cerrahi tedavi uygulanmış, nüks riski düşük tek bazal hücreli karsinom.",
    "6 months after treatment": "Tedaviden 6 ay sonra",
    "One examination to exclude local recurrence.": "Lokal nüksü dışlamak için bir muayene.",
    "Thereafter": "Sonrasında",
    "Multiple BCCs / high recurrence risk / locally advanced / metastatic / syndromic": "Çoklu bazal hücreli karsinom, yüksek nüks riski, lokal ileri, metastatik veya sendromik hastalık",
    "The guideline combines multiple BCCs, high recurrence risk, locally advanced BCC, metastatic BCC and syndromes in one follow-up recommendation.": "Kılavuz çoklu, yüksek nüks riskli, lokal ileri ve metastatik bazal hücreli karsinom ile sendromları tek takip önerisinde birleştirir.",
    "Every 3 months until more than 2 years without new BCC or recurrence": "Yeni bazal hücreli karsinom veya nüks olmadan 2 yıldan uzun süre geçene kadar 3 ayda bir",
    "Closer follow-up may be required on an individual basis.": "Bireysel duruma göre daha yakın izlem gerekebilir.",
    "Continue every 3 months until more than 2 years without a new BCC or recurrence; do not transition to annual merely because two calendar years have elapsed.": "Yeni bazal hücreli karsinom veya nüks olmadan 2 yıldan uzun süre geçene dek 3 ayda bir izlem sürdürülür. Yalnızca iki takvim yılı geçtiği için yıllık takibe geçilmez.",
    "After more than 2 event-free years": "Yeni tümör veya nüks olmadan 2 yıldan uzun süre sonra",
    "A new BCC or recurrence does not automatically qualify for this reduced frequency.": "Yeni bazal hücreli karsinom veya nüks gelişmesi durumunda daha seyrek izleme otomatik olarak geçilmez.",
    "Only if no new BCC or recurrence has occurred for more than 2 years.": "Yalnızca 2 yıldan uzun süredir yeni bazal hücreli karsinom veya nüks gelişmemişse.",
    "Clinical examination includes full-skin inspection and inspection and palpation of the primary scar, in-transit pathway and regional lymph nodes.": "Klinik muayene tüm derinin incelenmesini, primer skarın, in-transit yayılım hattının ve bölgesel lenf nodlarının inspeksiyon ve palpasyonunu içerir.",
    "Chest radiography and abdominal ultrasound are not intended as routine follow-up.": "Akciğer grafisi ve abdominal ultrason rutin takip için öngörülmez.",
    "Low risk": "Düşük risk",
    "R0-resected primary tumor: tumor thickness ≤ 6 mm, or ≤ 4 mm with desmoplasia, and differentiation grade G1–2.": "R0 rezeke primer tümör. Kalınlık ≤ 6 mm veya desmoplazi varsa ≤ 4 mm. Diferansiyasyon derecesi G1–2.",
    "Years 1–2": "1–2. yıllar",
    "Not a fixed routine for every low-risk situation; use for an unclear palpation finding.": "Her düşük riskli olguda rutin uygulanmaz. Palpasyon bulgusu belirsizse kullanılır.",
    "The schedule does not specify routine imaging.": "Şema rutin görüntüleme öngörmez.",
    "Years 3–5": "3–5. yıllar",
    "The schedule does not specify a routine interval.": "Şemada rutin aralık belirtilmemiştir.",
    "The schedule does not specify a fixed tumor-specific interval for this group.": "Bu grup için tümöre özgü sabit takip aralığı belirtilmemiştir.",
    "High risk": "Yüksek risk",
    "R0-resected primary tumor with tumor thickness > 6 mm, > 4 mm with desmoplasia, differentiation grade G3–4 or perineural tumor growth; the guideline also lists immunosuppression and secondary tumors as high-risk factors.": "R0 rezeke primer tümörde kalınlık > 6 mm, desmoplazi varsa > 4 mm, diferansiyasyon derecesi G3–4 veya perinöral tümör büyümesi. Kılavuz immünsüpresyonu ve sekonder tümörleri de yüksek risk etkenleri arasında sayar.",
    "Frequency depends on risk factors.": "Sıklık risk etkenlerine bağlıdır.",
    "The schedule interval applies to perineural tumor growth. For findings suspicious for metastasis, imaging is diagnostic work-up rather than a fixed routine interval.": "Şemadaki aralık perinöral tümör büyümesi için geçerlidir. Metastaz şüphesinde görüntüleme tanısal amaçla yapılır.",
    "Year 3": "3. yıl",
    "Depends on risk factors.": "Risk etkenlerine bağlıdır.",
    "The schedule does not specify routine imaging from year 4 onward.": "Şema 4. yıldan itibaren rutin görüntüleme öngörmez.",
    "Immunosuppression": "İmmünsüpresyon",
    "Patients receiving immunosuppression; the individual risk profile determines the frequency range.": "İmmünsüpresif tedavi alan hastalarda takip sıklığını bireysel risk profili belirler.",
    "According to the individual risk profile.": "Bireysel risk profiline göre.",
    "Locally advanced / metastatic": "Lokal ileri / metastatik",
    "Locally advanced or metastatic disease; interdisciplinary individualization remains necessary.": "Lokal ileri veya metastatik hastalıkta izlem disiplinler arası değerlendirmeyle bireyselleştirilir.",
    "After locally advanced or metastatic cSCC; also for diagnostic work-up of findings suspicious for metastasis.": "Lokal ileri veya metastatik kutanöz skuamöz hücreli karsinom sonrasında ve metastaz şüphesi taşıyan bulguların tanısal değerlendirmesinde.",
    "Clinical examination": "Klinik muayene",
    "Lymph node ultrasound": "Lenf nodu ultrasonu",
    "Cross-sectional imaging": "Kesitsel görüntüleme",
    "Annually": "Yılda bir",
    "At least annually": "En az yılda bir",
    "Not specified": "Belirtilmemiş",
    "Not specified in the guideline": "Kılavuzda belirtilmemiş",
    "Not routinely scheduled": "Rutin olarak planlanmaz",
    "Risk-adapted": "Riske göre uyarlanır",
    "Guideline basis and clinical governance": "Kılavuz dayanağı ve klinik inceleme",
    "Open the official guideline (new tab)": "Resmî kılavuzu aç (yeni sekme)",
    "Supporting Context Sources": "Bağlamı Destekleyen Kaynaklar",
    "German expert-practice context": "Almanya’daki uzman uygulaması",
    "German stage-based clinical context": "Almanya’da evreye dayalı klinik yaklaşım"
  });
  Object.assign(translations, {
    "Large plantar pigmented macule": "Ayak tabanında geniş pigmente makül",
    "Nodular lesion dermatoscopy with vessels": "Damarların görüldüğü nodüler lezyonun dermoskopisi",
    "Pigmented lesion dermatoscopy on the back": "Sırtta pigmente lezyonun dermoskopisi",
    "Field change on the dorsum of the hand": "El sırtında yaygın deri değişikliği",
    "Two neighboring lesions on the upper back": "Üst sırtta komşu iki lezyon",
    "Dark lesion thicker on one side": "Bir tarafı daha kalın koyu lezyon",
    "Dark lesion with an uneven edge": "Düzensiz kenarlı koyu lezyon",
    "Lesion with several dark colors": "Birden fazla koyu renk içeren lezyon",
    "Broad brown patch with an uneven edge": "Düzensiz kenarlı geniş kahverengi yama",
    "Brown lesion with a pale center": "Merkezi açık renkli kahverengi lezyon",
    "Red nodule beside a dark macule": "Koyu makül yanında kırmızı nodül",
    "Flat brown area beside a blue-black papule": "Mavi-siyah papül yanında düz kahverengi alan",
    "Single dark papule with a brown edge": "Kahverengi kenarlı tek koyu papül",
    "Brown patch beside a skin crease": "Deri kıvrımı yanında kahverengi yama",
    "Pink nodule inside a drape": "Örtünün açıklığında pembe nodül",
    "Pink field with more than one vessel shape": "Birden fazla damar biçimi içeren pembe alan",
    "Damaged thumbnail with dark debris": "Koyu birikim içeren hasarlı başparmak tırnağı",
    "Small eroded spot on the ear": "Kulakta küçük erozyonlu odak",
    "Shiny red papule on hair-bearing skin": "Kıllı deride parlak kırmızı papül",
    "Nodule with a dark plugged center": "Merkezinde koyu tıkaç bulunan nodül",
    "Five looks in one teaching plate": "Tek eğitim görselinde beş görünüm",
    "Rough brown papule": "Pürtüklü kahverengi papül",
    "Ridged surface under a dermatoscope": "Dermoskopide kabartılı yüzey",
    "Many brown spots on the back of a hand": "El sırtında çok sayıda kahverengi leke",
    "Two bright red papules": "Parlak kırmızı iki papül",
    "Small blue spot under hair": "Saçların altında küçük mavi odak",
    "Brown patch with ink dots": "Mürekkep noktaları içeren kahverengi yama",
    "A group of papules on the chest": "Göğüste papül kümesi",
    "Dark patch under a fingernail": "El tırnağı altında koyu alan",
    "A light brown patch on the forehead": "Alında açık kahverengi yama",
    "A pink-brown patch on the back": "Sırtta pembe-kahverengi yama",
    "A small brown macule on the thigh": "Uylukta küçük kahverengi makül",
    "A dark brown macule on the lower leg": "Alt bacakta koyu kahverengi makül",
    "A pink papule in the scalp": "Saçlı deride pembe papül",
    "A brown macule on the heel": "Topukta kahverengi makül",
    "A faint brown patch near the eye": "Göz yakınında silik kahverengi yama",
    "A light brown patch on the eyelid": "Göz kapağında açık kahverengi yama",
    "A small brown macule on the heel with a dark centre": "Topukta koyu merkezli küçük kahverengi makül",
    "A faint brown spot on the heel": "Topukta silik kahverengi odak",
    "A dark brown macule on the sole": "Ayak tabanında koyu kahverengi makül",
    "A dark spot on a fingertip": "Parmak ucunda koyu odak",
    "A brown band on a child's toenail": "Çocuğun ayak tırnağında kahverengi bant",
    "A broad dark band on a child's fingernail": "Çocuğun el tırnağında geniş koyu bant",
    "A discoloured great toenail with a split": "Rengi değişmiş ve yarılmış ayak başparmak tırnağı",
    "A cluster of small brown spots on the sole": "Ayak tabanında küçük kahverengi odak kümesi",
    "A small dark spot on the sole": "Ayak tabanında küçük koyu odak",
    "A large dark patch on the outer heel": "Topuğun dış bölümünde geniş koyu yama",
    "A brown oval patch at the base of a finger": "Parmak tabanında oval kahverengi yama",
    "A narrow brown band in an adult's fingernail": "Erişkinin el tırnağında dar kahverengi bant",
    "A dark blot under a nail": "Tırnak altında koyu leke",
    "A firm brown papule on the skin": "Deride sert kahverengi papül",
    "A brown macule near the eye": "Göz yakınında kahverengi makül",
    "A pink scaly plaque on the back": "Sırtta pembe skuamlı plak",
    "A dark plaque on the scalp": "Saçlı deride koyu plak",
    "An oval pink plaque with central crust": "Merkezi krutlu oval pembe plak",
    "A raised pink lesion on the upper eyelid": "Üst göz kapağında kabarık pembe lezyon",
    "This dashboard shows current review counts for the library, cases, quiz, visuals and follow-up protocols. Physician review applies to a specific version of each item.": "Bu pano kütüphane, vakalar, test, görseller ve takip protokolleri için güncel inceleme sayılarını gösterir. Hekim incelemesi her içeriğin belirli bir sürümü için geçerlidir.",
    "Content is educational draft material. It does not constitute clinician-approved recommendations for diagnosis, treatment or follow-up.": "İçerik eğitim amaçlı taslaktır. Hekim onaylı tanı, tedavi veya takip önerisi niteliği taşımaz.",
    "Evidence Dashboard": "Kanıt Panosu"
  });
  Object.assign(translations, {
    "Training could not load. The case library is unavailable.": "Eğitim yüklenemedi. Vaka kütüphanesine ulaşılamıyor.",
    "Start a screening-style session": "Deri Kanseri Tarama Eğitimini Başlat",
    "Session length": "Oturumdaki vaka sayısı",
    "Session focus": "Oturumun konusu",
    "Local revisit preference": "Tekrar ayarı",
    "No saved revisit patterns in this browser yet": "Bu tarayıcıda tekrar için kaydedilmiş patern yok",
    "Finish a session and save patterns in the debrief to build a revisit list.": "Tekrar listesi oluşturmak için bir oturumu tamamlayıp değerlendirme ekranında paternleri kaydedin.",
    "Start session with saved patterns": "Kaydedilen paternlerle oturumu başlat",
    "Clear local revisit list": "Tekrar listesini temizle",
    "Start session": "Oturumu başlat",
    "End session": "Oturumu bitir",
    "Curated for teaching coverage, not for prevalence.": "Vaka seçimi eğitim kapsamını yansıtır. Hastalık sıklığını göstermez.",
    "Look before you interpret:": "Yorumlamadan önce inceleyin",
    "Look before you interpret. Not every question fits every lesion:": "Yorumlamadan önce inceleyin. Her soru her lezyona uymaz.",
    "Hide looking hint": "Gözlem ipucunu gizle",
    "Show a looking hint": "Gözlem ipucunu göster",
    "Working impression": "Ön değerlendirme",
    "Your impression from the clinical photograph": "Klinik fotoğrafa dayalı değerlendirmeniz",
    "Dermoscopy shown": "Dermoskopi gösterildi",
    "Image unavailable": "Görsel kullanılamıyor",
    "Showing dermoscopy does not reveal the diagnosis.": "Dermoskopi açıldığında tanı gizli kalır.",
    "Update your impression after dermoscopy (optional)": "Dermoskopi sonrası değerlendirmenizi güncelleyin (isteğe bağlı)",
    "Reveal source diagnosis": "Kaynakta belirtilen tanıyı göster",
    "You can reveal without recording an impression, but committing first is the point of the exercise.": "Ön değerlendirme kaydetmeden tanıyı açabilirsiniz. Egzersizin amacı önce kendi değerlendirmenizi yapmaktır.",
    "Source diagnosis": "Kaynakta belirtilen tanı",
    "Your reflection": "Geriye dönük değerlendirmeniz",
    "Side by side, not graded.": "Yan yana karşılaştırma. Puanlama yapılmaz.",
    "What may have pulled you toward the alternative?": "Sizi Alternatif Tanıya Hangi Bulgu Yöneltmiş Olabilir?",
    "Your impression and the recorded pole lead in different directions. This is a prompt to reflect, not a mark. The lines below are stored case teaching.": "Ön değerlendirmeniz ile kayıttaki benign veya malign sınıflandırma farklı. Aşağıdaki vaka notları değerlendirme içindir. Puanlama yapılmaz.",
    "Recorded observations": "Kayıtlı Gözlemler",
    "Recorded interpretations": "Kayıtlı Yorumlar",
    "Patterns, certainty and case weight": "Paternler, kesinlik ve vakadaki tanısal ağırlık",
    "Certainty and weight are qualitative labels for this case. They are not sensitivities or probabilities.": "Kesinlik ve tanısal ağırlık bu vakaya özgü nitel değerlendirmelerdir. Duyarlılık veya olasılık değerleri değildir.",
    "What changed with dermoscopy?": "Dermoskopiyle ne değişti?",
    "Before dermoscopy": "Dermoskopi Öncesi",
    "Dermoscopy added": "Dermoskopinin Katkısı",
    "Reasoning impact": "Tanısal Değerlendirmeye Etkisi",
    "Closest mimic and contrast": "En çok benzeyen tanı ve ayırıcı özellikler",
    "Favours this lesion:": "Bu lezyonu destekleyen bulgu",
    "Favours the other lesion:": "Diğer lezyonu destekleyen bulgu",
    "No single discriminator is recorded for this pair.": "Bu çift için tek bir ayırt edici bulgu kaydedilmemiştir.",
    "Recorded differentials": "Kayıtlı ayırıcı tanılar",
    "Educational next-step teaching": "Sonraki adıma ilişkin eğitim notu",
    "No extra limitation is stored beyond the verification above.": "Yukarıdaki doğrulama bilgisine ek bir sınırlama kaydedilmemiştir.",
    "Image sources and licences": "Görsel kaynakları ve lisanslar",
    "Source page": "Kaynak sayfası",
    "Finish and open debrief": "Bitir ve oturum özetini aç",
    "Next unknown lesion": "Tanısı gizli sonraki lezyon",
    "Session debrief": "Oturum Özeti",
    "Recorded case categories encountered": "Oturumda görülen vaka kategorileri",
    "No lesion was revealed.": "Hiçbir lezyonun tanısı açılmadı.",
    "Benign and malignant contexts encountered": "Oturumda karşılaşılan benign ve malign örnekler",
    "Patterns encountered": "Görülen paternler",
    "No linked pattern appeared in the revealed lesions.": "Tanısı açılan lezyonlarda kayıtlı bir patern bağlantısı bulunmadı.",
    "Seen in both benign and malignant lesions this session": "Bu Oturumda Hem Benign Hem Malign Lezyonlarda Görüldü",
    "Where dermoscopy changed your impression": "Dermoskopinin değerlendirmenizi değiştirdiği vakalar",
    "No recorded impression changed after dermoscopy.": "Dermoskopi sonrasında kaydedilen ön değerlendirmeler değişmedi.",
    "Traps encountered": "Karşılaşılan tanısal tuzaklar",
    "Inspect the image": "Görseli incele",
    "Reveal the diagnosis": "Tanıyı göster",
    "Review the case": "Vakayı gözden geçir",
    "Expert diagnosis": "Uzman tanısı",
    "Source dataset diagnosis": "Kaynak veri setindeki tanı",
    "Clinical diagnosis": "Klinik tanı",
    "Laboratory test": "Laboratuvar testi",
    "Melanoma and its mimics": "Melanom ve benzer lezyonlar",
    "Cutaneous SCC and keratinocytic mimics": "Kutanöz skuamöz hücreli karsinom ve benzer keratinositik lezyonlar",
    "What do the images leave uncertain about invasion, and what evidence would resolve it?": "Görseller invazyon hakkında hangi soruyu yanıtsız bırakıyor ve bunu hangi kanıt yanıtlayabilir?",
    "Bowen disease and scaly plaque mimics": "Bowen hastalığı ve benzer skuamlı plaklar",
    "Probably present": "Muhtemelen var",
    "Not visible in this image": "Bu görüntüde görülmüyor",
    "Major clue": "Başlıca ipucu",
    "Conflicts with a simple reading": "İlk değerlendirmeyle çelişen bulgu",
    "Diagnostic structure": "Tanısal yapı",
    "Descriptive morphology, not a dermoscopic structure": "Betimleyici morfoloji",
    "Context, not a diagnostic structure": "Görsel bağlam bilgisi",
    "Image mark, not a skin finding": "Görsel üzerindeki işaret",
    "Educational label: dermoscopy adds a major discriminating look. Not a validated metric.": "Eğitim etiketi. Dermoskopi belirgin bir ayırt edici bulgu ekler. Bu, doğrulanmış bir ölçüt değildir.",
    "Educational label: dermoscopy adds support. Not a validated metric.": "Eğitim etiketi. Dermoskopi değerlendirmeyi destekler. Bu, doğrulanmış bir ölçüt değildir.",
    "Educational label: dermoscopy changes the leading comparison. Not a validated metric.": "Eğitim etiketi. Dermoskopi öne çıkan ayırıcı tanıyı değiştirir. Bu, doğrulanmış bir ölçüt değildir.",
    "Educational label: dermoscopy stays equivocal. Not a validated metric.": "Eğitim etiketi. Dermoskopiyle de ayrım belirsiz kalır. Bu, doğrulanmış bir ölçüt değildir.",
    "Same lesion confirmed by the source": "Aynı lezyon olduğu kaynakta doğrulanmış",
    "Source-documented paired view": "Kaynakta belgelenen eşleştirilmiş görünüm",
    "Not a paired lesion": "Eşleştirilmemiş lezyon",
    "Clinical morphology": "Klinik morfoloji",
    "Clinical looks stored on this case. A brown spot, red papule, or other descriptive shape is not a dermoscopic structure.": "Vaka için kayıtlı klinik görünümler. Kahverengi leke, kırmızı papül ve benzeri betimlemeler dermoskopik yapı sayılmaz.",
    "Dermoscopic structure": "Dermoskopik yapı",
    "Named only when a dermoscopic frame supports it. A clinical photograph is not dermoscopy.": "Yalnızca dermoskopik görüntü destekliyorsa adlandırılır. Klinik fotoğraf tek başına yeterli değildir.",
    "Not promoted to a reusable pattern. Nothing was inferred from the diagnosis.": "Bu gözlem genel bir patern olarak kaydedilmemiştir. Tanıdan çıkarım yapılmamıştır.",
    "Limits and image marks. They do not count as diagnostic structures and they are not a discriminator.": "Görselin sınırlamaları ve üzerindeki işaretler. Bunlar tanısal yapı veya ayırt edici bulgu sayılmaz.",
    "Case data did not load. No observations, differentials or diagnoses are shown in their place.": "Vaka verileri yüklenemedi. Gözlemler, ayırıcı tanılar ve tanılar gösterilmiyor.",
    "Review required. This case is not clinician reviewed. That means it is educational draft material with no physician attestation in Docutis.": "İnceleme gerekli. Bu vaka Docutis’te hekim incelemesi kaydedilmemiş bir eğitim taslağıdır.",
    "Recorded confirmation method": "Kayıtlı tanı doğrulama yöntemi",
    "No image is stored": "Görsel kaydı yok",
    "Dermoscopic image": "Dermoskopik görüntü",
    "Microscopy image": "Mikroskopi görüntüsü",
    "Diagnosis hidden.": "Tanı gizli.",
    "Learn Melanoma pathway": "Melanom eğitim yolu",
    "Cases are shown in curriculum order.": "Vakalar müfredat sırasıyla gösterilir.",
    "Choose Learn Melanoma to browse the curriculum in order.": "Vakaları müfredat sırasıyla görmek için Melanom Eğitimi’ni seçin.",
    "Case type": "Vaka türü",
    "Image views": "Görsel türleri",
    "Site contains": "Yerleşimde ara",
    "Closed by default. Spectrum and skill filters expose the curriculum class, so leave them closed during a first pass.": "Varsayılan olarak kapalıdır. Spektrum ve beceri filtreleri vaka sınıfını gösterir. İlk incelemede kapalı tutun.",
    "Review status": "İnceleme durumu",
    "Source page (opens in a new tab)": "Kaynak sayfası (yeni sekmede açılır)",
    "Image inspection. Scroll or use arrow keys to pan when zoomed in.": "Görsel inceleme. Yakınlaştırdığınızda kaydırın veya yön tuşlarıyla ilerleyin.",
    "Site not recorded": "Yerleşim kaydedilmemiş",
    "Quiz-item review status": "Test sorusunun inceleme durumu",
    "Choose one answer, then check it.": "Bir yanıt seçin, ardından kontrol edin."
  });
  Object.assign(translations, window.DOCUTIS_CLINICAL_LOCALE || {}, window.DOCUTIS_DIFFERENTIAL_LOCALE || {}, window.DOCUTIS_PROFILE_LOCALE || {}, window.DOCUTIS_REMAINDER_LOCALE || {}, window.DOCUTIS_CODING_LOCALE || {}, window.DOCUTIS_TRAINING_LOCALE || {}, {
    "approved": "onaylandı",
    "pending": "bekliyor",
    "changes requested": "düzeltme istendi",
    "review invalidated": "inceleme geçersiz",
    "Physician in dermatology specialty training": "Dermatoloji uzmanlık eğitimindeki hekim",
    "Germany follow-up": "Almanya takibi",
    "This article has not yet completed human physician review.": "Bu kayıt henüz hekim incelemesini tamamlamamıştır.",
    "Physician review applies to this content version. It does not guarantee correctness or replace professional medical judgment.": "Hekim incelemesi bu içerik sürümü için geçerlidir. Doğruluğu garanti etmez ve mesleki tıbbi değerlendirmenin yerine geçmez.",
    "Include the affected record or page, the claim that needs attention, a verifiable source, and a proposed correction. Do not include patient-identifiable information.": "İlgili kaydı veya sayfayı, incelenmesi gereken ifadeyi, doğrulanabilir kaynağı ve önerilen düzeltmeyi belirtin. Hastayı tanımlayan bilgi eklemeyin.",
    "Structured content available": "Yapılandırılmış içerik var",
    "Automated schema validation included": "Otomatik şema doğrulaması dahildir",
    "Review details": "İnceleme ayrıntıları",
    "Coding": "Kodlama",
    "Coding: verification required": "Kodlama: doğrulama gerekli",
    "First Line": "İlk basamak",
    "Second Line Or Alternative": "İkinci basamak veya alternatif",
    "Refractory Or Severe": "Dirençli veya ağır",
    "Procedural": "Girişimsel",
    "Supportive Care": "Destekleyici bakım",
    "Article review status": "Kaydın inceleme durumu",
    "Human clinical review": "Hekim Tarafından Klinik İnceleme",
    "Suggest improvements to this educational material. Feedback opens a GitHub issue form and is not clinical advice.": "Bu eğitim materyali için düzeltme önerebilirsiniz. Geri bildirim bir GitHub sorun formu açar ve klinik öneri değildir.",
    "A human clinician reviewed every section listed for this exact content fingerprint. This does not guarantee completeness or universal applicability.": "Bir hekim, içeriğin bu sürümü için listelenen tüm bölümleri incelemiştir. Bu inceleme, içeriğin eksiksiz veya her hastaya uygulanabilir olduğu anlamına gelmez.",
    "Only the recorded sections have a current human decision. The remaining sections are not clinician reviewed.": "Yalnızca kayıtlı bölümlerin güncel bir hekim kararı vardır. Kalan bölümler hekim incelemesinden geçmemiştir.",
    "A human reviewer requested corrections. This content is not clinician reviewed.": "Bir inceleyici düzeltme istemiştir. Bu içerik hekim incelemesinden geçmemiştir.",
    "A previous human decision exists, but clinically relevant content changed afterwards. The old decision remains in history and no active reviewed badge is shown.": "Daha önceki bir hekim kararı vardır. Klinik açıdan ilgili içerik sonradan değişmiştir. Önceki karar inceleme geçmişinde saklanır; içerik artık güncel hekim onaylı olarak gösterilmez.",
    "No valid human approval is bound to this exact content version. Automated tests and source checks are not clinical review.": "Bu içerik sürümüne bağlı geçerli bir hekim onayı yoktur. Otomatik testler ve kaynak kontrolleri klinik inceleme değildir.",
    "Review scope": "İnceleme kapsamı",
    "Content integrity ID": "İçerik bütünlüğü kimliği",
    "Used to ensure that physician approval applies to this exact content version.": "Hekim onayının bu içerik sürümüne ait olduğunu doğrulamak için kullanılır.",
    "Review date": "İnceleme tarihi",
    "Public reviewer role": "İncelemeyi yapanın belirtilen mesleki unvanı",
    "Reviewed sections": "İncelenen bölümler",
    "Evidence checked": "Kontrol edilen kanıt",
    "None recorded": "Kayıt yok",
    "No physician review has been recorded yet.": "Henüz hekim incelemesi kaydedilmemiştir.",
    "Review history": "İnceleme Geçmişi",
    "View technical review data (JSON)": "Teknik inceleme verisini görüntüle (JSON)",
    "Premalignant keratinocytic lesion": "Premalign keratinositik lezyon",
    "Keratinization disorder with variable malignant potential": "Malign potansiyeli değişken keratinizasyon bozukluğu",
    "Keratinocytic carcinoma": "Keratinositik karsinom",
    "Keratinocytic tumor with classification uncertainty": "Sınıflaması belirsiz keratinositik tümör",
    "Cutaneous melanoma": "Kutanöz melanom",
    "Melanoma in situ": "Melanom in situ",
    "Melanoma subtype": "Melanom alt tipi",
    "Neuroendocrine carcinoma": "Nöroendokrin karsinom",
    "Adnexal carcinoma": "Adneksiyal karsinom",
    "Cutaneous sarcoma": "Kutanöz sarkom",
    "Fibrohistiocytic tumor": "Fibrohistiyositik tümör",
    "Vascular neoplasm": "Vasküler neoplazm",
    "Extramammary Paget disease": "Ekstramammaryan Paget hastalığı",
    "Cutaneous lymphoma": "Kutanöz lenfoma",
    "Eczematous dermatitis": "Ekzematöz dermatit",
    "Seborrheic disorder": "Seboreik bozukluk",
    "Papulosquamous disorder": "Papüloskuamöz bozukluk",
    "Urticarial disorder": "Ürtikeryal bozukluk",
    "Acneiform disorder": "Akneiform bozukluk",
    "Depigmenting disorder": "Depigmentasyon bozukluğu",
    "Bacterial infection": "Bakteriyel enfeksiyon",
    "Dermatophyte infection": "Dermatofit enfeksiyonu",
    "Other fungal infection": "Diğer mantar enfeksiyonu",
    "Parasitic infestation": "Paraziter enfestasyon",
    "Viral infection": "Viral enfeksiyon",
    "Immunobullous disorder": "İmmünobüllöz bozukluk",
    "Connective-tissue disorder": "Bağ dokusu bozukluğu",
    "Lichenoid disorder": "Likenoid bozukluk",
    "Alopecia disorder": "Alopesi bozukluğu",
    "Nail disorder": "Tırnak bozukluğu",
    "clinical presentation": "klinik görünüm",
    "diagnostic workflow": "tanısal yaklaşım",
    "dermoscopy": "dermoskopi",
    "differential diagnosis": "ayırıcı tanı",
    "treatment hierarchy": "tedavi basamakları",
    "follow-up": "takip",
    "red flags": "uyarıcı bulgular",
    "oncology context": "onkolojik bağlam",
    "Mapped sources support this section at section level; source attachment is not physician endorsement.": "Eşlenen kaynaklar bu bölümü bölüm düzeyinde destekler. Kaynak bağlantısı hekim onayı değildir.",
    "None": "Yok",
    "No sections approved": "Onaylanan bölüm yok",
    "Alternative Text": "Alternatif metin",
    "Best Answer": "En iyi yanıt",
    "Caption": "Altyazı",
    "Clinical Examination": "Klinik muayene",
    "Clinical Presentation": "Klinik görünüm",
    "Context": "Bağlam",
    "Cross Sectional Imaging": "Kesitsel görüntüleme",
    "Dermoscopic Features": "Dermoskopik bulgular",
    "Diagnostic Ground Truth": "Tanısal referans",
    "Diagnostics": "Tanısal değerlendirme",
    "Differential Diagnosis": "Ayırıcı tanı",
    "Differentials": "Ayırıcı tanılar",
    "Educational Description": "Eğitici açıklama",
    "Explanation": "Açıklama",
    "Follow Up": "Takip",
    "Histopathology": "Histopatoloji",
    "Image": "Görsel",
    "Images": "Görseller",
    "Interpretations": "Yorumlar",
    "Legend": "Lejant",
    "Lymph Node Ultrasound": "Lenf nodu ultrasonu",
    "Observations": "Gözlemler",
    "Options": "Seçenekler",
    "Patient Safety": "Hasta güvenliği",
    "Periods": "Dönemler",
    "Prompt": "Soru",
    "Red Flags": "Uyarıcı bulgular",
    "References": "Kaynaklar",
    "Referral": "Sevk",
    "Risk Groups": "Risk grupları",
    "S100b": "S100B",
    "Safety Notice": "Güvenlik Uyarısı",
    "Scope": "Kapsam",
    "Teaching Points": "Öğretim noktaları",
    "Title": "Başlık",
    "Limits": "Sınırlar",
    "Summary": "Özet",
    "Finding": "Bulgu",
    "Inspect": "İncele",
    "Observe": "Gözlemle",
    "Reveal": "Tanıyı aç",
    "Review": "Gözden geçir",
    "Differential": "Ayırıcı Tanı",
    "Inspect the image": "Görseli incele",
    "Recorded observations": "Kayıtlı Gözlemler",
    "Reveal the diagnosis": "Tanıyı aç",
    "Review the case": "Vakayı gözden geçir",
    "Diagnosis stays hidden.": "Tanı gizli kalır.",
    "Case learning steps": "Vaka öğrenme adımları",
    "Condition detail sections": "Tanı kaydı bölümleri",
    "Clinical content workflow status": "Klinik İçeriğin İnceleme Durumu",
    "Shared:": "Ortak:",
    "Tap the image to place mark": "İşareti yerleştirmek için görsele dokunun",
    "This interactive section requires JavaScript.": "Bu etkileşimli bölüm JavaScript gerektirir.",
    "This image exercise requires JavaScript.": "Bu görsel egzersiz JavaScript gerektirir.",
    "Training cannot run because JavaScript is unavailable. No diagnosis or teaching text is substituted.": "Eğitim, JavaScript olmadığı için çalışamaz. Tanı veya öğretim metni yerine konmaz.",
    "Cases cannot be shown because JavaScript is unavailable. No diagnosis, observation or teaching text is substituted. The published pilot cases remain clinician review required.": "Vakalar JavaScript olmadığı için gösterilemez. Tanı, gözlem veya öğretim metni yerine konmaz. Yayımlanmış pilot vakalar hekim incelemesi gerekli durumunda kalır.",
    "Educational dermatology reference. Not a diagnosis, not a treatment protocol, and not a substitute for clinical judgment.": "Dermatoloji eğitimi ve başvuru kaynağı. Tanı değildir, tedavi protokolü değildir ve klinik yargının yerine geçmez.",
    "Reviewer workspace for the Learn Melanoma teaching sequence. Diagnoses are visible here. This page is not a learner step and not clinician approval.": "Melanom eğitimi dizisinin inceleme alanı. Tanılar burada görünür. Bu sayfa bir öğrenen adımı değildir ve hekim onayı değildir."
  });
  Object.assign(translations, {
    "Open image source": "Görsel kaynağını aç",
    "Dermoscopy image. Record any visible structures and their distribution.": "Dermoskopi görüntüsü. Gördüğün yapıları ve dağılımlarını kaydet.",
    "Clinical photograph for the current case.": "Bu vakanın klinik fotoğrafı.",
    "Select one or two findings. Use the image or the location menu to place each mark.": "Bir veya iki bulgu seç. İşaretlemek için görüntüyü veya konum menüsünü kullan.",
    "Dermoscopy of a second heel lesion.": "İkinci topuk lezyonunun dermoskopisi.",
    "Review the heel comparison": "Topuk karşılaştırmasını incele",
    "Invalidated condition reviews": "Geçersiz hastalık kaydı incelemeleri",
    "Invalidated reviews of learning materials": "Geçersiz eğitim materyali incelemeleri",
    "A previous human decision exists, but clinically relevant content changed afterwards. The old decision remains in history and no active reviewed badge is shown.": "Önceki hekim kararından sonra klinik içerik değişti. Eski karar inceleme geçmişinde yer alır ve bu sürüm için geçerli onay yoktur.",
    "Mark what you see in two cases, compare your reasoning with the teaching examples, then try an independent case.": "İki vakada gördüklerini işaretle, yorumunu eğitim örnekleriyle karşılaştır ve ardından bağımsız bir vaka çöz.",
    "Compare vessels in two pink lesions": "İki pembe lezyondaki damarları karşılaştır",
    "Which finding separates these cases?": "Bu Vakaları Hangi Bulgu Ayırıyor?",
    "Teaching observations · clinician review required": "Eğitim Gözlemleri · Hekim İncelemesi Gerekli",
    "Your marks are numbered. Teaching marks begin with E and identify example regions. Compare the reasoning as well as the locations.": "İşaretlerin numaralıdır. E ile başlayan işaretler örnek bölgeleri gösterir. Konumları ve gerekçelerini karşılaştır.",
    "Return to independent case review": "Bağımsız vaka değerlendirmesine dön",
    "Review the first two cases": "İlk iki vakayı gözden geçir",
    "What you wanted to check again": "Tekrar İncelemek İstediğin Bulgu",
    "Seborrheic Keratosis": "Seboreik keratoz",
    "Dermatofibroma": "Dermatofibrom",
    "Solar Lentigo": "Solar lentigo",
    "Benign pigmented lesion": "Benign pigmente lezyon",
    "Benign epidermal tumour": "Benign epidermal tümör"
  });
  Object.assign(translations, {
    "Calculate stage from the report (Stadium aus Befund ermitteln)": "Rapordan evreyi hesapla",
    "Cutaneous melanoma · AJCC 8 · stages 0–IIC · clinician review required.": "Kutanöz melanom · AJCC 8 · evre 0–IIC · hekim incelemesi gerekli.",
    "Report input (Angabe im Befund)": "Rapordaki bilgi",
    "T category (T-Kategorie), e.g. pT1b": "T kategorisi, ör. pT1b",
    "Breslow thickness and ulceration (Breslow-Dicke und Ulzeration)": "Breslow kalınlığı ve ülserasyon",
    "T category (T-Kategorie)": "T kategorisi",
    "Select": "Seç",
    "Breslow thickness (Breslow-Dicke), mm": "Breslow kalınlığı, mm",
    "Histological ulceration (Histologische Ulzeration)": "Histolojik ülserasyon",
    "Regional status (Regionärer Status, N)": "Bölgesel durum, N",
    "Distant metastases (Fernmetastasen, M)": "Uzak metastaz, M",
    "Resection status (Resektionsstatus), for IIC follow-up": "Rezeksiyon durumu, IIC takibi için",
    "Unknown": "Bilinmiyor",
    "Unknown or unclear": "Bilinmiyor veya belirsiz",
    "No": "Hayır",
    "Yes": "Evet",
    "Unknown or not R0": "Bilinmiyor veya R0 yok",
    "cN0 · clinically negative (klinisch negativ)": "cN0 · klinik olarak negatif",
    "pN0 · pathologically negative (pathologisch negativ)": "pN0 · patolojik olarak negatif",
    "N+ · regional metastases (regionäre Metastasierung)": "N+ · bölgesel metastaz",
    "cM0 · no evidence of distant metastases": "cM0 · uzak metastaz bulgusu yok",
    "M1 · distant metastases documented": "M1 · uzak metastaz belgelenmiş",
    "R0 documented": "R0 belgelenmiş",
    "pTX (cannot assess)": "pTX (değerlendirilemez)",
    "T0 (no detectable primary tumour)": "T0 (saptanabilir primer tümör yok)",
    "Show stage": "Evreyi göster",
    "Open follow-up group (Nachsorgegruppe)": "Takip grubunu aç",
    "AJCC 8 · Tables 2, 5 and 6": "AJCC 8 · Tablo 2, 5 ve 6",
    "German S3 melanoma guideline · v3.3": "Alman S3 melanom kılavuzu · v3.3",
    "N+ includes satellite, microsatellite and in-transit metastases. Check the report separately if its TNM version differs or is unknown.": "N+ satelit, mikrosatelit ve in-transit metastazları da kapsar. TNM sürümü farklı veya bilinmiyorsa raporu ayrıca kontrol et.",
    "pT1 without a/b": "pT1, a/b belirtilmemiş",
    "pT2 without a/b": "pT2, a/b belirtilmemiş",
    "pT3 without a/b": "pT3, a/b belirtilmemiş",
    "pT4 without a/b": "pT4, a/b belirtilmemiş",
    "e.g. 0.9": "ör. 0,9"
});
  Object.assign(translations, { "Compare with": "Karşılaştırılacak Kayıt" });
  // Display translations only: original aliases, consent and source metadata stay unchanged.
  Object.assign(translations, {
  "AK; solar keratosis": "AK; solar keratoz",
  "Solar cheilitis": "Solar keilit",
  "Disorder of keratinisation with a cornoid lamella": "Kornoid lamella içeren keratinizasyon bozukluğu",
  "BCC": "BCC",
  "cSCC": "cSCC",
  "Bowen disease": "Bowen hastalığı",
  "KA; keratoacanthoma-type squamous proliferation": "KA; keratoakantom tipi skuamöz proliferasyon",
  "Malignant melanoma of skin": "Derinin malign melanomu",
  "Melanoma in situ on chronically sun-damaged skin; LM": "Kronik güneş hasarlı deride melanom in situ; LM",
  "Invasive melanoma arising in lentigo maligna; LMM": "Lentigo malignadan gelişen invaziv melanom; LMM",
  "Acral lentiginous melanoma; ALM": "Akral lentijinöz melanom; ALM",
  "NM": "NM",
  "Pure or mixed desmoplastic melanoma; neurotropism may occur": "Saf veya mikst desmoplastik melanom; nörotropizm görülebilir",
  "MCC; primary cutaneous neuroendocrine carcinoma": "MCC; primer kutanöz nöroendokrin karsinom",
  "Sebaceous gland carcinoma": "Sebase bez karsinomu",
  "DFSP": "DFSP",
  "AFX": "AFX",
  "PDS": "PDS",
  "Angiosarcoma of skin": "Derinin anjiyosarkomu",
  "KS": "KS",
  "EMPD; primary or secondary EMPD": "EMPD; primer veya sekonder EMPD",
  "MAC; sclerosing sweat duct carcinoma": "MAC; sklerozan ter kanalı karsinomu",
  "Porocarcinoma; malignant eccrine poroma": "Porokarsinom; malign ekrin porom",
  "MF; cutaneous T-cell lymphoma": "MF; kutanöz T hücreli lenfoma",
  "SS; leukemic cutaneous T-cell lymphoma": "SS; lösemik kutanöz T hücreli lenfoma",
  "pcALCL; primary cutaneous CD30-positive lymphoproliferative disorder": "pcALCL; primer kutanöz CD30 pozitif lenfoproliferatif bozukluk",
  "Atopic eczema; eczema": "Atopik egzama; egzama",
  "Contact eczema; allergic contact dermatitis; irritant contact dermatitis": "Kontakt egzama; alerjik kontakt dermatit; irritan kontakt dermatit",
  "Seborrhoeic dermatitis; seborrheic eczema; dandruff": "Seboreik dermatit; seboreik egzama; kepek",
  "Psoriasis vulgaris; chronic plaque psoriasis": "Psoriazis vulgaris; kronik plak psoriazis",
  "Common acne; acne": "Yaygın akne; akne",
  "Facial rosacea; acne rosacea (historical term)": "Yüz rozaseası; akne rozasea (tarihsel terim)",
  "Chronic spontaneous urticaria; CSU; chronic inducible urticaria": "Kronik spontan ürtiker; CSU; kronik indüklenebilir ürtiker",
  "Acquired depigmentation; leukoderma": "Edinsel depigmentasyon; lökoderma",
  "Non-bullous impetigo; bullous impetigo": "Büllöz olmayan impetigo; büllöz impetigo",
  "Staphylococcal folliculitis; superficial bacterial folliculitis": "Stafilokoksik folikülit; yüzeyel bakteriyel folikülit",
  "Superficial bacterial cellulitis; streptococcal erysipelas": "Yüzeyel bakteriyel selülit; streptokoksik erizipel",
  "Corynebacterial intertrigo": "Korinebakteriyel intertrigo",
  "Ringworm; body ringworm; dermatophytosis of the body": "Gövde mantarı; gövde dermatofitozu",
  "Jock itch; groin ringworm": "Kasık mantarı",
  "Athlete's foot; foot ringworm": "Atlet ayağı; ayak mantarı",
  "Scalp ringworm; scalp dermatophytosis": "Saçlı deri mantarı; saçlı deri dermatofitozu",
  "Fungal nail infection; tinea unguium": "Tırnak mantarı; tinea unguium",
  "Candidal intertrigo; skin candidiasis; cutaneous candidosis": "Kandidal intertrigo; deri kandidiyazisi; kutanöz kandidoz",
  "Tinea versicolor; versicolor": "Tinea versikolor; versikolor",
  "Sarcoptes scabiei infestation; itch mite infestation": "Sarcoptes scabiei enfestasyonu; uyuz akarı enfestasyonu",
  "HSV infection; herpes simplex infection; cold sores": "HSV enfeksiyonu; herpes simpleks enfeksiyonu; uçuk",
  "Shingles; zoster": "Zona; zoster",
  "Molluscum; water warts": "Molluskum; su siğilleri",
  "Viral warts; common warts; verruca vulgaris": "Viral siğiller; yaygın siğiller; verruka vulgaris",
  "BP; autoimmune subepidermal blistering disease": "BP; otoimmün subepidermal büllöz hastalık",
  "PV; intraepidermal autoimmune blistering disease": "PV; intraepidermal otoimmün büllöz hastalık",
  "DLE; chronic cutaneous lupus erythematosus": "DLE; kronik kutanöz lupus eritematozus",
  "DM; idiopathic inflammatory myopathy with characteristic cutaneous signs": "DM; karakteristik kutanöz bulgularla seyreden idiyopatik inflamatuvar miyopati",
  "LP; lichenoid dermatosis": "LP; likenoid dermatoz",
  "AA; autoimmune patchy hair loss": "AA; otoimmün yama tarzı saç kaybı",
  "Pattern hair loss; male-pattern hair loss; female-pattern hair loss": "Patern tipi saç kaybı; erkek tipi saç kaybı; kadın tipi saç kaybı",
  "MMP; cicatricial pemphigoid; benign mucous membrane pemphigoid": "MMP; sikatrisyel pemfigoid; benign mukoz membran pemfigoidi",
  "DH; Duhring disease; gluten-sensitive blistering dermatosis": "DH; Duhring hastalığı; glutene duyarlı büllöz dermatoz",
  "Psoriatic nail dystrophy; psoriasis of the nail unit": "Psoriatik tırnak distrofisi; tırnak ünitesi psoriazisi",
  "Chronic nail-fold inflammation; chronic perionychia": "Kronik tırnak kıvrımı inflamasyonu; kronik perionişi",
  "NLP; lichen planus of the nail unit": "NLP; tırnak ünitesinin liken planusu",
  "Seborrhoeic keratosis; seboreik keratoz; seborrhoische Keratose": "Seboreik keratoz",
  "Benign fibrous histiocytoma; dermatofibrom; Dermatofibrom": "Benign fibröz histiyositom; dermatofibrom",
  "Solar lentigines; lentigo solaris; güneş lekesi; Altersfleck": "Solar lentigolar; lentigo solaris; güneş lekesi",
  "clinical-photo": "Klinik fotoğraf",
  "Thigh": "Uyluk",
  "Forehead": "Alın",
  "Right cheek": "Sağ yanak",
  "Right peri-umbilical abdomen": "Sağ göbek çevresi karın",
  "Scalp, crown": "Saçlı deri, tepe",
  "Left ala of the nose": "Burnun sol kanadı",
  "Right leg": "Sağ bacak",
  "Right shin": "Sağ baldır",
  "Upper back": "Üst sırt",
  "Right upper extremity": "Sağ üst ekstremite",
  "Left arm": "Sol kol",
  "Right plantar foot": "Sağ plantar ayak",
  "Heel, plantar sole": "Topuk, plantar taban",
  "Plantar sole": "Plantar taban",
  "Right middle finger, nail unit": "Sağ orta parmak, tırnak ünitesi",
  "Left little finger, nail unit": "Sol serçe parmak, tırnak ünitesi",
  "Left thumb, nail unit": "Sol başparmak, tırnak ünitesi",
  "De Giorgi and coauthors, Cancers (2026), Figure 2, via PubMed Central": "De Giorgi ve diğer yazarlar, Cancers (2026), Şekil 2, PubMed Central üzerinden",
  "Dr. Thomas Brinkmeier / WIKIDERM, via Wikimedia Commons": "Dr. Thomas Brinkmeier / WIKIDERM, Wikimedia Commons üzerinden",
  "Dr. Gandikota Raghurama Rao, via Wikimedia Commons": "Dr. Gandikota Raghurama Rao, Wikimedia Commons üzerinden",
  "The source article reports written informed consent for publication and uses CC BY 4.0. The image shows thigh skin without a face.": "Kaynak makale, yayın için yazılı bilgilendirilmiş onam alındığını bildirir ve CC BY 4.0 lisansını kullanır. Görüntüde yüz bulunmaz, uyluk derisi görülür.",
  "The source article reports written informed consent for publication and uses CC BY 4.0. The image shows skin only.": "Kaynak makale, yayın için yazılı bilgilendirilmiş onam alındığını bildirir ve CC BY 4.0 lisansını kullanır. Görüntüde yalnızca deri görülür.",
  "Clinician-authored educational dermoscopy published under CC BY 4.0. No facial identifiers are present.": "Hekim tarafından hazırlanmış, CC BY 4.0 lisansıyla yayımlanan eğitici dermoskopi görüntüsüdür. Yüzü tanımlayan özellikler bulunmaz.",
  "Contributor states own work and published the photograph under CC BY 4.0. The image does not show a face; separate patient consent details are not provided on the file page.": "Katkıda bulunan kişi fotoğrafın kendi çalışması olduğunu belirtir ve CC BY 4.0 lisansıyla yayımlar. Görüntüde yüz bulunmaz; dosya sayfasında hasta onamına ilişkin ayrıca ayrıntı verilmez.",
  "Clinician-authored educational clinical photograph published under CC BY 4.0. The frame is a close-up without facial identifiers.": "Hekim tarafından hazırlanmış, CC BY 4.0 lisansıyla yayımlanan eğitici klinik fotoğraftır. Yakın çekimde yüzü tanımlayan özellikler bulunmaz."
});
  const caseProse = window.DOCUTIS_CASE_PROSE_LOCALE || {};
  Object.keys(caseProse).forEach(function (key) {
    if (!Object.prototype.hasOwnProperty.call(translations, key)) translations[key] = caseProse[key];
  });
  function humanizeToken(value) {
    return String(value).replaceAll("-", " ").replace(/\b\w/g, function (character) { return character.toUpperCase(); });
  }
  function chipSource(value) {
    if (Object.prototype.hasOwnProperty.call(translations, value)) return value;
    const titled = humanizeToken(value);
    if (Object.prototype.hasOwnProperty.call(translations, titled)) return titled;
    return value;
  }
  window.DOCUTIS_LOCALE = Object.freeze({
    conditionName: window.DOCUTIS_LOCALE.conditionName,
    translate: function (value) { return language === "de" ? german(value) : translated(value); },
    sanitizeEnglishInn: sanitizeEnglishInn,
    refresh: function () { applyLanguage(); },
    chipSource: chipSource,
    // Lets other modules register English-to-Turkish strings they already own.
    // Existing entries win; a re-translate runs when the language is Turkish.
    extend: function (map, names) {
      if (names) Object.assign(conditionNames, names);
      Object.keys(map).forEach(function (key) {
        if (!Object.prototype.hasOwnProperty.call(translations, key)) translations[key] = map[key];
      });
      if (names) {
        Object.keys(names).forEach(function (key) {
          if (!Object.prototype.hasOwnProperty.call(translations, key)) translations[key] = names[key];
        });
      }
      if (language === "tr" && document.body) translate(document.body);
    }
  });
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  const englishTitle = document.title;
  const localizedAttributes = ["placeholder", "aria-label", "title", "alt", "aria-valuetext"];
  // Display labels only; counts and clinician decisions still come from the public review registry.
  const germanEvidenceLabels = Object.freeze({
    "Total conditions": "Krankheitsbilder insgesamt",
    "Structured clinical profiles": "Strukturierte klinische Profile",
    "Clinician-reviewed records": "Ärztlich geprüfte Einträge",
    "Partially reviewed records": "Teilweise geprüfte Einträge",
    "Records requiring clinician review": "Einträge mit ausstehender ärztlicher Prüfung",
    "Records with changes requested": "Einträge mit angeforderten Änderungen",
    "Invalidated condition reviews": "Ungültige Prüfungen von Krankheitseinträgen",
    "Invalidated reviews of learning materials": "Ungültige Prüfungen von Lernmaterialien",
    "Reviewed quiz items": "Geprüfte Quizfragen",
    "Reviewed visual items": "Geprüftes Bildmaterial",
    "Reviewed follow-up protocols": "Geprüfte Nachsorgeprotokolle",
    "Reviewed case units": "Geprüfte Falleinheiten",
    "Most recent valid human review": "Letzte gültige Prüfung durch ärztliches Personal",
    "BCC dermoscopy quiz": "Quiz zur Dermatoskopie des Basalzellkarzinoms",
    "Docutis does not replace professional clinical judgment, diagnosis, treatment decisions or current guidelines.": "Docutis ersetzt weder die fachliche klinische Beurteilung noch Diagnostik, Therapieentscheidungen oder die Konsultation aktueller Leitlinien."
  });
  const germanFollowUpLabels = new Map([
    ["AJCC 8 · Tables 2, 5 and 6", "AJCC 8 · Tabellen 2, 5 und 6"],
    ["The guideline has no year-by-year follow-up timetable, so no interval is shown.", "Die Leitlinie enthält keinen nach Jahren gegliederten Nachsorgeplan. Deshalb wird kein Intervall angezeigt."]
  ]);
  function german(value) {
    const dictionary = window.DOCUTIS_GERMAN_LOCALE;
    const reference = window.DOCUTIS_GERMAN_REFERENCE;
    const text = String(value).replace(/\s+/g, " ").trim();
    if (reference) {
      if (Object.hasOwn(reference, value)) return reference[value];
      if (text !== value && Object.hasOwn(reference, text)) return reference[text];
    }
    if (!dictionary) return "";
    if (Object.hasOwn(germanEvidenceLabels, text)) return germanEvidenceLabels[text];
    if (germanFollowUpLabels.has(text)) return germanFollowUpLabels.get(text);
    const crossLink = localizedCrossLink(text, 1);
    if (crossLink) return crossLink;
    if (Object.hasOwn(dictionary, value)) return dictionary[value];
    if (text !== value && Object.hasOwn(dictionary, text)) return dictionary[text];
    const caseTextAge = /^Age: (\d+) years( at these photographs)?, per the (?:source )?case text$/.exec(text);
    if (caseTextAge) return `Alter: ${caseTextAge[1]} Jahre${caseTextAge[2] ? " bei diesen Aufnahmen" : ""}, laut Falltext`;
    const caseTextSex = /^Sex: (Female|Male), per the (?:source )?case text$/.exec(text);
    if (caseTextSex) return `Geschlecht: ${caseTextSex[1] === "Female" ? "weiblich" : "männlich"}, laut Falltext`;
    let match = text.match(/^(\d+) cases? shown\. Diagnosis stays hidden until you reveal it inside a case\.$/);
    if (match) return `${match[1]} ${match[1] === "1" ? "Fall angezeigt" : "Fälle angezeigt"}. Die Diagnose bleibt verborgen, bis du sie im Fall aufdeckst.`;
    match = text.match(/^Starter path · Case (\d+) of (\d+)$/);
    if (match) return `Einstiegslernpfad · Fall ${match[1]} von ${match[2]}`;
    match = text.match(/^Start lesson (\d+)$/);
    if (match) return `Lektion ${match[1]} starten`;
    match = text.match(/^Curriculum level (\d+): (.+)$/);
    if (match) return `Lehrplanstufe ${match[1]}: ${dictionary[match[2]] || match[2]}`;
    match = text.match(/^Image zoom (\d+) percent$/);
    if (match) return `Bildvergrößerung ${match[1]} Prozent`;
    match = text.match(/^Step (\d+) of (\d+): (.+)$/);
    if (match) {
      const rest = match[3];
      const hidden = rest.match(/^(.*)\. Diagnosis hidden\.$/);
      if (hidden && dictionary[hidden[1]] && dictionary["Diagnosis hidden."]) return `Schritt ${match[1]} von ${match[2]}: ${dictionary[hidden[1]]}. ${dictionary["Diagnosis hidden."]}`;
      const revealed = rest.match(/^(.*)\. Diagnosis revealed: (.+)\.$/);
      if (revealed && dictionary[revealed[1]]) return `Schritt ${match[1]} von ${match[2]}: ${dictionary[revealed[1]]}. Diagnose aufgedeckt: ${dictionary[revealed[2]] || revealed[2]}.`;
      if (dictionary[rest]) return `Schritt ${match[1]} von ${match[2]}: ${dictionary[rest]}`;
    }
    match = text.match(/^(\d+)\. (Inspect|Observe|Differential|Reveal|Review)(, step (\d+) of (\d+))?$/);
    if (match) return `${match[1]}. ${dictionary[match[2]] || match[2]}${match[3] ? `, Schritt ${match[4]} von ${match[5]}` : ""}`;
    if (reference) {
      const known = part => reference[part] || dictionary[part] || part;
      const citation = /^(.+) \(opens in a new tab\)$/.exec(text);
      if (citation && window.DOCUTIS_DATA?.diseases?.some(record => record.references.some(source => source.title === citation[1]))) {
        return citation[1] + " (öffnet sich in einem neuen Tab)";
      }
      if ((match = /^Alternative name: (.+)$/.exec(text))) return `Andere Bezeichnung: ${match[1]}`;
      if ((match = /^Close details for (.+)$/.exec(text))) return `Details schließen: ${known(match[1])}`;
      if ((match = /^Clinical review status: (.+)$/.exec(text))) return `Ärztlicher Prüfstatus: ${known(match[1])}`;
      if ((match = /^Reviewed: (\d{4}-\d{2}-\d{2})$/.exec(text))) return `Geprüft: ${match[1]}`;
      if ((match = /^(\d+) sources? attached$/.exec(text))) return match[1] === "1" ? "1 Quelle hinterlegt" : `${match[1]} Quellen hinterlegt`;
      if ((match = /^View (\d+) traceable sources?$/.exec(text))) return match[1] === "1" ? "1 nachvollziehbare Quelle anzeigen" : `${match[1]} nachvollziehbare Quellen anzeigen`;
      if ((match = /^Evidence for (.+) \((\d+)\)$/.exec(text))) return `Evidenz zu ${known(match[1])} (${match[2]})`;
      if ((match = /^Source supporting ([^:]+): (.+) \(opens in a new tab\)$/.exec(text))) return `Quelle zu ${known(match[1])}: ${match[2]} (öffnet sich in einem neuen Tab)`;
      if ((match = /^Organization or journal: ((?:(?! · ).)+)$/.exec(text))) return `Organisation oder Zeitschrift: ${match[1]}`;
      if ((match = /^Source type: ((?:(?! · ).)+)$/.exec(text))) return `Quellentyp: ${known(match[1])}`;
      if ((match = /^Publication year: (\d{4})$/.exec(text))) return `Publikationsjahr: ${match[1]}`;
      if ((match = /^(.+) review status: (.+)$/.exec(text))) return `Prüfstatus für ${known(match[1])}: ${known(match[2])}`;
    }
    // Structured sentences win before the separator split, so "Title · Lesion 1 of 5" stays one sentence.
    const formatted = window.DOCUTIS_GERMAN_FORMAT?.(text) || window.DOCUTIS_GERMAN_EXERCISE_FORMAT?.(text, german) || "";
    if (formatted) return formatted;
    // Composite metadata has fixed separators; clinical prose keeps its English fallback.
    if (reference && text.includes(" — ")) {
      const separator = text.indexOf(" — ");
      const left = text.slice(0, separator);
      const right = text.slice(separator + 3);
      const translatedRight = german(right);
      if (translatedRight) return (reference[left] || dictionary[left] || left) + " — " + translatedRight;
    }
    if (text.includes(" · ")) {
      const parts = text.split(" · ");
      const localized = parts.map(part => reference ? german(part) || part : dictionary[part] || part);
      if (localized.some((part, index) => part !== parts[index])) return localized.join(" · ");
    }
    return "";
  }
  let germanPending = false;
  let germanReferencePending = false;
  let germanCasesPending;
  // About two thirds of the German text belongs to the case exercises. It loads with those screens, or once the browser is idle.
  // Resolves either way: without it the exercises still open, with English text where a translation is missing.
  function loadGermanCases() {
    if (language !== "de" || window.DOCUTIS_GERMAN_CASE_LOCALE) return Promise.resolve();
    if (!germanCasesPending) germanCasesPending = new Promise(function (resolve) {
      const script = document.createElement("script");
      script.src = "german-case-locale.js?v=consent-split-20261225";
      script.onload = resolve;
      script.onerror = function () { germanCasesPending = null; script.remove(); resolve(); };
      document.head.appendChild(script);
    });
    return germanCasesPending;
  }
  window.DOCUTIS_LOAD_GERMAN_CASES = loadGermanCases;
  function warmGermanCases() {
    if (window.DOCUTIS_CASE_SCREENS_STARTED) { loadGermanCases(); return; }
    const connection = typeof navigator === "object" && navigator ? navigator.connection : null;
    if (connection && (connection.saveData || /(^|-)(2g|3g)$/.test(String(connection.effectiveType || "")))) return;
    if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(loadGermanCases, { timeout: 8000 });
  }
  function loadGermanReference() {
    if (language !== "de" || !["reference", "atlasModule"].includes(document.body.dataset?.studioView) ||
      window.DOCUTIS_GERMAN_REFERENCE || germanReferencePending) return;
    germanReferencePending = true;
    const script = document.createElement("script");
    script.src = "german-reference-locale.js?v=de-ref-subtype-20261225";
    script.onload = function () { if (typeof window.dispatchEvent === "function") window.dispatchEvent(new Event("docutis:locale-ready")); };
    script.onerror = function () { germanReferencePending = false; script.remove(); };
    document.head.appendChild(script);
  }
  let language = "en";
  try { language = ["tr", "de"].includes(localStorage.getItem("docutis-language")) ? localStorage.getItem("docutis-language") : "en"; } catch (error) { /* Storage may be disabled. */ }

  function sanitizeEnglishInn(value) {
    if (!value || /https?:\/\/|—\s*(?:German Fachinformation|EPAR Product Information|Fachinformation|Product Information)\b/i.test(value)) {
      return value;
    }
    return value
      .replace(/AKSUNIM and other AK-only imiquimod products are not Aldara-equivalent for BCC/g, "AK-only imiquimod products (e.g. 3.75%) are not equivalent to BCC-authorised imiquimod 5% preparations")
      .replace(/Do not use the AK 3×\/week Aldara regimen for BCC\. AKSUNIM and other AK-only imiquimod creams/g, "Do not use the AK 3×/week imiquimod 5% regimen for BCC. AK-only imiquimod creams (e.g. 3.75%)")
      .replace(/\bActikerall must not be used/g, "5-Fluorouracil 0.5% + salicylic acid 10% solution must not be used")
      .replace(/\bKeep Ameluz separate from Metvix\/MAL\b/g, "Keep 5-ALA nanoemulsion gel separate from MAL (methyl aminolevulinate)")
      .replace(/\bAmeluz\/5-ALA\b/g, "5-ALA nanoemulsion gel")
      .replace(/\bOdomzo Pregnancy Prevention Programme\b/g, "Sonidegib Pregnancy Prevention Programme")
      .replace(/\s*\((?:e\.g\.\s*)?(?:Tolak|Efudix|Actikerall|Aldara|Zyclara|Klisyri|Solaraze\s*\/\s*Solacutan|Ameluz|Metvix|Erivedge|Odomzo|Libtayo)\)/g, "");
  }

  function displayValue(value, previous, context) {
    const english = previous && value === previous.rendered ? previous.english : value;
    const trimmed = english.trim();
    const classes = context?.classList;
    let localized = language === "de" ? german(trimmed)

      : language === "tr" ? (translated(trimmed) || translated(trimmed.replace(/\s+/g, " ")))
      : sanitizeEnglishInn(trimmed);
    if (language === "de" && classes) {
      if (trimmed === "Back" && classes.contains("case-site")) localized = "Rücken";
      if (classes.contains("case-meta") && trimmed.split(" · ")[2] === "Back") {
        localized = (localized || trimmed).replace(/( · [^·]+ · )(?:Back|Zurück)(?= · |$)/, "$1Rücken");
      }
    }
    return { english, rendered: localized && localized !== trimmed ? english.replace(trimmed, function () { return localized; }) : english };
  }

  function translateAttributes(node) {
    const previous = originalAttributes.get(node) || {};
    localizedAttributes.forEach(function (attribute) {
      const current = node.getAttribute(attribute);
      if (current === null) {
        delete previous[attribute];
        return;
      }
      const explicitEnglish = node.getAttribute("data-en-" + attribute);
      if (explicitEnglish !== null) {
        const rendered = language === "tr" ? node.getAttribute("data-tr-" + attribute) || explicitEnglish : language === "de" ? german(explicitEnglish) || explicitEnglish : explicitEnglish;
        if (current !== rendered) node.setAttribute(attribute, rendered);
        return;
      }
      const next = displayValue(current, previous[attribute]);
      previous[attribute] = next;
      if (current !== next.rendered) node.setAttribute(attribute, next.rendered);
    });
    originalAttributes.set(node, previous);
  }

  function isRecordHeading(element) {
    if (!element) return false;
    if (/^H[34]$/.test(element.tagName)) return Boolean(element.closest("#details")) && !element.closest("[data-no-translate]");
    return element.tagName === "A" && Boolean(element.closest(".detail-jump-nav"));
  }

  function translate(node) {
    if (node.nodeType === 3) {
      const next = displayValue(node.nodeValue, originalText.get(node), node.parentElement);
      const headingCase = window.DOCUTIS_HEADING_CASE;
      if (language !== "de" && headingCase && isRecordHeading(node.parentElement)) {
        const text = next.rendered.trim();
        const cased = language === "tr" && text !== next.english.trim() ? headingCase.tr(text) : headingCase.en(text);
        next.rendered = next.rendered.replace(text, function () { return cased; });
      }
      originalText.set(node, next);
      if (node.nodeValue !== next.rendered) node.nodeValue = next.rendered;
      return;
    }
    if (node.nodeType === 1 && node.hasAttribute("data-en") && node.hasAttribute("data-tr")) {
      translateAttributes(node);
      const english = node.getAttribute("data-en");
      const text = language === "tr" ? node.getAttribute("data-tr") : language === "de" ? german(english) || english : english;
      if (node.textContent !== text) node.textContent = text;
      return;
    }
    if (node.nodeType !== 1 || ["SCRIPT", "STYLE"].includes(node.tagName) || node.hasAttribute("data-no-translate")) return;
    translateAttributes(node);
    Array.from(node.childNodes).forEach(translate);
  }

  function applyLanguage() {
    document.documentElement.lang = language;
    loadGermanReference();
    if (language === "de" && !window.DOCUTIS_GERMAN_LOCALE && !germanPending) {
      germanPending = true;
      const script = document.createElement("script");
      script.src = "german-locale.js?v=consent-split-20261225";
      script.onload = warmGermanCases;
      script.onerror = function () { germanPending = false; script.remove(); };
      document.head.appendChild(script);
    }
    document.querySelectorAll("img[data-schematic-src]").forEach(function (img) {
      const base = img.getAttribute("data-schematic-src");
      const next = language === "tr" ? base.replace(/\.svg$/, ".tr.svg") : language === "de" ? base.replace(/\.svg$/, ".de.svg") : base;
      if (img.getAttribute("src") !== next) img.src = next;
    });
    document.title = (language === "de" ? german(englishTitle) : language === "tr" && translated(englishTitle)) || englishTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      const english = description.getAttribute("data-english") || description.getAttribute("content") || "";
      if (!description.getAttribute("data-english")) description.setAttribute("data-english", english);
      const turkish = language === "de" ? german(english) : language === "tr" && translated(english);
      description.setAttribute("content", turkish || english);
    }
    translate(document.body);
    // Explicit bilingual nodes may live in sections that opt out of generic prose translation.
    document.querySelectorAll("[data-en][data-tr]").forEach(translate);
    document.querySelectorAll("[data-en-alt], [data-en-aria-label]").forEach(translateAttributes);
    const control = document.getElementById("docutisLanguage");
    if (control) control.value = language;
    const code = document.querySelector(".language-code");
    if (code) code.textContent = language.toUpperCase();
    window.DOCUTIS_REFRESH_REFERENCE_SEARCH_LOCALE?.();
  }

  function start() {
    const control = document.getElementById("docutisLanguage");
    if (control) control.addEventListener("change", function () {
      const wasGerman = language === "de";
      language = ["tr", "de"].includes(control.value) ? control.value : "en";
      try { localStorage.setItem("docutis-language", language); } catch (error) { /* Continue without persistence. */ }
      applyLanguage();
      if (wasGerman !== (language === "de")) window.DOCUTIS_CASE_APP?.refreshAnatomyFilterLocale?.();
    });
    applyLanguage();
    new MutationObserver(function (records) {
      records.forEach(function (record) {
        if (record.attributeName === "data-studio-view") { loadGermanReference(); return; }
        const element = record.target.nodeType === 1 ? record.target : record.target.parentElement;
        if (element?.closest("script, style")) return;
        if (element?.closest("[data-no-translate]") && !element.closest("[data-en][data-tr]")) return;
        if (record.type === "attributes") translateAttributes(element);
        record.addedNodes.forEach(translate);
        if (record.type === "characterData") translate(record.target);
      });
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributeFilter: localizedAttributes.concat("data-studio-view") });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
