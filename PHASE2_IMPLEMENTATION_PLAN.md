# Faz 2 · Entegrasyon planı

**Karar bekliyor.** Tasarım onayı gelene kadar üretim, yayın, main, servis çalışanı ve klinik veri dosyaları değişmeyecek. Mevcut prototipler yalnızca prototypes/academy-phase2 altında çalışır. [İnceleme](PHASE2_UX_AUDIT.md) ve [test raporu](prototypes/academy-phase2/TEST_REPORT.md) birlikte değerlendirilmelidir.

## Uygulanmış bileşen envanteri

| Bileşen | Bugünkü sorumluluk ve sınır | Entegrasyon noktası |
|---|---|---|
| Academy başlığı, dil, tema, yer imleri | header, stamp, caseList. İki özgün SVG, mevcut renk değerleri, kişisel yerel tercihler | academy.js ve academy.css. Modül sabitleme ve vaka kaydetme ayrı anahtarlarda kalır |
| Oturum ve geri dönüş | route, go, openCase, returnCase. Kimlik, seçilen yanıt, güven, açılma, kaynak vaka ve tarayıcı geçmişi | studio.js yönlendirmesi. Sıra numaraları üretimde kalıcı vaka kimliklerine dönüştürülür |
| Görüntüleyici | viewer.js. Tek kare, doğrulanmış çift, ayrı yakınlaştırma, kaydırma, büyüteç, modal pencere, boş işaret katmanı | Pro görüntüleyicisiyle tek denetim takımı. Görüntü pikselinde filtre yok |
| Yanıt ve gerekçe | question, feedback, fold. Radio grubu, isteğe bağlı güven, kayıtlı ipucu ve ayrık modaliteler | case-app.js ve how-to-think-data.js. Karma eğitimde puanlama açılmaz |
| Kaynak ve güvenilirlik | credit, referenceList, extract.cjs. Görsel başına eser sahibi, bağlantı, lisans ve değişiklikler | review-ui.js ve geçerli parmak izi. Görsel doğrulama ile insan incelemesi bağımsız |
| Atlas | atlas, sectionsFor, gallery, paintToc. Mevcut alanlardan bölüm, mobil seçici, yapışkan dizin, fotoğraf galerisi | app.js ve clinicalProfile. Kaynak eşlemeleri, kodlama, şemalar ve eski kayıt görüntüsü korunur |
| Patern ve vaka bağlantısı | patternView, linkPattern. Kayıtlı modalite ve örnek, ayrı kaynaklar | pattern-data.js, pattern-exercise.js. Örnek bir paternin tüm lezyonlarda görüldüğünü ima etmez |
| Metin ve çevrimdışı paket | words.js, snapshot.js, pack.cjs. Üç dil, bağımsız önizleme | Kalıcı üretim kopyası yaratılmaz. Dil sözlükleri ve mevcut vaka parçaları istek üzerine yüklenir |

## Onay sonrası sıra

1. **Teknik ve klinik kapı.** Temiz bir CI çalıştırıcısında iki dil testi yeniden üretilecek. Vaka sırası ve seçenekler, karşılaştırma metinleri, modalite, tanı gizliliği, çeviriler ve referans bağlantıları sorumlu dermatologla ayrı incelenecek. Tasarım onayı hekim onayı yerine geçmez.
2. **Okuma katmanı.** case-loader.js grubundan vaka kimliği ve gerektiğinde ayrıntı alınacak. Atlas, DOCUTIS_DATA ve clinicalProfile alanlarını okuyacak. Kanıt haritaları, oluşum yöntemi, geçersiz incelemeler ve inceleme dışında kalan kayıtlar bağımsız gösterilecek. İnceleme damgası yenilenmeyecek. Başlangıç sayfasına fotoğraf veya sözlük eklenmeyecek.
3. **Focus pilotu.** Yeni rota sadece isteğe bağlı girişle açılacak. Mevcut yönlendirilmiş ve bağımsız alıştırmalar erişilebilir kalacak. Görsel eşiği aynı lezyon kimliği ve doğrulanmış haklar olacak. Klinik bağlam, alt metin, dosya adı, başlık ve bağlantılar dil başına sızıntı testinden geçecek. Yeni boşluklar için varsayımsal bulgu yazılmayacak.
4. **Atlas pilotu.** Önce tek melanom sayfasında eski ve yeni alanların kapsaması karşılaştırılacak. Rapor sürümü ve her iddia için kaynak bağlantısı korunacak. İlgili vaka bağlantıları mevcut oturumu geçici olarak askıya alacak. Eski arama, filtreler, geri konumu ve doğrudan URL'ler korunacak.
5. **Kabul ve geri alma.** Aşağıdaki test matrisi, ekran okuyucular, fiziksel iOS ve Android, düşük bant genişliği ve çevrimdışı izinleri, servis çalışanı sürümü ve ilk yük bütçesi kontrol edilecek. Sürüm onayı ayrıca istenecek. Sorunda yeni rota kapatılıp eski görünüm kullanılacak. Klinik kayıtlar ve geçmiş puanlar geri alma işlemine dahil edilmeyecek.

## Diğer modüller için tasarım önerileri

Aşağıdakiler tasarım önerisidir. Üretim davranışı değişmedi.

| Modül ve öğrenme amacı | Ana etkileşim | Masaüstü | Mobil | Ortak parça | Özel iyileştirme |
|---|---|---|---|---|---|
| Dermoskopik paternler · yapıyı tanıma | Örneği taklitçiyle karşılaştır | Görüntü çifti ve tanım sütunu | Tek kare, açık A/B anahtarı | Görüntüleyici, kaynak | Modalite, özgüllük ve artefakt ayrımı |
| In Situ Hunter · ince farkları görme | Karar ver ve incele | Geniş görüntü, dar yanıt şeridi | Tek görüntü, başparmak hizasında seçim | Tam ekran, oturum | Sınavda geri bildirimi sona ertele, günlük tekrar ve çevrimdışı hazırlığı koru |
| Contrast Lab · ayrım yapma | İki lezyonda aynı ölçütü incele | A ve B sabit etiketli eşit alan | Sırayla veya dikey karşılaştır | Bağımsız ölçek, gerekçe | Ayrı lezyonları aynı lezyon çifti gibi sunma. Taslak bölgeleri gizle |
| Quiz · bilgiyi geri çağırma | Bir yanıta karar ver | Soru ve görsel aynı hizada | Soru, seçenekler ve gönderim | Radio grubu, ilerleme | Yanlış seçeneğe yalnız kayıtlı gerekçe göster |
| Dermatolojik cerrahi · tekniği öğrenme | Yöntem ve adım seç | Dizin, işlem şeması, kaynak | Adım seçici ve cep kartı | Bölüm dizini, kaynak | Biyopsi ve eksizyon kapsamını, basılabilir görünümü koru |
| Saç · skar ayrımını öğrenme | Bulgudan ilgili başlığa geç | Klinik ve trikoskopi ayrı | Tek görünüm ve filtre | Galeri, bölüm seçici | Bulguyu şema ve çekme testi bağlamıyla eşleştir |
| Tırnak · değişikliği tanımlama | Anatomik bölgeyi seç | Şema ve bulgular | Metin seçeneğiyle büyüyen şema | Galeri ve geri dönüş | Tırnak plağı, yatak ve matriks için erişilebilir alternatifler |
| Topikal tedavi · uygulamayı anlama | Bölge ve form seç | Tablo ile FTU rehberi | Satır bazında açılım | Kaynak, uyarı alanı | Ürün, yaş, bölge ve birim kapsamını doğrulat |
| Nachsorge · takibi bulma | Protokol ve evreyi seç | Zaman çizelgesi ve sürüm | Tek zaman aralığı ve görünür kaynak | Seçici, referans listesi | Ülke, kılavuz sürümü ve belirsiz evreyi açık göster |
| Poliklinik · hızlı başvuru | Eş anlamlıyla ara ve bölüme dön | Arama sonuçları yanında bölüm | Arama konumuna dönüş | Dizin, yer imi | Alarm bulguları ile ayrıntıları ayır, dil değişince bölüm kimliğini koru |
| Hasta föyleri · anlaşılır bilgi verme | Dil seç ve baskıyı incele | Doküman ve baskı önizlemesi | Okuma görünümü ve tek yazdırma eylemi | Dil, tarih ve kaynak | Hasta ve hekim metinlerini ayır. Klinik ve çeviri onayı olmadan dağıtma |

## İleriye dönük sınırlar

Kimlik tabanlı vaka listesi ileride beşli tur, günün vakası, haftalık soru ve koleksiyonları destekleyebilir. Aralıklı tekrar, kişisel öğrenme özeti ve zayıf konu analizi için yerel kayıt, silme ve dışa aktarma tasarlanmalı. Hesaplamalar, basılı çok dilli föyler, histopatoloji eşleştirmesi ve uzmanlık yolları ayrı doğrulama gerektirir. İşaretlemeler için özgün görüntü kimliği, koordinat uzayı, kaynak, sürüm, inceleyen kişi ve geçerli inceleme kararı zorunlu tutulmalı. Bu çalışmalar Faz 2 prototiplerine eklenmedi.
