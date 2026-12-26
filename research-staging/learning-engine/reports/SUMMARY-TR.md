# Kişisel öğrenme sistemi v0.1: yönetici özeti

26 Aralık 2026. Araştırma prototipi. Siteye bağlı değil, yayında değil.

## Kısaca

Prototip çalışıyor. "Bugün neyi tekrar etmeliyim?" sorusunu yanıtlıyor, yanlışları ve karışan tanıları gösteriyor, güven düzeyi ile doğruluğu karşılaştırıyor. Docutis'teki 223 vakanın tamamını yalnızca okuyarak kullanıyor. İlerleme yalnızca tarayıcıda kalıyor.

## Yapılanlar

- **Bugün:** gecikmiş ve günü gelen tekrarlar, yeni vakalar, hızlı 5 ve 10, yalnızca yanlışlar, yüksek güvenli yanlışlar, tanıya veya paterne göre özel tekrar.
- **Tekrar:** önce ilk izlenim, sonra son karar ve isteğe bağlı güven düzeyi, ardından açıklama ve sonraki tarih. Yarım kalan oturum kaldığı yerden sürüyor.
- **Yanlışlarım:** tarihe veya karışan tanı çiftine göre liste. Görsel yalnızca istenince açılıyor.
- **İlerlemem:** kör ilk yanıtlar ile tekrarlar ayrı. 10 yanıttan az veride yüzde gösterilmiyor.
- **Özgüven Analizi:** dört ana grup ve doğruluk karşılaştırması. Güven belirtilmediyse "düşük" sayılmıyor.
- **Ayarlar:** aralıklar, günlük sınır, dışa ve içe aktarma, silme ve geri alma.
- Türkçe, Almanca ve İngilizce; açık ve koyu tema; telefon ve masaüstü.
- Demo öğrencisi tamamen sentetik ve her ekranda böyle yazıyor.

## Tekrar yöntemi

Leitner türü, açık kurallı bir basamak sistemi. SM-2 veya FSRS değil.

| Yanıt | Sonraki tekrar |
| --- | --- |
| Yanlış, bilgi yetersiz veya zor | 1 gün |
| Doğru ama emin değil | 3 gün |
| Doğru ve emin | 7 gün, sonra 14, 30, 60, 90 |

Aynı gün yapılan doğru yineleme süreyi uzatmıyor. Aralıklı tekrar araştırmalarla destekleniyor, ama bu gün sayıları doğrulanmış değil; değiştirilebilir başlangıç değerleri. Asistanlarla yapılan bir dermatoloji çalışmasında yeni sorularda anlamlı fark bulunmadı ([Mathes 2014](https://doi.org/10.4300/JGME-D-13-00056.1)). Yani bir vakayı hatırlamak, yeni bir hastayı tanımakla aynı şey değil.

## Yeniden kullanılanlar

Vaka verisi ve görseller, açıklamalar, kaynak ve lisans bilgileri, tasarım renkleri, görsel büyütücü, çeviri sözlükleri ve `learning-history.js` dosyasındaki kör yanıt kuralları.

## İncelemede çıkan önemli bulgular

1. **İki lezyon sitede ikişer kez var.** `case-g26-01` ile `case-b20261202-12`, `case-g26-02` ile `case-b20261202-13` aynı makalenin aynı görselleri. Site bunları ayrı vaka saydığı için ikincisi yanlışlıkla "kör ilk yanıt" olabiliyor. Prototipte bağlandılar, canlı siteye dokunulmadı.
2. **Focus ve Training seçilen tanıyı geçmişe yazmıyor.** Bu yüzden eski yanıtlardan karışan tanı çifti çıkarılamıyor.
3. **Mevcut In Situ yedeği Academy ilerlemesini içermiyor.**

## Testler

| Test | Sonuç |
| --- | --- |
| Prototipin birim testleri | 72 / 72 geçti |
| Prototipin tarayıcı kontrolleri (Chromium) | 16 / 16 geçti |
| Kurallara bilerek konan 14 hata | 14'ü de yakalandı |
| Deponun kendi testleri | 717 test: 713 geçti, 3 başarısız, 1 atlandı |

Depodaki 3 başarısız test, çalışma ortamında yerel Chrome olmadığı için açılamadı. İşe başlamadan önce de sonuç aynıydı. Yani bu üçü burada doğrulanmış değil.

**Denenmeyenler:** Firefox, Safari, gerçek telefon, ekran okuyucu ve gerçek kullanıcı verisi.

## Bilinen sınırlar

- 64 yanıt grubu, 9 hastalık kategorisi ve çeviriler taslak; hekim onayı gerekiyor.
- Görsel dosya adları, sayfanın kaynağını inceleyen birine tanıyı sezdirebilir.
- Kör yanıt, kullanıcının beyanına veya içe aktarılan geçmişe dayanıyor.
- Tüm vakalar başta yükleniyor.
- Kayıt, yanıt başına yaklaşık 1 KB büyüyor. Sıkıştırma önerildi ama yapılmadı.

## Siteye eklemek için gerekenler

1. Focus ve Training'e seçilen tanıyı kaydetmek.
2. İki kopya lezyon çiftini bağlamak.
3. Vaka dizinine tanı etiketini eklemek; böylece tüm vakalar baştan yüklenmez.
4. Yanıt gruplarını ve metinleri hekim olarak onaylamak.
5. Firefox, Safari ve gerçek telefonda denemek, sonra menüye, çevrimdışı dosyalara ve gizlilik metnine eklemek.

İlk iki adım, bu sistem hiç eklenmese de yararlı.

## Dal ve kayıtlar

- Dal: `research/personal-learning-engine-v01`
- Başlangıç noktası: `b7ef312`
- Test edilen son kod: `be3a82d`. Sonraki kayıtlar yalnızca belge ve ekran görüntüsü ekler (`dd8778c` ve dalın son kaydı).
- Önceki kayıtlar: `bd081ae`, `0990f8d`, `f13289b`, `02ab335`, `af5019e`, `21f4f2b`

Çalışma sırasında ana dala #313 eklendi. Yeni Türkçe ad "İlk Bakışta Tanı" prototipe de işlendi; dal birleştirilmedi.

## Kendi bilgisayarında açmak

```sh
git fetch origin
git worktree add ../docutis-learning origin/research/personal-learning-engine-v01
cd ../docutis-learning
python3 -m http.server 8080
```

- Demo: http://localhost:8080/research-staging/learning-engine/?demo=1
- Boş başlangıç: http://localhost:8080/research-staging/learning-engine/
- Tarayıcı kontrolleri: http://localhost:8080/research-staging/learning-engine/tests/browser.html

## Yalıtım

- Değişikliklerin tamamı `research-staging/learning-engine/` içinde.
- Canlı sitenin hiçbir dosyası değişmedi. Birleştirme, yayın veya PR yapılmadı.
- Canlı sitenin tarayıcı kayıtlarına erişilmiyor. Prototip yalnızca `docutis-research-learning-v01` ile başlayan kendi alanını kullanıyor.
- Sunucu, hesap, çerez ve izleme yok. Hasta bilgisi veya kişisel dışa aktarım eklenmedi.

## Ekran görüntüleri

[Bugün](../screenshots/desktop-01-today-tr.webp) · [Geri bildirim](../screenshots/desktop-02-feedback-tr.webp) · [Yanlışlarım](../screenshots/desktop-03-mistakes-tr.webp) · [İlerlemem](../screenshots/desktop-04-progress-tr.webp) · [Özgüven, Almanca ve koyu](../screenshots/desktop-05-confidence-de-dark.webp) · [Ayarlar, İngilizce](../screenshots/desktop-06-settings-en.webp)

Telefon: [Bugün](../screenshots/mobile-01-today-tr.webp) · [Soru](../screenshots/mobile-02-question-tr.webp) · [Geri bildirim](../screenshots/mobile-03-feedback-tr.webp) · [Yanlışlarım](../screenshots/mobile-04-mistakes-tr.webp) · [İlerlemem](../screenshots/mobile-05-progress-tr.webp) · [Özgüven](../screenshots/mobile-06-confidence-tr.webp)
