# Performans ve Teknik Kalite Denetimi (PERFORMANCE-AUDIT)

**Test Koşulları:** Yerel HTTP sunucusu (`127.0.0.1:8784`, önbelleksiz soğuk yükleme, Chromium `1440×900`, `PerformanceObserver` + `performance.memory` + Node `zlib` gzip ölçümü).
**Not:** Bu konteynerde Lighthouse CLI kurulu değildir (`which lighthouse` → yok); bu nedenle tahmini Lighthouse puanı üretilmemiş, yalnızca gerçek ölçülen tarayıcı metrikleri raporlanmıştır.

## 1. Ölçülen Performans Metrikleri

| Modül | LCP (ms) | CLS | DOMContentLoaded (ms) | Load (ms) | Ağ Aktarımı (KB) | İstek Sayısı | JS Heap (MB) | Tekrarlı İstek |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Ana Sayfa (`index.html`)** | `228` | `0.1842` | `418` | `421` | `1259.1` | 41 | `9.54` | 0 |
| **İlk Bakışta Tanı (`blickdiagnosen.html`)** | `100` | `0.0301` | `71` | `121` | `1181.9` | 16 | `9.54` | 0 |
| **Docutis Focus (`#focusModule`)** | `468` | **`1.1929`** | `355` | `487` | `1015.7` | 53 | `9.54` | 0 |
| **Melanom Atlası (`#atlasModule`)** | `204` | **`1.5170`** | `431` | `684` | `2455.9` | 71 | `11.35` | 0 |
| **Dermoskopi Atlası** | — | — | `364` | `444` | `25.4` (önbellekli) | 49 | `9.54` | 0 |
| **Hekim İnceleme Alanı** | — | — | `204` | `213` | **`5851.0`** | 19 | `16.31` | 0 |

## 2. İlk Yükleme Bütçesi (`index.html`, Şablonlar Hariç)
- **Eager Gzip Boyutu:** **`298.3 KB`** (Sınır: `<= 300.0 KB` — **yalnızca 1.7 KB boşluk!**)
- **Eager Ham Boyut:** `1174.4 KB`
- **Eager Script Sayısı:** `25 / 30`
- **Eager Stylesheet Sayısı:** `10 / 10` (**0 boşluk!**)

## 3. Saptanan Performans Bulguları
1. **`BUG-005` (P1) — Yüksek Soğuk Derin Bağlantı CLS (`Focus: 1.19`, `Atlas: 1.52`, `Home: 0.18`):** `#focusModule` veya `#atlasModule` doğrudan açıldığında, tembel yüklenen `academy-modules.css` ve JS modülleri sayfa boyandıktan sonra DOM’u yerleştiriyor ve büyük yerleşim kayması üretiyor. **Çözüm:** Modül kabuklarına sabit `min-height` yer tutucular ve görsel kapsayıcılara `aspect-ratio` ekle.
2. **`BUG-006` (P2) — 1.7 KB İlk Yük Marjı & 10/10 Stylesheet Sınırı:** PR `#314` ve `#316` birleştirildiğinde bütçe sınırının aşılma riski yüksektir. **Çözüm:** `praxis-catalog-data.js` gibi ana sayfada kullanılmayan verileri tembel yüklemeye taşı.
3. **`BUG-011` (P2) — Hekim İnceleme Alanında 5.85 MB Monolitik Yükleme:** `clinician-review-workbench.html`, `case-index.js` + `case-chunks/*.js` yerine tüm `case-data.js` dosyasını yüklediği için ilk açılışta `5.85 MB` indiriyor.
4. **`BUG-014` (P3) — Referanssız 8 Yerelleştirilmiş SVG:** `assets/` altında toplam `728` dosya (`69.42 MB`) bulunuyor; `8` adet `*-schematic.{tr,de}.svg` (`0.02 MB`) kodda hiç çağrılmıyor.

## 4. Service Worker (`sw.js`) ve Önbellekleme
- `tests/sw.test.js` tüm testlerden geçiyor: kalıcı görsel önbelleği (`docutis-sw-media-v1-images`) UI sürümleri arasında korunuyor, veri tasarrufu modunda yalnızca ana sayfa kabuğu önbelleğe alınıyor ve Blickdiagnosen çevrimdışı modda Academy vaka parçalarını yeniden kullanabiliyor.
