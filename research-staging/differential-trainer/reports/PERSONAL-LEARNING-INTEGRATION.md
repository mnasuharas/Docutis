# Kişisel öğrenme sistemi ile entegrasyon

> DRAFT — CLINICIAN REVIEW REQUIRED (Taslak – klinisyen incelemesi gerekli)

Karşılaştırılan sürüm: dal `research/personal-learning-engine-v01`, commit 89ca9b2 (v0.3), salt okunur. O dalda hiçbir şey değiştirilmedi. Bu tarafın kodu `adapter.js`; olaylar yalnızca bellekte tutulur, hiçbir yere yazılmaz.

## Uyumluluk

| Konu | Nasıl çalışıyor | Denetim |
|---|---|---|
| Ortak olgu kimliği | Üretimdeki `case-…` kimlikleri aynen kullanılıyor | Test |
| Ortak lezyon kimliği | İki doğrulanmış kopya bağlantısı motorla aynı | Test |
| Tanı grupları | 85 olgunun tümü motorun sınıflandırmasıyla aynı grupta. Tipi belirtilmemiş lentigo motorda solar lentigo ile aynı grupta; ekranda ayrı adla görünüyor. | Test |
| İlk karşılaşma | Görüntü gerçekten gösterilince `image` olayı oluşuyor. Karşılaştırma hiçbir zaman “kör” yanıt sayılmıyor, çünkü soru tanıyı söylüyor. | Test |
| Tekrar | Tanısı açılmış lezyon `revealed` ve `retry` ile işaretleniyor | Test |
| Doğru, yanlış | Her olgu için ayrı `attempt` | Test |
| Güven düzeyi | low, medium, high; motorun ölçeğiyle aynı | Test |
| Karıştırılan tanılar | Kayıtlı ve seçilen tanı birlikte gidiyor; motor çifti buradan hesaplıyor | Test |
| Belirsiz çift | “Ayırt edilemez” yanıtı `insufficient` ve `limited: true` | Test |
| Aralıklı tekrar | Takvimi motor hesaplıyor. Modülün kendi takvimi yok. | Test |

## Başarı oranı neden haksız düşmez?

- Motor başarı oranını doğru ve yanlış yanıtlardan hesaplıyor. “Ayırt edilemez” yanıtı bu orana girmiyor.
- `limited: true` olunca motor bunu kabul edilen yanıt sayıyor: Aralık en az 14 gün oluyor, eksik kaydı oluşmuyor.
- Belirsiz çiftte taraf seçmek olgu düzeyinde yanıt olarak gönderilmiyor; ne doğru ne yanlış sayılıyor.
- Puansız 13 çift (ddx-005, 007, 008, 011, 013, 016, 017, 035, 037, 038, 040, 043, 047) ile B, C ve E modları hiç `attempt` göndermiyor.
- Görüntülerden biri yüklenmediyse yanıt gönderilmiyor.

## Başka modülde görülen lezyon

Motor aynı lezyonun Focus, Klinikten Tanıya (Blickdiagnosen) veya Atlas'ta açıldığını biliyor; prototip bilmiyor, çünkü üretim kayıtlarını okumuyor. Bağlantı noktası hazır: `engine.js` içindeki `planSession(…, revealed)`, tanısı daha önce açılmış lezyonların kümesini alıyor. Bu lezyonlar sona bırakılıyor ve “tekrar” olarak işaretleniyor. Bağlı kopya olgu da tanınıyor (test edildi). Entegrasyonda küme `DOCUTIS_HISTORY.status` ve motor olaylarından doldurulur.

## Entegrasyonda yapılacaklar

| Adım | Taraf | Açıklama |
|---|---|---|
| 1 | Motor | `src/adapter.js` içindeki `MODULES` listesi yalnızca focus, training ve blick içeriyor. “differential” eklenmeli veya olaylar `model.cleanEvent` sonrasında `store.append` ile alınmalı. |
| 2 | Bu modül | `data/lesions.js` içindeki kopya bağlantılar silinip üretimdeki `DOCUTIS_LESIONS.idOf` kullanılmalı (dal `fix/duplicate-lesion-blind-integrity`). |
| 3 | Birlikte | `revealed` kümesi oturum başlamadan doldurulmalı. |
| 4 | Birlikte | Üretim deposuna yalnızca motor yazmalı. |
| 5 | Motor | Yarıda kesilen oturum: Olaylar oluştukça yazılırsa tamamlanan karşılaştırmalar korunur. Yarım kalan karşılaştırma yanıt üretmez. |
