# Çapraz Modül Öğrenme Bütünlüğü Denetimi (CROSS-MODULE-INTEGRITY)

**Denetlenen Kod Tabanı:** `origin/main` @ `6f6fc48` (`learning-history.js`, `academy-continuity.js`, `blick.js`, `focus-app.js`, `atlas-app.js`, `weak-spot.js`).

## 1. 12 Kritik Kriter Kontrol Tablosu

| # | Kriter | Durum (`main`) | Doğrulanan Kanıt ve Notlar |
| --- | --- | --- | --- |
| 1 | Önceden açılan tanılar kör sayılıyor mu? | **GEÇTİ** | `DOCUTIS_HISTORY.expose(id, source)` sonrası `status(id).blind === false`; `weak-spot` kör istatistiğinden dışlanıyor. |
| 2 | İpucu / açıklama görmek körlüğü etkiliyor mu? | **GEÇTİ** | `b3ed471` ile `hint` olayı `answer` (maruziyet) olmadan aktif kör skoru engelliyor. |
| 3 | **Çift lezyonlar bağımsız sayılıyor mu?** | **BAŞARISIZ (P1 — `BUG-004`)** | `case-g26-01` açıldığında aynı lezyonun diğer kaydı `case-b20261202-12` için `blind === true` dönüyor (`lesion-identity.js` henüz `main`'de yok — PR #314 bekliyor). |
| 4 | Önceki denemeler sayfa yenilemede korunuyor mu? | **GEÇTİ** | `docutis-learning-v2` ve `docutis-academy-continuity-v1` ile Focus, Atlas ve Blickdiagnosen durumu yenilemede korunuyor. |
| 5 | İlerleme tüm modüllerde tutarlı mı? | **KISMİ (P2 — `BUG-010`)** | 20+ farklı `localStorage` anahtarı var (`weak-spot-v1`, `blick-v1`, `insitu-v1`, `study-v1`, `*-revisit-v1`); tek merkezi özet panosu henüz yok. |
| 6 | Yer imleri tutarlı mı? | **KISMİ (P2 — `BUG-009`)** | `docutis-ac-saved-cases-v1` yalnızca Focus’ta çalışıyor; Blickdiagnosen ve Referans Kütüphanesi yer imi paylaşmıyor. |
| 7 | Dil değiştirmek öğrenme geçmişini bozuyor mu? | **GEÇTİ** | TR → DE → EN → TR geçişinde `docutis-learning-v2` olay sayısı ve içerikleri birebir aynı kaldı (`independent-regression.test.js`). |
| 8 | Vakalar yanlışlıkla görüldü işaretleniyor mu? | **GEÇTİ** | Hastalığa özel Atlas kuyruğu açıldığında tüm vakalar `seen` listesine eklenmiyor; `observe()` gerçek görsel görünürlüğünü takip ediyor. |
| 9 | Atlas veya Focus’tan dönüş oturum ilerlemesini kaybediyor mu? | **GEÇTİ** | `phase221-journeys.test.js` Senaryo A–E doğrulandı: Blickdiagnosen ↔ Focus ve Focus ↔ Atlas dönüşleri orijinal vaka/oturumu koruyor. |
| 10 | Çoklu sekmeler çakışan durum yaratıyor mu? | **GEÇTİ** | İki eşzamanlı sekmeden yazılan `case-g25-01` ve `case-g25-02` olaylarının ikisi de `docutis-learning-v2` içinde korundu (`read()` her ekleme öncesi depoyu yeniden okuyor). |
| 11 | Doğru ve yanlış yanıtlar tutarlı kaydediliyor mu? | **GEÇTİ** | `correct`, `incorrect`, `insufficient` enum değerleri `first` ve `final` alanlarında doğrulanarak kaydediliyor. |
| 12 | Depolama hataları veri kaybına yol açıyor mu? | **GEÇTİ** | Bozuk JSON (`{BROKEN_JSON`) durumunda `learning-history.js` güvenli kapanıyor (`blind: false`, `writable = false`) ve ham veriyi silmeden koruyor. |

## 2. Yeniden Üretilebilir Regresyon Senaryosu (`BUG-004`)
`research-staging/academy-system-audit/tests/independent-regression.test.js` içindeki `"Duplicate lesion blind-integrity audit probe"` testi bu hatayı doğrudan yeniden üretir ve PR #314 (`lesion-identity.js`) birleştirildiğinde otomatik olarak `dupStatus.blind === false` doğrulamasına geçer.
