# Önerilen Entegrasyon ve Yayın Planı (RECOMMENDED-RELEASE-PLAN)

**Politika:** Bu plan proje sahibi incelemesi ve onayı içindir; hiçbir PR birleştirilmemiş, kapatılmamış veya canlıya alınmamıştır.

## Aşama 1 — Acil Klinik Doğruluk ve Uyumluluk Birleştirmeleri (1–2 Gün)
En düşük çakışma ve en yüksek klinik güvenlik sırasıyla:
1. **PR #317** (`case-d20261224-12` benign vasküler lezyon düzeltmesi) — *Hekim doğrulaması sonrası ilk sırada birleştir.*
2. **PR #315** (saç/tırnak yanlış panel ve kaynak düzeltmesi) — *`index.html` sürüm damgasını güncelle, birleştir.*
3. **PR #314** (doğrulanmış çift lezyon körlük paylaşımı, `lesion-identity.js`) — *`#317` sonrası `focus-app.js`/`general-practice-app.js` rebase et; `tests/first-load-budget.test.js` (`<= 300 KB`) doğrula.*
4. **PR #316** (tüm görsel modüllerde tam lisans/atıf) — *`#314/#315/#317` sonrası rebase et; ilk yük bütçesi aşılırsa `praxis-catalog-data.js` veya ikincil veriyi tembel yüklemeye taşı.*
5. **Eskimiş PR Temizliği:** `#312` zaten `main`'de olduğu için **`#306`, `#310`, `#311`** PR'larını proje sahibi onayıyla kapat.

## Aşama 2 — Açık Beta Öncesi Kalite Kapısı (2–3 Gün)
1. **Performans & CLS (`BUG-005`, `BUG-006`, `BUG-011`):** Focus ve Atlas modül kabuklarına `min-height` iskelet yer tutucu + görsel `aspect-ratio` ekleyerek CLS’yi `< 0.10` seviyesine düşür; `clinician-review-workbench.html` sayfasını `case-chunks/*.js` tembel yükleyicisine geçir.
2. **Erişilebilirlik & Mobil (`BUG-007`, `BUG-008`, `BUG-012`, `BUG-013`):** `< 24px` hedefleri büyüt, `.aca-gallery-btn` düğmelerine EN/TR/DE `aria-label` ekle, 5 CSS dosyasına `prefers-reduced-motion` ve `safe-area-inset` ekle.
3. **Gerçek Donanım Testi:** Fiziksel iPhone Safari, Android Chrome ve VoiceOver/NVDA üzerinde Focus, Atlas ve *İlk Bakışta Tanı* akışlarını doğrula.
4. **Sonuç:** Bu aşama tamamlandığında **Ücretsiz Açık Beta (Public Beta)** için hazırdır.

## Aşama 3 — Araştırma Dallarının Güvenli Entegrasyonu (1–2 Hafta)
1. **`research/commercial-licensing-audit-v1`:** `license-validator.js`'yi CI kapısı olarak ekle.
2. **`research/personal-learning-engine-v01`:** Kendi `lesion-links.js` ve `case-catalogue.js` kopyalarını kaldırıp tek kaynak olan `lesion-identity.js`, `case-index.js` ve `learning-history.js` v2 üzerine oturtarak entegre et.
3. **`research/differential-trainer-v01`:** Aynı tek-kaynak kuralıyla (`lesion-identity.js`, `clinician-review-policy.js`, ortak `i18n`) entegre et.
4. **`content/blickdiagnosen-general-dermatology-phase23`:** Vendored `image-viewer.js`'yi hariç tutarak yalnızca hekim onaylı yeni vakaları `case-chunks/` hattına al.

## Aşama 4 — Ücretli Abonelik Ürünü Ön Koşulları (Orta Vade)
1. Çekirdek vaka/Atlas/pilot içeriklerinde bağımsız hekim inceleme onaylarının `review-data.js` üzerinden kaydedilmesi.
2. Ticari lisans doğrulayıcının tüm medya varlıklarında 0 hata vermesi.
3. Kimlik doğrulama, cihazlar arası ilerleme senkronizasyonu, ödeme/abonelik altyapısı ve yasal GDPR/KVKK/tıbbi feragat incelemesinin tamamlanması.
