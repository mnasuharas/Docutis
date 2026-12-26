# Gelecek Entegrasyon Uyumluluk Değerlendirmesi (INTEGRATION-COMPATIBILITY)

**İncelenen Araştırma/İçerik Dalları (salt-okunur, değiştirilmedi):**
1. `research/personal-learning-engine-v01` (96 dosya, `main`'den 1 geri / 25 ileri)
2. `research/differential-trainer-v01` (113 dosya, `main`'den 0 geri / 6 ileri)
3. `content/blickdiagnosen-general-dermatology-phase23` (50 dosya, `main`'den 24 geri / 7 ileri)
4. `research/commercial-licensing-audit-v1` (37 dosya, `main`'den 0 geri / 1 ileri)

## 1. Çakışan Uygulamalar ve Tek Doğru Kaynak (Single Source of Truth) Önerisi

| Ortak Sorumluluk | Mevcut Çakışma / Çoğaltma | Önerilen Tek Doğru Kaynak (SSOT) |
| --- | --- | --- |
| **Lezyon Kimliği (`lesionId`)** | **3 ayrı kopya:** PR `#314` (`lesion-identity.js`), PLE (`data/lesion-links.js`), Differential Trainer (`data/lesions.js`). | **PR #314 `lesion-identity.js`** tek üretim kaynağı olmalı; PLE ve DiffTrainer bu dosyayı tüketmeli. |
| **Öğrenme Olayları & Depolama** | `main`: `docutis-learning-v2` + 19 eski anahtar; PLE: `docutis-research-learning-v01`; DiffTrainer: `docutis-learning-v2` + `docutis-ddx-trainer-review-v1`. | **`learning-history.js` (`docutis-learning-v2`)** olay defteri tek kaynak kalmalı; PLE zamanlayıcı/analitik durumu ayrı türetilmiş anahtarda tutulmalı ve `docutis-learning-v2`'den okumalı. |
| **Vaka Kimlikleri & Katalog** | `main`: `case-index.js` + `case-chunks/*.js`; PLE: `data/case-catalogue.js`; DiffTrainer: `data/cases.js`. | Üretimde **`case-index.js` + `case-chunks/*.js`** tek kaynak kalmalı; statik kopyalar birleştirilmemeli. |
| **Görsel İnceleyici** | `content/blickdiagnosen-general-dermatology-phase23`, `dashboard/vendor/image-viewer.js` (777 satır) kopyası barındırıyor. | Kök dizindeki **`image-viewer.js`** (`DOCUTIS_LOAD_VIEWER`); vendored kopya üretim birleştirmesinde atılmalı. |
| **Hekim İnceleme Politikası** | `main`: `clinician-review-policy.js` (`docutis-human-clinical-review-v1`); DiffTrainer: `review-core.js` (`docutis-ddx-trainer-review-v1`). | **`clinician-review-policy.js` + `REVIEW_SCHEMA.md`** tek insan inceleme politikası olmalı. |
| **Çeviri Sistemi (EN/TR/DE)** | `main`: `locale.js`, `german-locale.js`, `differential-locale.js`; PLE & DiffTrainer: ayrı `i18n/{en,tr,de}.js` dosyaları. | Ortak tanı ve UI terimleri merkezi sözlükten okunmalı; modüle özgü metinler tembel yüklenen modül dosyasında kalmalı. |
| **Görsel Lisans & Uyumluluk** | PR `#315/#316` + `commercial-licensing-audit-v1` (`license-validator.js` + `policy.json`). | `license-validator.js` CI doğrulama iş akışına (`.github/workflows/validate.yml`) kapı olarak eklenmeli. |

## 2. Dal Bazında Entegrasyon Hazırlık Özeti
- **`research/commercial-licensing-audit-v1`:** En düşük çakışma riski; bağımsız CI doğrulayıcı olarak PR #315/#316 sonrası doğrudan entegre edilebilir.
- **`research/personal-learning-engine-v01`:** Zengin test/göç paketi var; birleştirmeden önce `lesion-links.js` → `lesion-identity.js` ve `case-catalogue.js` → `case-index.js` adaptör dönüşümü zorunlu.
- **`research/differential-trainer-v01`:** `docutis-learning-v2` uyumlu; ancak `data/lesions.js`, `data/cases.js` ve `review-core.js` üretim tek kaynaklarına bağlanmalı.
- **`content/blickdiagnosen-general-dermatology-phase23`:** `main`'in 24 commit gerisinde; yalnızca hekim onaylı yeni vaka kayıtları `case-data.js`/`case-chunks/` boru hattından geçirilerek alınmalı, vendored `image-viewer.js` alınmamalı.
