# Faz 2 · Test ve erişilebilirlik raporu

26 Aralık 2026 · Node 24.24.0 · Linux, Chromium Headless 141 · temel sürüm 01c1ae4. Sonuçlar eğitim yazılımının davranışını kapsar. Klinik geçerlilik ve WCAG 2.2 AA uygunluk belgesi anlamına gelmez.

## Depo

| Kontrol | Sonuç |
|---|---|
| İlk çalıştırma, CI=true node --test --test-concurrency=3 tests/*.test.js | 679 testten 677 geçti, 1 başarısız, 1 zaman aşımı nedeniyle iptal, 0 atlandı |
| tests/de-ui-chrome.test.js | İlk turda TR yerine DE göründü. Tekrar denemelerinde medya bölümünde İngilizce metinler veya eksik .media-section bulundu. Son ayrı çalıştırma başarısız. |
| tests/en-tr-german-ui.test.js | Kaynak dosya kontrolü geçti. Tarayıcı taraması 180 saniyede tamamlanmadı. Ayrı denemede de zaman aşımı oldu. Süreç dış sınırda durduruldu. |
| Diğer dosyaların ayrı kontrolü | 676/676 geçti. İlk yük bütçesi testi dahil. |
| Vaka, patern, eşleşme, klinik inceleme, yönetişim, otomatik sayılar, Academy inceleme sayfası | scripts/case.js, pattern.js, paired-modality.js, clinical-review.js --validate, review-governance.js, project-docs.js --check ve academy-review.js --check geçti |
| Üretim kopyası | 390 ve 1280 px. Melanositik kategori, melanoma araması, karttan Enter ile ayrıntıya geçiş ve PubMed bağlantısının varlığı doğrulandı. Dış adreslerin tümü ziyaret edilmedi. |

İki sorun da prototipten önce görüldü. Bu ortamda sistem Chromium başlatıcısının çalıştırılabilir dosyası yoktu. Tam Chrome 143 süreç kısıtlaması nedeniyle başlamadı. Sonuçlar çalışabilen Chromium 141 kabuğundan alındı. Üretim testi ve zaman sınırları değiştirilmedi. Sorunların kesin nedeni belirlenmedi. Entegrasyondan önce temiz CI'da yeniden çalıştırıp dil yükleme sırası ve medya bölümünün ne zaman hazır olduğunu inceleyin.

## Prototip

- **2/2 yeni test geçti.** Depo kökünde `node --test prototypes/academy-phase2/phase2.test.cjs` ile yürütülür. Görsel hakları, dosya yolu, alt metin, aynı lezyon, tek modalite, bağımsız ölçek, büyüteç, tam ekran, yanlış ve doğru yanıt, kayıt, işaretleme boş durumu, Atlas, patern, ilgili vaka, eksik bölüm, geri ve yenileme denendi.
- **54 görünüm birleşimi geçti.** 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 CSS pikseli × TR, DE, EN × açık ve koyu tema. Yanıt öncesi, karşılaştırma, geri bildirim ve Atlas kontrol edildi. Yatay sayfa taşması, denetim metni taşması veya boş çeviri belirteci gözlenmedi.
- **18 vaka ve dil birleşimi geçti.** Altı vaka × üç dil. Görseller çözüldü. Yanıt öncesi sayfa başlığı, görsel paneli ve alt metinlerde tanı terimleri aranıp geri bildirim açıldı. Dört aday yanıt bilinçli olarak görünür. Uygulama çevrimdışıdır, yanıtlar kaynak kodunu inceleyen bir kullanıcıya karşı gizlenmez.
- **Erişilebilirlik.** axe-core 4.10.3, 390 px, Türkçe, iki tema, Focus öncesi ve sonrası ile Atlas'ta altı tarama. WCAG 2 A/AA, 2.1 A/AA ve 2.2 AA etiketli otomatik kurallarda ihlal bildirilmedi. Renk kontrastı ve erişilebilir isimler bu kapsamda ölçüldü. Semantik başlıklar, radio grubu, modal iletişim kutusu, yerel seçim denetimi, Tab odağı, 1–4, Enter ve Esc denendi. Koyu temada klavye odağı 3 px olarak görüldü.
- **Dokunma ve çevrimdışı.** Chromium dokunma emülasyonunda 390 px’de iki parmakla büyütme %238'e ulaştı ve sürükleme konumu değiştirdi. Hatalı görüntüde yedek mesaj görüldü. Almanca, koyu tema ve gönderilmemiş seçim Atlas'tan geri dönüp yenileyince korundu. İki bağımsız HTML de ağ kapalıyken 1440 ve 390 px’de açıldı, dış isteğe gerek kalmadı. 16 ekran görüntüsü kaydedildi.
- **Sınırlar.** Tarama ve ekran görüntüleri ayrı çalışma ortamında üretildi. İki depo testi bu ek matrisin tamamını tekrar etmez. Gerçek iPhone, Android, Safari, Firefox, VoiceOver, NVDA ve Switch Control kontrolleri yapılmadı. Yakınlaştırıldığında tam çerçeve kaydırma ile görülür. Arka plan ayarı ve büyütme sayfa yenilemesinde sıfırlanır. Tarayıcı depolamayı engellerse yenileme sonrası oturum garanti edilmez. Galeri kaynak bilgileri İngilizce özgün künyelerini korur.
