# Kişisel öğrenme sistemi v0.2: yönetici özeti

26 Aralık 2026. Araştırma prototipi. Siteye bağlı değil, yayında değil. Tanı eşlemelerini hiçbir hekim onaylamadı.

## Kısaca

v0.2 çalışıyor. 64 tanı grubu denetlendi, iki değerlendirme düzeyi eklendi, vakalar artık açıldıkça yükleniyor, yedekleme güvenli hâle geldi. Canlı sitenin hiçbir dosyası değişmedi.

## Tanı grupları

18 grupta birden fazla kayıtlı etiket var; bağımsız incelemenin sayısı doğru. İnceleme tablosu 64 grubun hepsini, etiketleri, vaka numaralarını, kanıtı, gerekçeyi ve hekime soruyu içeriyor. **Karar alanları boş.**

- **Standart düzey:** hastalık grubu sorulur.
- **İleri düzey:** görüntüde dayanağı varsa kayıtlı özgül tanı da sorulur. 8 grupta, 40 vakada, 18 özgül tanı.
- "Bu görüntülerden anlaşılamaz" her zaman seçilebilir ve yanlış sayılmaz.
- Özgül yanıt tekrar planını değiştirmez.

| Özellikle istenen çiftler | İleri düzey önerisi |
| --- | --- |
| Lentigo maligna, lentigo maligna melanomu | Sorulmaz. İnvazyon doku bulgusudur |
| Herpes simpleks, egzama herpetikum | Sorulmaz. Kanıt eşit değil |
| Hiperkeratotik el egzaması, fotoallerjik kontakt dermatit | Sorulmaz. İkincisi öykü ve fotoyama testine dayanıyor |
| Plak ve palmoplantar psoriazis | Sorulur, yer görülüyor |
| Subungual hemoraji, subkorneal hematom | Sorulur, yer görülüyor |

**Dikkat çeken iki bulgu:** lentigo maligna melanomu etiketli tek vakanın (`case-g21-07`) kaynağında doku raporu yok. Egzama herpetikum vakası (`case-e20261225-07`) virüs testi olmayan klinik bir tanı ve acil bir tablo olduğu için ayrı yanıt hak edebilir.

## Hız: önce ve sonra

v0.1, yükleme değiştirilmeden önce ölçüldü. İki sürüm aynı sayfayla, Türkçe arayüzde ve Chromium'da ölçüldü.

| Ölçüm | v0.1 | v0.2 |
| --- | --- | --- |
| Açılışta yüklenen vaka dosyası | 18 | 0 |
| Açılışta inen veri | 644 KB | 110 KB |
| İlk soruya kadar inen veri | 644 KB | 143 KB |
| İlk ziyarette sayfanın hazır olması | 1,8 ve 2,0 sn | 0,8 - 0,9 sn |
| İlk ziyarette ilk soru, görselle | 1,9 ve 2,2 sn | 1,5 - 1,6 sn |
| Tekrar ziyarette ilk soru | 79 - 85 ms | 77 - 86 ms |
| Kod ve verinin belleği, açılışta | 4,5 MB | 0,5 MB |

Asıl kazanç inen veride. Çok hızlı bir bağlantıda ölçüldüğü için süre farkı küçük; tekrar ziyarette fark yok. Bellek, tarayıcıda değil Node ile ölçüldü. Çeviri sözlükleri ilk açıklamada iniyor ve en büyük parça olarak kalıyor.

## Veri ve süreklilik

- **Bağdaştırıcı:** Focus ve Training'de seçilen tanı, İlk Bakışta Tanı'da seçilen vaka saklanabiliyor. Henüz siteye bağlı değil. Eski kayıtlardaki eksik seçimler tahmin edilmiyor.
- **Yedek:** sürüm numaralı ve kontrol değerli dosya. Bozuk, eksik veya daha yeni dosya bütünüyle reddediliyor. Geri yüklemeden önce güvenlik kopyası alınıyor.
- **Büyüme:** yanıt başına 1 KB yerine yaklaşık 96 bayt. Yaklaşık 15.000 yanıta yer var. Dolmadan uyarıyor, hiçbir şeyi kendiliğinden silmiyor.
- **Kopya lezyonlar:** eski kayıtta iki kez kör sayılmış lezyon, burada bir kez sayılıyor. Bağlantılar taslak PR #314 ile aynı.

## Testler

| Test | Sonuç |
| --- | --- |
| Prototipin birim testleri | 99 / 99 geçti |
| Tarayıcı kontrolleri, Chromium 159 | 20 / 20 geçti |
| Koda bilerek konan 29 hata | 29'u da yakalandı |
| Deponun kendi testleri | 717 test: 713 geçti, 0 başarısız, 4 atlandı |

Atlanan 4 test yerel Chrome istiyor ve burada çalışmadı. 320, 375, 390 ve 430 piksel genişlikler üç dilde denendi.

**Firefox ve Safari denenmedi**, çünkü burada yoklar. Gerçek telefon, ekran okuyucu ve gerçek kullanıcı verisi de denenmedi.

## Bilinen sınırlar

- Gruplar, özgül tanılar ve çeviriler taslak; hekim onayı gerekiyor.
- Birçok özgül tanıda yalnızca bir veya iki vaka var. Alıştırma için yeter, beceri ölçmek için az.
- DRESS veya mikobakteriyel selülit gibi bazı tanılar yalnızca görüntüden zor tanınır. Tabloda öncelik 1 olarak işaretli.
- Vakalar değişince küçük vaka dizini yeniden üretilmeli; bir test bunu haber veriyor.

## Siteye eklemeden önce

1. İnceleme tablosunu hekim olarak doldurmak.
2. Firefox, Safari ve gerçek telefonda `tests/browser.html` sayfasını açmak.
3. Focus ve Training'e seçilen tanıyı bir alan olarak eklemek.
4. Taslak PR #314'ü değerlendirmek.

Ayrıca canlı sitedeki öğrenme geçmişinin de boyut sınırı yok. Dolarsa yeni yanıtlar kaydedilmez. Bu, koddan okundu, tarayıcıda denenmedi.

## Dal ve kayıtlar

- Dal: `research/personal-learning-engine-v01`
- Test edilen kod: `41a6621`. Sonraki kayıtlar yalnızca belge, tablo ve görüntü ekler.
- Bütün değişiklikler `research-staging/learning-engine/` içinde. Birleştirme, yayın veya PR yok.

## Dosyalar

- İnceleme tablosu: [Türkçe](../review/clinician-review-matrix.tr.md), [İngilizce](../review/clinician-review-matrix.en.md), [CSV](../review/clinician-review-matrix.csv)
- Raporlar: [Tanı düzeyleri](DIAGNOSIS-LEVELS.md), [Hız](PERFORMANCE.md), [Test](QA-REPORT.md), [Geçiş ve yedek](DATA-MIGRATION-PROPOSAL.md), [Entegrasyon](INTEGRATION-PROPOSAL.md)

## Ekran görüntüleri

Telefon: [Değerlendirme düzeyi](../screenshots/mobile-01-today-level-tr.webp) · [Özgül tanı sorusu](../screenshots/mobile-02-specific-question-tr.webp) · [Geri bildirim](../screenshots/mobile-03-feedback-tr.webp) · [Yanlışlarım](../screenshots/mobile-04-mistakes-tr.webp) · [İlerlemem](../screenshots/mobile-05-progress-tr.webp)

Masaüstü: [Bugün, Almanca ve koyu](../screenshots/desktop-01-today-de-dark.webp) · [Geri bildirim](../screenshots/desktop-02-feedback-advanced-tr.webp) · [Depolama](../screenshots/desktop-03-settings-storage-tr.webp)
