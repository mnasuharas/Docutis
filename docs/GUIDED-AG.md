# Antigravity görevi — Mobil kullanım ve erişilebilirlik

mnasuharas/Docutis deposunda guided.html içeren güncel main sürümünden qa/guided-mobile dalını aç. Ana dalı ve üretim dosyalarını değiştirme. Yalnızca docs/qa/guided-mobile.md ve tests/guided-mobile.test.js üzerinde çalış. Diğer ajanlar veri ve eğitim içeriğini inceliyor.

1. Ana sayfadaki bağlantı ve modül menüsünden Rehberli Dermatoskopi'ye ulaş. Türkçe, İngilizce ve Almancada açık ve koyu temayı, 320, 390, 768 ve 1440 piksel genişlikleri dene. Varsa gerçek iOS Safari kullan. Emülatörü açıkça belirt.
2. On vaka için genel bakış, yapılar, tanı ve çözüm akışını tamamla. Klinik fotoğraf ile dermatoskopi geçişi, tam ekran, iki parmakla yakınlaştırma, geri dönüş, sayfa kaydırma, işaret koyma ve silme, klavye erişimi, odak görünürlüğü ve ekran okuyucu etiketlerini kontrol et.
3. İki şema alıştırmasının her birini tamamla. Uzun Almanca metinlerin taşmasını, alt düğmelerin içeriği kapatmasını, cevap öncesi tanı sızıntısını ve renk dışında geri bildirim bulunmasını denetle.
4. Her hata için vaka kodu, ortam, adımlar, beklenen ve görülen davranış ile önem derecesi yaz. Yeniden dağıtılabilir olmayan görsel veya kullanıcı verisi ekleme. Çalıştıramadığın testi geçti sayma. Mevcut bağımlılıksız test altyapısına uygun regresyon kontrolleri ekle.
5. CI=true node --test tests/*.test.js çalıştır. Tek PR aç, birleştirme. Bulguları ve PR bağlantısını bildir.
