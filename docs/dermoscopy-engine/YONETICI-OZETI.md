# Yönetici özeti: Dermatoskopi öğrenme motoru v1

Bu çalışma, Rehberli Dermatoskopi arayüzünün arkasına bağlanabilecek bağımsız bir eğitim motorudur. Arayüze bağlanmadı ve yayımlanmadı. Bütün yeni tıbbi içerik **hekim incelemesi bekleyen taslaktır**.

Güncel durum: [Guided Dermoscopy 2.2 özeti](YONETICI-OZETI-2-2.md). Aşağıdaki sayılar 1. sürüme aittir.

## Ne hazır?

| Bölüm | Sonuç |
|---|---|
| Bilgi tabanı | 84 yapı, Türkçe, İngilizce ve Almanca. 17'si mevcut patern kimlikleriyle aynı |
| Karışan yapılar | 30 karşılaştırma |
| "Neden oluşur?" | 41 yapıda kısa açıklama. Kaynak bulunamayan yapılarda boş bırakıldı |
| Öğrenme yolları | 8 yol: genel pigmentli, pigmentsiz, yüz, akral, tırnak, keratinize, vasküler, mukozal |
| Soru motoru | 38 soru. Rutin bir vaka 5 ekranda biter |
| Kaynakça | 98 kaynak |
| Pilot vakalar | On vakanın onu da motorda çalışıyor |

## Vaka kütüphanesi

Sayımlar bağımsız olarak yinelendi ve önceki değerlerle aynı çıktı: 223 vaka, 158'inde dermatoskopi, 115 klinik-dermatoskopik çift, 41 yalnız dermatoskopi, 2 dermatoskopi ve histopatoloji.

| Sınıf | Anlamı | Vaka |
|---|---|---|
| A | Veri bakımından rehberli değerlendirmeye hazır | 20 |
| B | Kısmen uygun | 114 |
| C | Önce klinik inceleme veya işaretleme gerekli | 9 |
| D | Uygun değil | 15 |

"A" sınıfı klinik onay anlamına gelmez. 158 vakanın hiçbirinde hekim incelemesi yok. Hekimce onaylı bölge işareti de bulunmadığı için konum bulma alıştırması hiçbir vakada açılmaz.

En büyük eksik şudur: 158 vakanın 125'inde yapılar yalnızca serbest metindir ve patern kimliğine bağlı değildir. Bu vakalarda motor yanıtın doğru olup olmadığını söyleyemez.

## Önemli tasarım kararları

- **Önce tanımlama, sonra tanı.** Tek ölçütlerde gözlemci uyumu düşük, genel mimari ise daha güçlü bir ölçüttür (Argenziano 2003, Carrera 2016).
- **Puan ve olasılık yok.** Hiçbir algoritmanın açık üstünlüğü gösterilmemiştir. Docutis sırası bir öğretim yöntemidir, doğrulanmış tanı algoritması değildir.
- **Tanı motora girmez.** Yol, soru ve ipucu seçiminde kayıtlı tanı kullanılmaz. Tanı yalnızca yanıttan sonra, ayrı bir adımla açılır.
- **Kayıtta yazmıyorsa yanlış sayılmaz.** Öğrencinin seçtiği yapı kayıtta geçmiyorsa sonuç "değerlendirilemedi" olur.
- **Beş kanıt düzeyi ayrı tutulur.** Bugün bütün vaka bulguları üçüncü düzeydedir: vakada belgelenmiş, hekim onayı yok.

## Senin kararını bekleyenler

1. **On pilot vakanın yapı bağlantıları:** Her yapıyı ilgili görüntü üzerinde doğrulaman gerekir.
2. **Göz çevresindeki yüz vakası (case-g25-05):** En bilgi verici yapı yalnızca "olası" olarak kayıtlı. Puanlamada kullanılıp kullanılmayacağına karar ver.
3. **Histopatolojisi olmayan üç pilot vaka (case-g26-04, case-g27-06, case-g26-07):** Kaynağın tanı gücü eğitim için yeterli mi?
4. **Çocuk tırnağı vakası (case-g26-06):** Yetişkin ölçütleri uygulanmadan önce yaş bilgisi gösterilmeli.
5. **Metinler:** Türkçe ve Almanca tıbbi ifadeler hekim gözüyle okunmalı.

## Sınırlılıklar

- Kaynakların 90'ında yalnızca PubMed özeti okundu. Altısında açık tam metnin ilgili bölümleri, ikisinde web sayfası özütü okundu.
- Kittler'in 2007 tarihli ilk algoritma yazısı PubMed'de yoktur ve okunamadı. İçeriği okunamayan beş kayıt ayrıca listelendi, hiçbirine dayanılmadı.
- Mukoza yolunun dayanağı başlıca tek bir çalışmadır.
- Motor görüntü analiz etmez ve gerçek öğrencilerle denenmedi.
- Vaka kayıtlarında polarize ışık bilgisi yok. Parlak beyaz çizgi gibi bulgular bu nedenle temkinli yorumlanmalı.

## Sonraki adım

Antigravity arayüzü tamamlandığında [INTEGRATION-GUIDE.md](INTEGRATION-GUIDE.md) izlenerek bağlantı ayrı bir işte yapılabilir. Bundan önce on pilot vakanın hekim incelemesi önerilir.
