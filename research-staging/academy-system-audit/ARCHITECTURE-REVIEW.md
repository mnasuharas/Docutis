# Mimari ve Sürdürülebilirlik Değerlendirmesi (ARCHITECTURE-REVIEW)

## 1. Mevcut Statik Vanilya JS Mimarisi Korunmalı mı?
**Evet.** Mevcut HTML + CSS + vanilya JS + GitHub Pages + `case-chunks/` mimarisi sıfır dış bağımlılık, 75 sn tam CI test süresi, çevrimdışı Service Worker desteği ve şeffaf klinik denetlenebilirlik açısından **olağanüstü verimlidir**. React/Vue/Next.js gibi bir çerçeve göçü şu aşamada gereksiz karmaşıklık yaratır.

## 2. Ölçeklenebilirlik Analizi (500 / 1.000 / 5.000 Vaka)

| Ölçek / Hedef | Mevcut Mimari Yeterli mi? | Kanıta Dayalı Darboğazlar | Somut Çözüm (Çerçeve Göçsüz) |
| --- | --- | --- | --- |
| **500 Vaka** | **Evet** | `index.html` ilk yük marjı `298.3 / 300 KB` (yalnızca `1.7 KB` boşluk); `clinician-review-workbench.html` monolitik `case-data.js` (`5.85 MB`) yüklüyor. | `case-index.js`'yi yalnızca gerekli alanlarla dar tut; `clinician-review-workbench.html`'i `case-chunks/*.js`'ye geçir; `praxis-catalog-data.js`'yi tembel yükle. |
| **1.000 Vaka** | **Kısmen** | `case-index.js` + `how-to-think-data.js` + çeviri sözlükleri büyüyecek; `assets/` boyutu `~300 MB` civarına yaklaşır; GitHub Pages 1 GB depo sınırına doğru ilerler. | `how-to-think-data.js` ve çeviri sözlüklerini parça bazlı (`chunked`) yükle; görselleri WebP + CDN/ayrı medya deposu seçeneğiyle değerlendir. |
| **5.000 Vaka** | **Hayır (Statik JS Tek Dosya Yetmez)** | `case-data.js` (`> 100 MB`), `review-status.json`, istemci tarafı tam metin arama ve `localStorage` (`5 MB` kota) sınırları aşılır. | Statik JSON parçalama (kategori/sayfa bazlı manifest), istemci tarafı IndexedDB önbelleği + statik arama indeksi veya hafif salt-okunur API. |
| **Yeni Eğitim Modülleri & Kişiselleştirilmiş Öğrenme** | **Evet** | 20+ dağınık `localStorage` anahtarı ve 3 paralel lezyon/çeviri kopyası. | Tek `lesion-identity.js`, tek `learning-history.js` (v2) olay defteri, `<template>` tembel modül sözleşmesi. |
| **Ücretli Abonelik Ürünü** | **Hayır (Ek Katman Gerekir)** | Statik GitHub Pages üzerinde kimlik doğrulama, erişim denetimi, cihazlar arası ilerleme senkronizasyonu ve ödeme/fatura yapılamaz. | Mevcut statik arayüzü koruyarak arka yüze hafif kimlik/ödeme/senkronizasyon API’si (ör. Cloud Run + Firestore + Stripe) eklenebilir. |
| **Gelecek Mobil Uygulama** | **Kısmen** | Mevcut PWA (`sw.js`) çevrimdışı çalışır; ancak App Store/Play Store dağıtımı, bildirimler ve güvenli çevrimdışı abonelik için sarmalayıcı (Capacitor) veya paylaşılan JSON veri sözleşmeli yerel istemci gerekir. | Veri şemalarını (`CASE_SCHEMA`, `REVIEW_SCHEMA`, `learning-history v2`) platformdan bağımsız JSON sözleşmesi olarak sabitle. |
