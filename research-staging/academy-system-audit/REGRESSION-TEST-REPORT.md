# Otomatik Regresyon Test Raporu (REGRESSION-TEST-REPORT)

**Test Tarihi:** 26 Aralık 2026
**Test Edilen Commit:** `origin/main` @ `6f6fc48` (`research/academy-system-audit-v24` izole çalışma ağacı)

## 1. Mevcut Depo Test Paketi Sonuçları
- **Komut:** `CI=true node --test tests/*.test.js`
- **Sonuç:** **717 / 717 BAŞARILI** (`0` başarısız, `0` atlanan, süre: `75.2 sn`)
- **Kapsam:** Tüm veri doğrulamaları, dil sızıntı taramaları (EN/TR/DE), ilk yük bütçesi, oyunlaştırma yasağı, Service Worker çevrimdışı davranış, Blickdiagnosen, Focus, Atlas, İnteraktif Dermoskopi Atlası, İşaretleme ve Hekim İnceleme Çalışma Alanları, Senaryo A–F yolculukları.

## 2. Yeni İzole Bağımsız Regresyon Test Paketi (Faz 2.4)
- **Konum:** `research-staging/academy-system-audit/tests/independent-regression.test.js` (üretim testlerinden tamamen izole, gelecek entegrasyonlardan sonra yeniden çalıştırılabilir).
- **Komut:** `CI=true node --test research-staging/academy-system-audit/tests/independent-regression.test.js`
- **Sonuç:** **3 / 3 BAŞARILI** (`0` başarısız, `0` atlanan, süre: `5.6 sn`)
- **Doğrulanan Senaryolar:**
  1. `learning-history.js` v2: eski `localStorage` göçü, ipucu (`hint`) vs yanıt maruziyeti (`answer`) ayrımı, bozuk JSON karşısında güvenli kapanma (`rawNotOverwritten`).
  2. Çift lezyon körlük probu: `case-g26-01` / `case-b20261202-12` çiftinin PR #314 öncesi bağımsız sayıldığını belgeler; PR #314 birleştirildiğinde otomatik olarak `blind === false` bekler.
  3. Gerçek Chromium tarayıcı regresyonu: Türkçe *İlk Bakışta Tanı* başlığı, `390px` ve `320px` mobil taşma (`<= 2px`), yanıt öncesi başlık sızıntısı önleme, filtresiz/kırıksız tıbbi görseller ve TR/DE/EN dil değişiminde `docutis-learning-v2` olay değişmezliği.

## 3. Canlı Çoklu Tarayıcı Denetim Betiği
- **Konum:** `research-staging/academy-system-audit/scripts/live-system-audit.py`
- **Çıktı Verisi:** `research-staging/academy-system-audit/data/live-audit-results.json`
- **Kapsam:** 15 modül (konsol/sayfa/404/görsel), 120 Chromium/WebKit/Firefox görünüm matrisi, LCP/CLS/Heap/Transfer ölçümleri ve WCAG 2.2 AA DOM kontrolleri.
