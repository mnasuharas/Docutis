# Açık ve Yakın Dönem PR Değerlendirmesi (OPEN-PR-ASSESSMENT)

**Denetim Tarihi:** 26 Aralık 2026 (`origin/main` @ `6f6fc48`)
**Politika:** Hiçbir PR birleştirilmemiş veya kapatılmamıştır; yalnızca bağımsız sınıflandırma ve risk analizi sunulmaktadır.

## 1. PR Değerlendirme Matrisi

| PR | Başlık / Dal | Mevcut Durum | `main`'de Var mı? | Kalan Benzersiz İşlev | Çakışma / Bağımlılık | Regresyon Riski | Sınıflandırma | Önerilen Eylem |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **#306** | Phase 2.2 (PR A): 6 Flagship Atlas & Contrastive (`feature/docutis-academy-phase2-2-a`) | OPEN (CLEAN) | **Evet (`#312`)** | Yok | Eski taban (`phase2-1`) | Düşük (gereksiz tekrar) | **SUPERSEDED** | Proje sahibi onayıyla kapat |
| **#310** | Phase 2.2 (PR B): Dermoscopy Atlas & Annotations (`feature/docutis-academy-phase2-2-b`) | OPEN (CLEAN) | **Evet (`#312`)** | Yok | Eski taban (`phase2-2-a`) | Düşük (gereksiz tekrar) | **SUPERSEDED** | Proje sahibi onayıyla kapat |
| **#311** | Phase 2.2 (PR C): Pilot, Review WB & Docs (`feature/docutis-academy-phase2-2-c`) | OPEN (CLEAN) | **Evet (`#312`)** | Yok | Eski taban (`phase2-2-b`) | Düşük (gereksiz tekrar) | **SUPERSEDED** | Proje sahibi onayıyla kapat |
| **#312** | Phase 2.2.1 Unified Release Candidate (`integration/docutis-academy-phase2-2-1`) | **MERGED** (`b7ef312`) | Evet | — | — | — | **KEEP (MERGED)** | Canlıda doğrulandı |
| **#313** | Localize Blickdiagnosen as İlk Bakışta Tanı in TR (`codex/blick-tr-label-20261226`) | **MERGED** (`6f6fc48`) | Evet | — | — | — | **KEEP (MERGED)** | Canlıda doğrulandı |
| **#314** | Share blind-assessment state across verified duplicate lesions (`fix/duplicate-lesion-blind-integrity`) | OPEN (`CLEAN`, CI `SUCCESS`) | **Hayır** | `lesion-identity.js` (çift lezyon körlük paylaşımı, `case-g26-01`/`b20261202-12`, `g26-02`/`b20261202-13`) | `index.html`, `atlas-app.js`, `focus-app.js`, `general-practice-app.js` (`#316`/`#317` ile ortak!) | Orta (ilk yük bütçesi `298.3/300 KB` sınırı!) | **MERGE AFTER REVIEW** | `#317` ve `#315` sonrası birleştir; bütçe testini yeniden doğrula |
| **#315** | Fix wrong panels and source data in hair and nail cases (`fix/commercial-image-compliance-v2-1-clinical`) | OPEN (`CLEAN`, CI `SUCCESS`) | **Hayır** | `hn-hair-03/04` doğru klinik paneller + `THIRD_PARTY_LICENSES.md` | `index.html` (`#314`/`#316` ile ortak) | Düşük (izole saç/tırnak verisi) | **MERGE AFTER REVIEW** | `#317` sonrası 2. sırada birleştir |
| **#316** | Show complete image credits in every image module (`fix/commercial-image-compliance-v2-2-credits`) | OPEN (`CLEAN`, CI `SUCCESS`) | **Hayır** | 20 dosyada tam görsel lisans/atıf gösterimi + `tests/image-credits.test.js` | `index.html`, `atlas-app.js`, `general-practice-app.js` (`#314`/`#315`/`#317` ile ortak!) | Orta-Yüksek (20 dosya + ilk yük bütçesi riski) | **MERGE AFTER REVIEW** | `#317`, `#315`, `#314` sonrası rebase + tam CI/bütçe testiyle birleştir |
| **#317** | *(Yeni keşfedilen PR)* Correct `case-d20261224-12` to a benign vascular lesion (`claude/practical-clarke-xljxfk`) | OPEN (`CLEAN`, CI `SUCCESS`) | **Hayır** | Hatalı vaka sınıflandırmasının benign vasküler lezyon olarak düzeltilmesi + review-status parmak izi güncellemesi | `focus-app.js`, `general-practice-app.js`, `review-status.json` | Orta (klinik tanı değişikliği; hekim doğrulaması şart) | **MERGE AFTER REVIEW** | **1. öncelik (P0 klinik doğruluk):** Hekim onayıyla ilk sırada birleştir |

## 2. Çakışma Haritası (Aktif PR’lar `#314–#317`)
- **`index.html`:** `#314`, `#315`, `#316` tarafından ortak düzenleniyor (sürüm damgaları ve script etiketleri).
- **`focus-app.js`:** `#314` ve `#317` tarafından ortak düzenleniyor.
- **`general-practice-app.js`:** `#314`, `#316` ve `#317` tarafından ortak düzenleniyor.
- **`atlas-app.js`:** `#314` ve `#316` tarafından ortak düzenleniyor.
- **Kritik Uyarı:** İlk yük gzip boyutu `298.3 / 300.0 KB` olduğundan `#314` ve `#316` ardışık birleştirildiğinde `tests/first-load-budget.test.js` mutlaka kontrol edilmeli; aşım olursa `lesion-identity.js` veya ikincil veriler tembel yüklemeye alınmalıdır.
