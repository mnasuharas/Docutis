# Docutis Academy 2.2.1 · 26 Aralık 2026

Kullanıcı isteğiyle duraklatıldı. Yeni talimat gelene kadar bekle. Bu bir ara kayıttır. Yayın veya klinik onay verilmedi.

## Kaydedilen durum

- Dal `integration/docutis-academy-phase2-2-1`. Bu belgenin bir önceki commit’indeki kaynak ağacı `56869c85285acb69e234d9d1eb531d8e1bf5eac3`.
- GitHub ana dalı `d562b2599358a6407ecf1292953e30b1d3cad42d` ve #311 ucu `0c11a50b784c8a7920a92551e01a656d29f07068`, `c462d1a501bacd7879f36d5b7acf675611333d42` kaydında birleştirildi. #305 → #306 → #310 → #311 zinciri tek kez alındı. #307–309 ana daldaydı. index.html ve praxis.html içinde menü ve görüntüleyici, sw.js içinde eski fotoğraf önbelleği korundu.
- `ffa532cb59f52cfa2046bdcf027c61aebf21e328` ile v2 öğrenme geçmişi, ipuçları ve gerçek yanıt gösterimleri ayrıldı. Sonraki kayıtlarda anotasyon araçları, Blickdiagnosen oturum dönüşü, üç dilli pilot ve yerel hekim incelemesi bulunuyor.
- Kontrol edilen beş canlı dosya ana dal ile eşleşti. Entegrasyon için PR açılmadı. Eski PR’lar değiştirilmedi. Yeni vaka, onay veya yayımlanmış işaretleme yok.

## Testlerin kesildiği nokta

Ana dalda 685 testten 683’ü geçti. Almanca mobil dil testinde hata, EN/TR taramasında zaman aşımı oldu. Entegrasyonda bu iki hedefli test geçti. Öğrenme geçmişi 5/5, ilk yük bütçesi 9/9, Blick ve servis çalışanı birim testleri 17/17 geçti. Anotasyon çalışmasında hedefli 10 test geçti. Ara sonuçlar son ağacın tamamını doğrulamaz. Birleşik test koşusu ve tarayıcı matrisi kullanıcı talebiyle durduruldu.

## Devam izni geldiğinde

1. GitHub dal ucundan devam et. main ve açık PR’ları yeniden karşılaştır. Kümülatif değişiklikleri tekrar uygulama.
2. Hekim incelemesinde son çevirileri, koyu temayı, dışa aktarımı ve REVIEW_SCHEMA.md belgesini kontrol et. Focus alternatif tanı ve patern eşlemelerini, pilotu ve klinik inceleme listesini tamamla. Taslaklar klinik onay bekliyor.
3. Node 24 ile Validate iş akışını, tüm doğrulayıcıları ve CI=true node --test tests/*.test.js komutunu yeniden çalıştır. Yeni Blick dönüş senaryosu, çevrimdışı geçişler, tüm ekran genişlikleri, diller, temalar ve erişilebilirlik kontrolü eksik. Fiziksel cihaz doğrulaması yapılmadı.
4. Merkezi belgeleri ve yol haritasını güncelle. Önizlemeyi, masaüstü ve mobil görüntüleri, Türkçe raporu hazırla. PDF başlıklarında Türkçe İ glifi olan yazı tipi kullan. Tek entegrasyon PR’ı oluştur. Ana dala birleştirme, canlıya alma ve eski PR’ları kapatma yetkisi yok.

## Devir Sonrası Tamamlanan Çalışmalar (26 Aralık 2026)

- **Başlangıç noktası doğrulandı:** `integration/docutis-academy-phase2-2-1` (`29f3dbf`, `origin/main` `d562b25` karşısında 17 commit önde, 0 geride).
- **Tam temel test koşusunda bulunan 3 gerçek hata düzeltildi (`47df9f6`):**
  1. `studio.js`: VM sandbox uyumluluğu için `window.location.search` + `URLSearchParams` koruması (`tests/studio.test.js` 11/11 geçti).
  2. `contrastive-app.js`: Oyunlaştırma dışı kurala takılan tekil dermoskopik ifade `"a white line"` olarak güncellendi (`tests/no-gamification.test.js` 3/3 geçti).
  3. `tests/annotation-workbench.test.js`: Başsız tarayıcı varsayılan boyut farklılığından etkilenmemesi için deterministik `1280×900` başlangıç görünüm alanı eklendi (`2/2` geçti).
- **Uçtan uca regresyon testleri eklendi (`6318f8f`):** `tests/phase221-journeys.test.js` ile Senaryo A–F (Blickdiagnosen ↔ Focus dönüşü, Atlas hastalığa özel kuyruk izolasyonu, Dermoskopi Atlası, Karşılaştırmalı Öğrenim, Sınav modu yenileme/gizlilik) ve `scripts/validate-local-review.js` geçerli/geçersiz test fikstürleri doğrulandı.
- **Merkezi belgeler güncellendi:** `DEVELOPMENT_ROADMAP.md`, `PROJECT_STATUS.md`, `REVIEW_SCHEMA.md`, `DOCUTIS_MASTER_PLAN.md`, `DECISION_LOG.md`, `CHANGELOG.md`.
- **Klinik onay ve yayın politikası korundu:** Hiçbir klinik inceleme durumu yükseltilmedi, `review-status.json` değiştirilmedi, `main` dalına birleştirme veya canlı yayın yapılmadı.
