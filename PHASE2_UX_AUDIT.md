# Docutis Academy · Faz 2 UX incelemesi

26.12.2026 · [main 01c1ae4](https://github.com/mnasuharas/Docutis/commit/01c1ae4e7eb70746d4dc9eadacc4941325dff081) · [PR 303](https://github.com/mnasuharas/Docutis/pull/303) · Klinik değerlendirme kapsam dışı.

[Canlı giriş](https://mnasuharas.github.io/Docutis/) 1280 ve 375 px’de açıldı. Aynı revizyonun yerel kopyasında index içindeki 29 section hedefi ve praxis.html iki genişlikte tarandı. Bunlar 30 ayrı ürün değil. Örneğin #details kayıtsız açılınca aramaya döner, iki takip bağlantısı aynı ekrana gider. Tarama giriş ekranlarını kapsar, her dersin her dalını kapsamaz. İlk CI testinde Almanca mobil test hata verdi. Tekrar ve ayrıntı test raporunda.

## Kapsam ve güçlü yönler

- AGENTS, README, vaka ve klinik şema, lisans, kaynak, eşleştirme, eğitim uygunluğu, inceleme ve tarayıcı notları ile gerçek kayıtlar karşılaştırıldı. case-data + case-batches içinde **223 vaka, 340 görsel, 105 karşılaştırma** var. 115 çiftin 90'ı same_lesion_confirmed, 25'i source_documented_pair. Diğerleri 65 klinik, 41 dermoskopik ve 2 birleşik kayıt. Eğitim uygunluğu 63 çekirdek, 160 bağlam. Ayrı yayın okuma koleksiyonu 25 çalışma.
- Karma eğitim, yönlendirilmiş ve bağımsız vaka, genel dermatoloji, inflamatuvar ve pediatrik alıştırmalar, rehberli patern, bağlam, yanıltıcı benzerler, silik ipuçları, pembe lezyonlar, Contrast Lab, patern dizini ve alıştırmaları, In Situ Hunter ve quiz incelendi. 45 patern, Hunter'da ayrı 229 görüntü ve 8 quiz sorusu var. Bu havuzlar toplanmamalı.
- Kütüphane 65 çekirdek + 35 poliklinik kaydı, 10 kategori. Ayrıca 25 tırnak, 22 saç kaydı, 10 saç/tırnak vakası, topikal rehber ve FTU, 4 karar ağacı, 9 biyopsi/eksizyon modülü, 7 takip protokolü, Praxis'te 92 bölüm ve 18 hasta föyü var. Kanıt, hakkında, gizlilik ve Academy inceleme ekranları öğrenmenin güvenlik katmanıdır.
- PR 303 ile gelen özgün logo, sıcak kâğıt zemini, kırmızı, modül sabitleme, karanlık tema, dil, mevcut Pro büyütme, açıklanmış çiftlerin karşılaştırması ve klavye erişimi korunmalı. studio.js yönlendirmesi, case-loader grupları, gecikmeli dil ve vaka parçaları, puansız karma eğitim, modalite sırası, görsel künyeleri ve olgu bazlı belirsizlik kaybolmamalı.

## Sorunlar ve öncelikler

| Öncelik | Gözlem | Öneri ve kabul ölçütü |
|---|---|---|
| P0 | 375 px’de üst şerit In Situ başlığında kesiliyor. Alt sekmeler aynı hedefleri tekrarlıyor. Studio geri satırı, kategori ve bölüm adı üst üste geliyor. Eğitim uyarıları ilk ekranı dolduruyor. | İnceleme sırasında tek başlık ve tek geri yolu. Kısa, görünür uyarı ve açılır ayrıntı. 320 px’de yatay sayfa kayması olmadan görüntüye erişim. |
| P0 | academy.js Pro görüntüleyicide ortak ölçek var. Eski modüllerin kendi büyütme denetimleriyle çakışma riski bulunuyor. Contrast Lab önerileri hekim işaretlemesi sayılmaz. | Tek görüntüleyici, ayrı dönüşüm, klavyeden kaydırma, dokunma ve tuşla sıfırlama. Sadece kimliği eşleşen aynı lezyon çiftleri. Yanıt öncesinde nötr erişilebilir adlar ve URL. |
| P0 | Dil ve görünüm kalıcı, vaka çözümünden kaynağa geçip aynı seçime ve geri bildirim adımına dönmek için ortak sözleşme yok. | Vaka kimliği, seçim, açılım ve konumu sekme oturumunda tut. Geri, yenileme, ilgili vaka ve dil değişiminde dene. |
| P1 | Arama alanından sonra yana taşan kategori çipleri ve yardımcı rehber kartları sonuçları aşağı itiyor. Eski serif eğitim panelleri ve yeni Academy başlıkları farklı yoğunlukta. | Atlas'ta başlık, gerçek fotoğraf ve kısa klinik özet. Bölüm dizini ve ilişkilendirilmiş alıştırma. İkincil metinleri aşamalı aç. |
| P1 | Klasik JS, çeviri sözlükleri ve özgün fotoğraflar ağırlaşabilir. Alt sekmeler odak hedefini örtebilir. | Yalnız gereken kaydı getir. Fotoğrafı filtreleme. Ekran dışı görselleri ertele. Odak, hareket, kontrast ve düşük hız testlerini yayın kapısına ekle. |

[KlinikFuchs](https://klinikfuchs.de/) ana sayfası, [melanom maddesi](https://www.klinikfuchs.de/wissen/malignes-melanom), [görsel quiz](https://www.klinikfuchs.de/quiz/hauttumoren), [challenge](https://www.klinikfuchs.de/challenge), [sözlük](https://klinikfuchs.de/fachbegriffe/), [hesaplama](https://klinikfuchs.de/rechner/) ve [hasta bilgisi](https://klinikfuchs.de/patienteninfo/) incelendi. Fotoğraf dizisinden kısa konuya ve soruya geçiş iyi bir örnek. Web uygulamasında yükleme ekranı görüldü. Oturum gerektiren akışlar değerlendirilmedi. İçerik veya arayüz öğesi alınmadı.

**Klinik kapı.** review-status ile vaka ekinin birleşiminde 255 birimden 4'ü incelenmiş, 250'si bekliyor, biri değişiklikle geçersiz. Melanom, vaka metinleri, paternler ve çeviriler, yanıt seçeneklerinin pedagojik uygunluğu, tedavi ve takip sürümleri ile her ROI ayrı doğrulama gerektirir. Histopatoloji kaynağı, bibliyografik kontrol ve hekim incelemesi ayrı tutulmalı.
