# Özet: Ayırıcı Tanı Eğitmeni v0.2.1

> DRAFT — CLINICIAN REVIEW REQUIRED (Taslak – klinisyen incelemesi gerekli)

Modül ve entegrasyon belgeleri tamamlandı. Tıbbi içerik henüz hekim onayı almadı; bu nedenle yayına hazır değil. Birleştirme, yayın veya PR yapılmadı. Yeni özellik, karşılaştırma veya görüntü eklenmedi.

## Kapsam

| Konu | Durum |
|---|---|
| Karşılaştırma | 48 (32 ayrılabilir, 16 belirsiz) |
| Mod | 5 |
| Puansız | ddx-005, 011, 013, 017 |
| Olgu ve görüntü | 85 |

## v0.2.1'de değişenler

- **Kayıtlı bulgu ile görüntü yorumu ayrıldı:** ddx-022, 023, 024, 028, 042 ve 048 artık yalnızca olgu kaydındaki bulguları gösteriyor. Yalnızca şüphelenilen yapılar “belirsizlik” bölümünde soru olarak duruyor.
- **ddx-005:** Kararınıza kadar belirsiz ve puansız.
- **ddx-016:** Puanlı kaldı. Gerekçe `CLINICAL-DECISIONS.md` içinde.
- **Üç dil:** Metinler okundu, terimler tekleştirildi. Bu bir yapay zekâ redaksiyonudur, hekim onayı değildir.
- **Literatür:** 12 kaynak tam metin, 28 kaynak yalnızca özet olarak okundu. 6 kaynağın ücretsiz kopyasına bu ortamdan ulaşılamadı.
- **Öğrenme sistemi:** Belirsiz ve puansız çiftler başarı oranını düşürmüyor. Bağlı kopya olgu aynı lezyon sayılıyor.
- **Görüntüler:** 85 görüntünün tümü merkezi kayıtta ve dosyaları değişmemiş. Hiçbirine ticari kullanım onayı verilmedi. Engellenen görüntünün çiftini çıkaran işlev hazır, ancak bağlı değil.
- **Teknik düzeltmeler:** Görüntüler yüklenmeden yanıt verilemiyor, başarısız görüntü yeniden isteniyor, iki sekmedeki inceleme kararları birbirini silmiyor.

## Sizden beklenen

`CLINICAL-DECISIONS.md` içindeki 7 soru. Kararlar `review.html` ekranında kaydedilir. Karar dosyasını herkese açık depoya eklemeyin.

## Testler

| Test | Sonuç |
|---|---|
| Modülün mantık ve veri testleri | 54/54 |
| Tarayıcı kontrolleri, son kod, Chromium | 13/13 |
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
