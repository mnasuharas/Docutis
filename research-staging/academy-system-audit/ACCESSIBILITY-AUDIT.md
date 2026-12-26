# Erişilebilirlik Denetimi — WCAG 2.2 AA (ACCESSIBILITY-AUDIT)

**Kapsam:** 15 canlı modül üzerinde otomatik DOM/semantik/hedef boyutu taraması ve kör değerlendirme sızıntı kontrolü.
**Sınırlama:** Gerçek ekran okuyucu (VoiceOver, NVDA, TalkBack) ve anahtar erişimi (Switch Control) testi bu konteynerde yapılamaz; fiziksel donanımda doğrulanmalıdır.

## 1. Modül Bazlı Ölçüm Özeti

| Modül | Görünür `h1` | Eksik `alt` | Filtreli Tıbbi Görsel | Açık Eylem Etiketi Eksik Düğme | `< 24px` Hedef | `< 44px` Hedef |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Ana Sayfa | 1 | 0 | 0 | 0 | 7 | 12 |
| İlk Bakışta Tanı | 1 | 0 | 0 | 0 *(logo `img alt` var)* | 1 | 3 |
| Focus | 1 | 0 | 0 | 0 | 11 | 32 |
| Melanom Atlas | 1 | 0 | 0 | **11** (`.aca-gallery-btn`) | 11 | 28 |
| BCC Atlas | 1 | 0 | 0 | **10** (`.aca-gallery-btn`) | 21 | 38 |
| Nevüs Atlas | 1 | 0 | 0 | **10** (`.aca-gallery-btn`) | 9 | 25 |
| Dermoskopi Atlas | 1 | 0 | 0 | 0 | 7 | 11 |
| Karşılaştırmalı | 1 | 0 | 0 | 0 | 7 | 32 |
| Genel Pratik | 1 | 0 | 0 | 0 | 11 | 15 |
| Quiz | 1 | 0 | 0 | 0 | 14 | 22 |
| Poliklinik (`praxis.html`) | 1 | 0 | 0 | 0 | 0 | 4 |
| İşaretleme Alanı | 1 | 0 | 0 | 0 *(iç `<label>` sarılı)* | 2 | 10 |
| Hekim İnceleme | 1 | 0 | 0 | 0 *(iç `<label>` sarılı)* | 17 | 27 |

## 2. WCAG 2.2 AA Bulguları ve Öneriler
1. **Güçlü Yönler:** Her ekranda tek görünür `<h1>`, tek `<main>`, `0` eksik `alt`, `0` CSS filtreli tıbbi fotoğraf, kör alıştırmalarda yanıt öncesi `alt`/`title`/`aria-label` tanı sızıntısı `0` (erişilebilirlik iyileştirmeleri körlüğü bozmuyor!).
2. **`BUG-007` (P2 — WCAG 2.2 AA 2.5.8 Target Size Minimum):** 14 modülde 24×24px altındaki etkileşimli hedefler (`7–21` adet) büyütülmeli veya yeterli boşlukla ayrılmalıdır.
3. **`BUG-008` (P2 — WCAG 4.1.2 Name, Role, Value):** `atlas-app.js` içindeki `.aca-gallery-btn` düğmelerine yalnızca görsel `alt` metni yerine açık eylem bildiren EN/TR/DE `aria-label` eklenmelidir (ör. *"Görseli ortak inceleyicide aç"*).
4. **`BUG-012` (P2 — WCAG 2.3.3 Reduced Motion):** `academy.css`, `academy-modules.css`, `blick.css`, `annotation-workbench.css` ve `clinician-review.css` dosyalarına `@media (prefers-reduced-motion: reduce)` kuralı eklenmelidir.
