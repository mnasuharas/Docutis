# Kişisel öğrenme sistemi v0.3: sonuç raporu

26 Aralık 2026. Araştırma prototipi. Siteye bağlı değil, yayında değil. Hiçbir tanı grubu hekim onayı almadı.

## Kısaca

İstediğin yedi bölüm uygulandı. İki vaka kararın işlendi, tanı grupları yeniden düzenlendi, ana ekran sadeleşti, ilerleme grafikleri eklendi ve 340 görselin lisansı kaynağında kontrol edildi. Canlı sitenin hiçbir dosyası değişmedi.

## 1. İki vaka

| Vaka | Şimdi nasıl |
| --- | --- |
| `case-g21-07` | "Lentigo maligna spektrumu" altında. Kaynaktaki tanı adı ve doku sonucunun olmadığı yanıttan sonra gösteriliyor. İnvaziv / in situ ayrımı sorulmuyor. Melanom bu vakada ayrı seçenek olarak gelmiyor |
| `case-e20261225-07` | Egzama herpetikum ayrı bir yanıt ve herpes simpleks ile ilişkisi kayıtlı. Klinik tanı olduğu ve virüs testi yapılmadığı yazıyor. Öykü istenirse açılıyor, acil durum uyarısı yanıttan sonra geliyor |

İkisinde de "Görüntüden belirlenemez" kabul edilen bir yanıt.

## 2. Tanı grupları

64 grubun hepsi yeniden incelendi. Sayı yine 64, çünkü iki grup ayrıldı ve iki grup başka bir grupla birleşti. Birden fazla etiket içeren grup sayısı 18'den 16'ya indi.

- **Ayrıldı:** herpes simpleks, "egzama herpetikum" ve "herpes simpleks, sınırlı" oldu.
- **Ayrıldı:** "egzama veya kontakt dermatit", "el egzaması" ve "kontakt dermatit" oldu.
- **Birleşti:** türü belirtilmemiş lentigo, "benign lentigo" grubuna girdi.
- **Birleşti:** melanoakantom, "seboreik keratoz" grubuna girdi. Özgün adı yanıttan sonra gösteriliyor.

Başka değişenler:

- **Tek doğru yanıt:** fotoğrafta ayırt edilemeyen tanılar artık aynı soruda karşı karşıya gelmiyor.
- **Belirsiz vakalar:** 61 vakada "Görüntüden belirlenemez" doğru kabul ediliyor ve yanlış sayılmıyor. Diğerlerinde seçilebiliyor, ama ayrı sayılıyor.
- **Standart düzey:** 4 seçenek.
- **İleri düzey:** çoğunlukla 6 seçenek, en çok benzeyen tanılar önce. 40 vakada özgül tanı da soruluyor.
- **Terimler:** grup adları Türkçe, Almanca ve İngilizce olarak gözden geçirildi.

**Hekime kalan 7 soru** [ayrı bir listede](../review/physician-questions.tr.md). Her biri "1A" gibi yanıtlanabilir. Hepsinin çalışan bir varsayılanı var. Tek hekimin yanıtı yetiyor, onay alanları boş.

## 3. Öğrenme sistemi

- **Emin olduğun yanlışlar önce:** günlük tekrarda ve bütün listelerde başta geliyor.
- **Tekrarlayan hatalar:** örneğin aynı iki tanıyı birden çok vakada karıştırmak veya aynı vakada yeniden yanılmak. Her birinin yanında "Çalış" düğmesi var.
- **Zorlandığım konular:** en az iki kez yanıldığın tanılardan oturum kuruyor, araya karıştırdığın tanıları ekliyor.
- **Oturum:** 5, 10, 15 veya 20 vaka.
- **Grafikler:** 7, 30 ve 90 gün. İlk karşılaşma ve tekrar ayrı çizgi. Az yanıta dayanan bölümler kesik çizgili.
- **Aynı lezyon:** farklı fotoğrafları tek vaka sayılıyor.
- **Veri:** yalnızca bu tarayıcıda. Demo ve kendi yanıtların ayrı yerlerde duruyor, içe aktarırken de karışmıyor.
- **Yedek:** indirilen JSON dosyası boş bir tarayıcıda geri yüklendi, yanıtlar ve tekrar günleri aynı çıktı. v0.2 kayıtları ve yedekleri de açılıyor.

## 4. Mobil tasarım

Ana ekranda önce günlük tekrar var ve başlat düğmesi 320 × 568 piksellik ekranda bile kaydırmadan görünüyor. Diğer seçenekler altta, ayrıntılar kapalı. İfadeler üç dilde yeniden yazıldı, örneğin "Emin olduğum hâlde yanıldıklarım".

## 5. Görsel lisansları

| | Görsel |
| --- | --- |
| Ticari kullanıma uygun görünüyor | 318 |
| Koşullu uygun (aynı lisansla paylaşma şartı) | 2 |
| Hak sahibi belirsiz | 20 |

Hasta onamı ayrı değerlendirildi: 147 görselde belgelenmiş, 110 görselde etik kurul onam aramamış, 36 görselde belirsiz, 47 görselde bilinmiyor. Ayrıntılar [lisans raporunda](IMAGE-LICENCES-TR.md). Bu hukuki görüş değildir. Yeni görsel eklenmedi.

## 6. Testler

| Test | Sonuç |
| --- | --- |
| Prototipin birim testleri | 122 / 122 geçti |
| Tarayıcı kontrolleri, Chromium 159 | 26 / 26 geçti |
| Yeni koda bilerek konan 16 hata | 16'sı da yakalandı |
| Deponun kendi testleri | 717 test: 713 geçti, 0 başarısız, 4 atlandı |

320, 375, 390 ve 430 piksel genişlikte üç dilde taşma, okunabilirlik ve düğme boyu denetlendi. Atlanan 4 depo testi yerel Chrome istiyor ve burada çalışmadı.

**Firefox ve WebKit (Safari) denenmedi**, çünkü burada yoklar. Gerçek telefon ve ekran okuyucu da denenmedi. İkisi için `tests/browser.html` sayfasını o tarayıcıda açmak yeterli.

## 7. Sınırlar

- Gruplar, seçenekler, öykü cümleleri ve çeviriler taslak. Klinik olarak hekim bakmadı.
- Bazı tanılarda yalnızca bir veya iki vaka var. Alıştırmaya yeter, beceri ölçmeye yetmez.
- Tekrar aralıkları deneme değerleri, kanıtlanmış değiller.
- Demo adresi üçüncü taraf bir önizleme servisinden (raw.githack.com) açılıyor. Kendi yanıtlarını orada uzun süre biriktirme, adres her sürümde değişiyor. Yanıtlarını yedek dosyasıyla taşıyabilirsin.

## Dal ve kayıtlar

- Dal: `research/personal-learning-engine-v01`
- Test edilen kod: `e58ec37`. Sonraki kayıt yalnızca belge ve ekran görüntüsü ekler.
- Bütün değişiklikler `research-staging/learning-engine/` içinde. Birleştirme, yayın veya PR yok. PR #314'e dokunulmadı.

## Dosyalar

- [Hekime 7 soru](../review/physician-questions.tr.md), [tam inceleme tablosu](../review/clinician-review-matrix.tr.md)
- [Görsel lisans raporu](IMAGE-LICENCES-TR.md), [bütün satırlar](IMAGE-LICENCES.csv)
- [Tanı düzeyleri](DIAGNOSIS-LEVELS.md), [test raporu](QA-REPORT.md), [hız](PERFORMANCE.md)

## Ekran görüntüleri

Telefon: [Bugün](../screenshots/mobile-01-today-tr.webp) · [Öykülü vaka](../screenshots/mobile-02-history-tr.webp) · [Lentigo maligna](../screenshots/mobile-03-lentigo-maligna-tr.webp) · [İlerlemem](../screenshots/mobile-04-progress-tr.webp) · [Yanlışlarım](../screenshots/mobile-05-mistakes-tr.webp) · [Egzama herpetikum, İngilizce](../screenshots/mobile-06-eczema-herpeticum-en.webp)

Küçük telefon, Almanca ve koyu: [Bugün](../screenshots/small-phone-01-today-de-dark.webp) · [İlerlemem](../screenshots/small-phone-02-progress-de-dark.webp)

Masaüstü: [Bugün](../screenshots/desktop-01-today-tr.webp) · [İlerlemem](../screenshots/desktop-02-progress-tr.webp)
