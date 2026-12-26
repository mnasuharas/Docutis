# Özet: Ayırıcı Tanı Eğitmeni v0.2.1

> DRAFT — CLINICIAN REVIEW REQUIRED (Taslak – klinisyen incelemesi gerekli)

Modül ve entegrasyon belgeleri tamamlandı. Tıbbi içerik henüz hekim onayı almadı; bu nedenle yayına hazır değil. Birleştirme, yayın veya PR yapılmadı. Yeni özellik, karşılaştırma veya görüntü eklenmedi.

## Kapsam

| Konu | Durum |
|---|---|
| Karşılaştırma | 48 (31 ayrılabilir, 17 belirsiz) |
| Mod | 5 |
| Puanlı | 35 |
| Puansız, yalnızca C ve E modunda | 13: ddx-005, 007, 008, 011, 013, 016, 017, 035, 037, 038, 040, 043, 047 |
| Çift sayısı, mod A / B / C / D / E | 22 / 22 / 48 / 21 / 48 |
| Olgu ve görüntü | 85 |

## v0.2.1'de değişenler

- **Kayıtlı bulgu ile görüntü yorumu ayrıldı:** ddx-022, 023, 024, 028, 042 ve 048 artık yalnızca olgu kaydındaki bulguları gösteriyor. Yalnızca şüphelenilen yapılar “belirsizlik” bölümünde soru olarak duruyor.
- **Geçici ürün kararlarınız uygulandı (2026-12-26):** Klinik onay olarak kaydedilmedi. Ayrıntılar ve sayılar `CLINICAL-DECISIONS.md` içinde.
- **Üç dil:** Metinler okundu, terimler tekleştirildi. Bu bir yapay zekâ redaksiyonudur, hekim onayı değildir.
- **Literatür:** 12 kaynak tam metin, 28 kaynak yalnızca özet olarak okundu. 6 kaynağın ücretsiz kopyasına bu ortamdan ulaşılamadı.
- **Öğrenme sistemi:** Belirsiz ve puansız çiftler başarı oranını düşürmüyor. Bağlı kopya olgu aynı lezyon sayılıyor.
- **Görüntüler:** 85 görüntünün tümü merkezi kayıtta ve dosyaları değişmemiş. Hiçbirine ticari kullanım onayı verilmedi. Engellenen görüntünün çiftini çıkaran işlev hazır, ancak bağlı değil.
- **Teknik düzeltmeler:** Görüntüler yüklenmeden yanıt verilemiyor, başarısız görüntü yeniden isteniyor, iki sekmedeki inceleme kararları birbirini silmiyor.

## Sizden beklenen

Yayından önce 48 çiftin hekim incelemesi. Onaylar yalnızca `review.html` ekranında verilir. Karar dosyasını herkese açık depoya eklemeyin.

## Testler

| Test | Sonuç |
|---|---|
| Modülün mantık ve veri testleri | 55/55 |
| Tarayıcı kontrolleri, son kod, Chromium | 14/14 |
| Deponun testleri | 713 geçti; 4'ü yerel Chrome olmadığı için çalışmadı |

Önceki oturumun kaydındaki sonuçlar, son düzeltmelerden önceki kod için: Chromium 44/44, Firefox 10/10, WebKitGTK 10/10, depo 717/717.

Denenmeyenler: Safari, gerçek telefon, iki parmakla yakınlaştırma, ekran okuyucu. Son kod Firefox ve WebKit'te denenmedi.

## Sınırlamalar

- Tanılar geliştirici araçlarıyla görülebilir; uygulama sınav için uygun değildir.
- `screenshots/` klasöründeki resimler v0.2'den kalmadır.
- Onaya kadar araştırma dalında kalmalı.

## Belgeler

| Konu | Dosya |
|---|---|
| Klinik kararlar | `CLINICAL-DECISIONS.md` |
| 48 karşılaştırma | `REVIEW-TABLE-48.md`, `.csv` |
| Literatür | `LITERATURE-VERIFICATION.md` |
| Görüntü ve olgu kimlikleri | `ASSET-CASE-IDS.md`, `.csv` |
| Öğrenme sistemi | `PERSONAL-LEARNING-INTEGRATION.md` |
| Academy planı | `INTEGRATION-PROPOSAL.md` |
| Testler | `QA-REPORT.md` |
