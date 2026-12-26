# Özet: Ayırıcı Tanı Eğitmeni v0.2

> DRAFT — CLINICIAN REVIEW REQUIRED (Taslak – klinisyen incelemesi gerekli)

Prototip beş modla ve üç dilde çalışıyor. Tıbbi içeriğin hiçbiri henüz bir hekim tarafından onaylanmadı; bu nedenle yayına hazır değil. Birleştirme, yayın veya PR yapılmadı.

## Sayılar

| Konu | v0.1 | v0.2 |
|---|---|---|
| Karşılaştırma | 20 | 48 |
| Tanı grubu | 15 | 29 |
| Kullanılan olgu | 39 | 85 |
| Ayrılabilir / belirsiz | 13 / 7 | 32 / 16 |
| Puanlanmayan karşılaştırma | 0 | 3 |
| Mod | 4 | 5 |

Yeni görüntü alınmadı. Tüm görüntüler depoda zaten vardı.

## Yenilikler

- **Adım adım klinik akıl yürütme (E modu):** İlk izlenim, en yol gösterici yapı, en önemli alternatif, bunu destekleyen veya zayıflatan bulgu, bilginin yeterliliği ve eksik bilgi. Kanıt yetersizse ilgili adım atlanıyor.
- **Tekrar koruması:** Bir oturumda aynı lezyon iki kez gösterilmiyor. Daha önce tanısı açılan lezyon “tekrar” olarak işaretleniyor ve sonuca sayılmıyor.
- **Klinik inceleme ekranı:** Görüntüler, iddialar, kaynaklar ve üç dil tek sayfada. Tek hekim onayı yeterli. İçerik değişirse onay geçersiz görünüyor. Çeviriler ayrı inceleniyor.
- **Öğrenme motoru bağlantısı:** Olaylar, öğrenme motoru dalındaki kodla uyumlu. Uygun belirsizlik yanıtı yanlış sayılmıyor.
- **Görünüm:** Daha büyük görüntüler, koyu tema, birlikte yakınlaştırma, iki görüntüyü yan yana büyütme.

## Dört olgunun yeniden değerlendirilmesi

| Çift | Karar | Neden |
|---|---|---|
| ddx-011 | Puansız | BHK için histopatoloji kaydı yok |
| ddx-013 | Puansız | Keratoakantom için histopatoloji kaydı yok |
| ddx-016 | Puanlı | Melanomun histopatolojisi kayıtlı; karşı lezyon açıkça anjiyokeratom olarak adlandırılıyor |
| ddx-017 | Puansız | İki tırnak lezyonunda da histopatoloji yok, hemorajinin takibi yok |

## Kanıt denetimi

695 iddia sınıflandırıldı: 267 olgu kaydında var (A), 97 genel literatür bilgisi (B), 14 yalnızca görüntüde fark edildi (C), 317 klinisyen onayı gerektiriyor (D). D sınıfının büyük bölümü bu modül için yazılmış öğretim cümleleridir.

40 kaynağın 10’u tam metin, 30’u yalnızca PubMed özeti olarak okunabildi. Bu 30 kaynaktaki ifadeler yayından önce tam metinle karşılaştırılmalı.

## Sizden beklenenler

1. İnceleme ekranında önce puansız üç çifti ve C veya D sınıfı görüntü bulgusu içeren çiftleri değerlendirin: ddx-022, 023, 024, 028, 042, 048.
2. ddx-005 için karar verin: Yayındaki Academy bu çiftte farkları sıralıyor, bu modül ise çifti belirsiz sayıyor.
3. Sekiz işaretleme isteğine bakın. Hiçbir ok veya alan çizilmedi.
4. Almanca ve Türkçe metinleri ayrıca onaylayın.

Karar dosyasını dışa aktarın, ancak herkese açık depoya eklemeyin.

## Kurulamayan karşılaştırmalar

- **Yüzeyel BHK – Bowen hastalığı:** Uygun dermoskopik görüntü yok.
- **BHK – intradermal nevüs:** Bu alt tiple kaydedilmiş olgu yok.
- **Tromboze anjiyom – melanom:** Tromboze olarak kaydedilmiş olgu yok; anjiyokeratom kullanıldı.

Ayrıntılı liste: `CONTENT-GAPS.md`.

## Entegrasyon önerisi

Ayrı bir modül eklenmemeli. Yayındaki karşılaştırma modülü “İncele” ve “Alıştır” bölümleriyle genişletilmeli. Örtüşen dört çift birleştirilmeli (ddx-001, 005, 008, 044). Ayrıntılar: `INTEGRATION-PROPOSAL.md`.

## Testler

| Test | Sonuç |
|---|---|
| Modülün mantık ve veri testleri | 42/42 |
| Modülün tarayıcı testleri (Chromium) | 37/37 |
| Deponun mevcut testleri | 717/717 |

Yapılamayanlar: Firefox, Safari, gerçek telefon, iki parmakla yakınlaştırma ve ekran okuyucu.

## Sınırlamalar

- Tanılar geliştirici araçlarıyla görülebilir; uygulama sınav için uygun değildir.
- Bazı kaynak görüntüler çok küçük.
- Sayfa yenilenince önceden görülen lezyonlar unutulur.
- Bu klasör `main` dalına alınırsa adresi bilen herkes açabilir. Onaya kadar araştırma dalında kalmalı.
