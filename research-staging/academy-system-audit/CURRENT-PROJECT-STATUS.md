# Güncel Proje Durumu (CURRENT-PROJECT-STATUS)

**Anlık Görüntü Tarihi:** 26 Aralık 2026
**Üretim `main` Ucu:** `6f6fc48` (`Localize Blickdiagnosen as İlk Bakışta Tanı in Turkish (#313)`)

## 1. Canlıda (`main`) Bulunan Modüller ve Varlıklar

| Bileşen | Durum | Doğrulanan Kapsam |
| --- | --- | --- |
| Ana Sayfa & Konu Bazlı Menü | Canlı (`#308`) | EN/TR/DE, Açık/Koyu tema, 3 ana giriş yolu, tıbbi feragat |
| İlk Bakışta Tanı / Blickdiagnosen | Canlı (`#307`, `#313`) | 62 vaka, 20 tanı, 48 eşli vaka, Hızlı 5/10, Günün Vakası, Süreli, Sınav |
| Docutis Focus | Canlı (`#312`) | 223 vaka, 5 soruluk geri bildirim, 10 vakalık üç dilli pilot taslağı |
| Docutis Atlas (6 Amiral Gemisi) | Canlı (`#312`) | Melanom, BCC, Melanositik Nevüs, Seboreik Keratoz, Lentigo Maligna, Aktinik Keratoz |
| İnteraktif Dermoskopi Atlası | Canlı (`#312`) | 45 kanonik patern (28 tanısal yapı, 12 morfoloji, 1 bağlamsal, 4 artefakt; 34 paternde 76 gözlem bağlantılı örnek) |
| Karşılaştırmalı Tanı Öğrenimi | Canlı (`#312`) | 5 öncelikli çift, doğrulanmış eşli vakalarla |
| Ortak Görsel İnceleyici | Canlı (`#312`) | `image-viewer.js` (tembel yüklenen `#viewerScripts`), filtresiz fotoğraf, 5 işaretleme ilkeli |
| Öğrenme Geçmişi v2 | Canlı (`#312`) | `learning-history.js` (`docutis-learning-v2`), ipucu/yanıt ayrımı, eski kayıt göçü |
| Yerel Hekim & İşaretleme Alanları | Canlı (`#312`) | `annotation-workbench.html`, `clinician-review-workbench.html`, `scripts/validate-local-review.js` |
| Referans, Poliklinik, Takip, Quiz | Canlı | 65 çekirdek + 35 ayaktan kayıt, 7 S3 takip protokolü, 92 poliklinik başlığı, 18 broşür |

## 2. Klinik İnceleme ve Yönetişim Durumu (`review-status.json`)
- **Toplam kamu yönetişim birimi:** 255
- **Hekim tarafından incelendi:** 4
- **Hekim incelemesi gerekli:** 250 (223 vaka + 45 patern + 10 pilot taslağı + 189 `whyNot` eksik vaka dahil)
- **Geçersiz kılınmış (yeniden onay gerekli):** 1
- **Yayımlanmış doğrulanmış görsel işaretleme:** 0 / 340 görsel

## 3. Üretim Dışında Bekleyen Çalışmalar
- **4 Aktif Açık PR (CI Yeşil):** `#314` (çift lezyon körlük paylaşımı), `#315` (saç/tırnak panel düzeltmesi), `#316` (tam görsel atıfları), `#317` (`case-d20261224-12` benign vasküler lezyon düzeltmesi).
- **3 Eskimiş Açık PR (Kapatılmayı Bekliyor):** `#306`, `#310`, `#311` (`#312` ile tamamen `main` içinde).
- **4 Araştırma/İçerik Dalı:** `research/personal-learning-engine-v01` (96 dosya), `research/differential-trainer-v01` (113 dosya), `content/blickdiagnosen-general-dermatology-phase23` (50 dosya), `research/commercial-licensing-audit-v1` (37 dosya).
