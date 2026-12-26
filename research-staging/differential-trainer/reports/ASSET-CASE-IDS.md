# Görüntü ve olgu kimlikleri

> DRAFT — CLINICIAN REVIEW REQUIRED (Taslak – klinisyen incelemesi gerekli)

`scripts/build-release-reports.js` ile üretildi. Kimlikler merkezi görüntü kaydından alındı: `image-registry.json`, dal `fix/commercial-image-compliance-v2-3-registry`, commit af3a4bf (salt okunur, henüz `main` dalında değil). Dosya yolu, SHA-256, atıf ve kaynak `ASSET-CASE-IDS.csv` içinde.

- 85 görüntü, 85 olgu, 48 karşılaştırma. Tümü merkezi kayıtta bulundu.
- SHA-256 değeri kayıtla aynı olan: 85/85.
- Bekletme listesindeki (`image-quarantine.js`, dal `fix/commercial-image-compliance-v2-5-quarantine`, commit 2373eaa) hiçbir görüntü bu modülde kullanılmıyor.
- **Bu modül hiçbir görüntü için ticari kullanım onayı vermez.** Merkezi kayıtta 85 görüntünün tümünde mahremiyet incelemesi “pending” durumunda.
- Lisans yazımı kayıttan farklı olan 2 görüntü: DCA-0256 (case-g21-08; ddx-011); DCA-0350 (case-b20261203-01; ddx-018, ddx-036). Üretim verisi “CC BY 4.0” diyor, merkezi kayıt sürümün kaynakta belirtilmediğini not ediyor. Modül üretim verisini aynen gösterir; düzeltme üretim kaydında yapılmalı.
- Kaydın kopya grubu verdiği görüntü: DCA-0225 (case-bcc-nodular-dermoscopy, dup-e8687283). Aynı gruptaki diğer dosya bu modülde kullanılmıyor.

Engellenen görüntünün karşılaştırmadan çıkarılması için öneri: `INTEGRATION-PROPOSAL.md`, “Image rights”.

| Asset ID | Olgu | Karşılaştırmalar | Lisans (modül) | Lisans (merkezi kayıt) | Lisans durumu | Onam bilgisi (kaynakta) |
|---|---|---|---|---|---|---|
| DCA-0056 | case-x20261203-01 | ddx-014 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0060 | case-x20261203-03 | ddx-024 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0062 | case-x20261203-04 | ddx-024 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0064 | case-x20261203-05 | ddx-022 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0066 | case-x20261203-06 | ddx-014, ddx-032 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0072 | case-x20261203-09 | ddx-012, ddx-022 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0076 | case-t20261203-01 | ddx-030 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0084 | case-t20261203-05 | ddx-030 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0086 | case-s20261204-01 | ddx-005 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0088 | case-s20261204-02 | ddx-005 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0094 | case-s20261204-05 | ddx-031 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0096 | case-s20261204-06 | ddx-031 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0097 | case-d20261224-01 | ddx-037 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0098 | case-d20261224-02 | ddx-037 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0099 | case-d20261224-03 | ddx-038 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0100 | case-d20261224-04 | ddx-038 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0103 | case-d20261224-07 | ddx-039 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0105 | case-d20261224-08 | ddx-039 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0107 | case-d20261224-09 | ddx-016, ddx-045 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0108 | case-d20261224-10 | ddx-016 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0114 | case-d20261224-13 | ddx-004 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0116 | case-d20261224-14 | ddx-004, ddx-028 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0118 | case-d20261224-15 | ddx-040 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0119 | case-d20261224-16 | ddx-040 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0121 | case-d20261224-17 | ddx-029 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0123 | case-d20261224-18 | ddx-029 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0124 | case-d20261224-19 | ddx-041 | CC BY 4.0 | CC BY 4.0 | allowed | study-consent |
| DCA-0125 | case-d20261224-20 | ddx-041 | CC BY 4.0 | CC BY 4.0 | allowed | study-consent |
| DCA-0126 | case-d20261224-21 | ddx-042 | CC BY 4.0 | CC BY 4.0 | allowed | study-consent |
| DCA-0127 | case-d20261224-22 | ddx-042 | CC BY 4.0 | CC BY 4.0 | allowed | study-consent |
| DCA-0128 | case-d20261224-23 | ddx-043 | CC BY 4.0 | CC BY 4.0 | allowed | study-consent |
| DCA-0129 | case-d20261224-24 | ddx-043 | CC BY 4.0 | CC BY 4.0 | allowed | study-consent |
| DCA-0134 | case-d20261224-27 | ddx-025 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0136 | case-d20261224-28 | ddx-025 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0153 | case-m20261224-17 | ddx-002 | CC0 1.0 | CC0 1.0 | allowed | study-consent |
| DCA-0154 | case-m20261224-18 | ddx-002 | CC0 1.0 | CC0 1.0 | allowed | study-consent |
| DCA-0155 | case-m20261224-19 | ddx-026 | CC0 1.0 | CC0 1.0 | allowed | study-consent |
| DCA-0156 | case-m20261224-20 | ddx-026 | CC0 1.0 | CC0 1.0 | allowed | study-consent |
| DCA-0157 | case-m20261224-21 | ddx-009 | CC0 1.0 | CC0 1.0 | allowed | study-consent |
| DCA-0158 | case-m20261224-22 | ddx-009 | CC0 1.0 | CC0 1.0 | allowed | study-consent |
| DCA-0159 | case-m20261224-23 | ddx-027 | CC0 1.0 | CC0 1.0 | allowed | study-consent |
| DCA-0160 | case-m20261224-24 | ddx-027 | CC0 1.0 | CC0 1.0 | allowed | study-consent |
| DCA-0163 | case-i20261224-02 | ddx-047 | CC BY 4.0 | CC BY 4.0 | allowed | publication-consent |
| DCA-0210 | case-p20261225-02 | ddx-028, ddx-044 | CC BY 4.0 | CC BY 4.0 | allowed | image-publication-consent |
| DCA-0222 | case-p20261225-13 | ddx-048 | CC BY 4.0 | CC BY 4.0 | allowed | image-publication-consent |
| DCA-0225 | case-bcc-nodular-dermoscopy | ddx-011 | CC BY 4.0 | CC BY 4.0 | allowed | not-found |
| DCA-0247 | case-g18-16 | ddx-013 | Public domain | Public domain | allowed | not-found |
| DCA-0256 | case-g21-08 | ddx-011 | CC BY 4.0 | CC BY | version-unclear | not-found |
| DCA-0263 | case-g25-01 | ddx-001 | CC BY 4.0 | CC BY 4.0 | allowed | publication-consent |
| DCA-0265 | case-g25-02 | ddx-001 | CC BY 4.0 | CC BY 4.0 | allowed | publication-consent |
| DCA-0267 | case-g25-03 | ddx-012 | CC BY 4.0 | CC BY 4.0 | allowed | publication-consent |
| DCA-0271 | case-g25-05 | ddx-007, ddx-008 | CC BY 4.0 | CC BY 4.0 | allowed | study-consent |
| DCA-0273 | case-g25-06 | ddx-007 | CC BY 4.0 | CC BY 4.0 | allowed | study-consent |
| DCA-0275 | case-g26-01 | ddx-033, ddx-035 | CC BY 4.0 | CC BY 4.0 | allowed | study-consent |
| DCA-0277 | case-g26-02 | ddx-019, ddx-033 | CC BY 4.0 | CC BY 4.0 | allowed | study-consent |
| DCA-0279 | case-g26-03 | ddx-019 | CC BY 4.0 | CC BY 4.0 | allowed | study-consent |
| DCA-0281 | case-g26-04 | ddx-035 | CC BY 4.0 | CC BY 4.0 | allowed | obtained-or-waived |
| DCA-0287 | case-g26-07 | ddx-017 | CC BY 4.0 | CC BY 4.0 | allowed | publication-consent |
| DCA-0289 | case-g27-01 | ddx-034 | CC BY 4.0 | CC BY 4.0 | allowed | image-publication-consent |
| DCA-0293 | case-g27-03 | ddx-034 | CC BY 4.0 | CC BY 4.0 | allowed | publication-consent |
| DCA-0297 | case-g27-05 | ddx-018 | CC BY 4.0 | CC BY 4.0 | allowed | publication-consent |
| DCA-0299 | case-g27-06 | ddx-017 | CC BY 4.0 | CC BY 4.0 | allowed | not-found |
| DCA-0302 | case-g30-01 | ddx-008, ddx-046 | CC BY 4.0 | CC BY 4.0 | allowed | study-consent |
| DCA-0308 | case-g32-01 | ddx-047 | CC BY 4.0 | CC BY 4.0 | allowed | publication-consent |
| DCA-0316 | case-b20261202-02 | ddx-046 | CC BY 4.0 | CC BY 4.0 | allowed | publication-consent |
| DCA-0318 | case-b20261202-03 | ddx-048 | CC BY 4.0 | CC BY 4.0 | allowed | publication-consent |
| DCA-0328 | case-b20261202-08 | ddx-045 | CC BY 4.0 | CC BY 4.0 | allowed | obtained-or-waived |
| DCA-0346 | case-b20261202-17 | ddx-036 | CC BY 4.0 | CC BY 4.0 | allowed | image-publication-consent |
| DCA-0350 | case-b20261203-01 | ddx-018, ddx-036 | CC BY 4.0 | CC BY | version-unclear | publication-consent |
| DCA-0352 | case-b20261203-02 | ddx-020 | CC BY 4.0 | CC BY 4.0 | allowed | image-publication-consent |
| DCA-0354 | case-b20261203-03 | ddx-020 | CC BY 4.0 | CC BY 4.0 | allowed | image-publication-consent |
| DCA-0362 | case-b20261203-07 | ddx-006 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0364 | case-b20261203-08 | ddx-023 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0366 | case-b20261203-09 | ddx-006, ddx-044 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0368 | case-b20261203-10 | ddx-003 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0370 | case-b20261203-11 | ddx-023 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0372 | case-b20261203-12 | ddx-003 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0376 | case-b20261203-14 | ddx-010 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0377 | case-b20261203-15 | ddx-013 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0380 | case-b20261203-16 | ddx-015 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0382 | case-b20261203-17 | ddx-021 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0384 | case-b20261203-18 | ddx-021 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0386 | case-b20261203-19 | ddx-015 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0388 | case-b20261203-20 | ddx-032 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
| DCA-0392 | case-b20261203-22 | ddx-010 | CC BY 4.0 | CC BY 4.0 | allowed | consent-waived |
