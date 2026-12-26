# Mobil ve Duyarlı Tasarım Denetimi (MOBILE-UX-AUDIT)

**Test Ortamı:** Playwright **Chromium (`chromium-1255`)**, **WebKit (`webkit-2388`)**, **Firefox (`firefox-1572`)** — toplam **120** görünüm kontrolü.
**Önemli Sınırlama:** WebKit emülasyonu gerçek fiziksel iPhone Safari testi yerine geçmez; iOS klavye açılması, Dynamic Island, gerçek dokunmatik pinch-zoom ve Safari 100dvh davranışı fiziksel cihazda ayrıca doğrulanmalıdır.

## 1. Test Edilen Ekran Genişlikleri ve Yatay Taşma Sonuçları

| Tarayıcı | Test Edilen Genişlikler (px) | Ekran Sayısı | Kontrol Sayısı | Maks. Yatay Taşma |
| --- | --- | ---: | ---: | ---: |
| **Chromium** | `320`, `360`, `375`, `390`, `393`, `430`, `844×390` (yatay), `768`, `1024`, `1440` | 6 | 60 | **0 px** |
| **WebKit (iOS emülasyonu)** | `320`, `390`, `844×390` (yatay), `768`, `1440` | 6 | 30 | **0 px** |
| **Firefox** | `320`, `390`, `844×390` (yatay), `768`, `1440` | 6 | 30 | **0 px** |

- Uzun Almanca tıbbi terimler (`320px` ve `393px` DE modunda), koyu tema (`375px`, `390px`, `430px`, `768px`, `1024px`) ve yatay (`844×390`) yönelimde **hiçbir ekranda yatay taşma veya metin kırpılması oluşmadı**.

## 2. Saptanan Mobil UX Bulguları

### `BUG-007` (P2) — Dokunma Hedefi Boyutları (`< 24px` ve `< 44px`)
- **Ölçüm:** Görünür etkileşimli öğelerde `< 24px` (WCAG 2.2 AA 2.5.8 alt sınırı): Ana Sayfa `7`, Focus `11`, Melanom Atlas `11`, BCC Atlas `21`, Quiz `14`, Eğitim `14`, Hekim İnceleme `17`. iOS HIG `44×44px` altında kalan öğe sayısı ekran başına `3–38` arasında değişiyor (çoğunlukla satır içi alt bilgi bağlantıları, kompakt içindekiler hapları ve görsel inceleyici araç düğmeleri).
- **Öneri:** Mobilde (`@media (pointer: coarse)`) tüm araç düğmeleri ve gezinme haplarını en az `44×44px`, satır içi bağlantıları satır yüksekliğiyle birlikte en az `24px` yüksekliğe çıkar.

### `BUG-013` (P3) — iPhone Safe-Area Eksikliği (Bağımsız Sayfalar)
- **Kanıt:** `env(safe-area-inset-*)` yalnızca `style.css` (4), `studio.css` (3) ve `academy.css` (5) içinde kullanılıyor.
- **Eksik Dosyalar:** `blick.css`, `academy-modules.css`, `annotation-workbench.css`, `clinician-review.css`.
- **Öneri:** Özellikle `blickdiagnosen.html` ve tam ekran görsel inceleyici diyaloglarında `padding-bottom: max(12px, env(safe-area-inset-bottom))` ekle.

## 3. Yakınlaştırma, Kaydırma ve Tek Elle Kullanım Değerlendirmesi
- `image-viewer.js` %100 ölçekte `touch-action: pan-y` kullanarak mobil dikey kaydırmayı kilitlemez; yakınlaştırıldığında iki parmak pinch-zoom ve kaydırmayı etkinleştirir.
- Focus geri bildirim keşfedilebilirliği ve `İlk Bakışta Tanı` (Blickdiagnosen) akışı tek elle başparmak kullanımına uygundur.
