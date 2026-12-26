# Docutis Academy · Focus ve Atlas

Bu klasör 01c1ae4 sürümünden alınan verilerle çalışan, üretimden bağımsız bir tasarım denemesidir. Yeni klinik içerik veya hekim onayı içermez. Eğitim amaçlıdır. Klinik değerlendirmenin ve güncel kılavuzların yerini tutmaz.

## Açılış

Depo kopyasında bu klasördeki [index.html](index.html) dosyasını tarayıcıda açın. Atlas için üst menüyü seçin. Tek dosyalık teslimde Docutis-Focus.html ve Docutis-Atlas.html aynı uygulamanın iki başlangıç noktasıdır. Geçişler için aynı sekmedeki menüyü kullanın. İki dosya arasında oturum eşitlemesi yoktur. İndirilmiş dosyalarda telefonun dosya önizleyicisi JavaScript çalıştırmayabilir. HTML'yi tarayıcıda açın. Ağ bağlantısı yalnız dış kaynakları ziyaret etmek için gerekir.

1. Vaka 01'de Klinik ve Dermoskopi görünümlerine geçin, Karşılaştır'ı açın. Görseller ayrı büyür. Yüzdeye dokunmak yakınlaştırmayı sıfırlar. Tam ekran düğmesi pencereyi kaplayan bir iletişim kutusu açar.
2. Bir tanı seçin. İsterseniz güven düzeyini belirtin. Yanıtı kontrol ettikten sonra ipucunu, gerekçeyi, ayırıcı tanıyı ve görsel künyelerini inceleyin.
3. Atlas’ta incele → Dermoskopik bulgular → Atipik pigment ağı → Vakayı aç → Oturuma dön. Patern örneği başka bir vakadır. Atlas'ta metni destekleyen her fotoğrafta bu paternin bulunduğu iddia edilmez.
4. Dil ve temayı değiştirin, sayfayı yenileyin. Üstteki yer imi simgesi kaydedilen vakaları açar. Vaka başlığındaki simge geçerli vakayı ekler veya çıkarır.

Klavye ile 1–4 seçenekleri işaretler. Enter seçimi gönderir. F görüntüleyiciyi açar. Görsele odaklanınca +, −, 0 ve ok tuşları çalışır. Esc iletişim kutusunu kapatır. ? kısayolları gösterir.

## Kayıtlar ve sınırlar

| Sıra | Kaynak kimliği | Görüntü |
|---|---|---|
| 01 | case-d20261224-15 | Klinik ve dermoskopi |
| 02 | case-d20261224-24 | Yalnız klinik |
| 03 | case-d20261224-16 | Yalnız dermoskopi |
| 04 | case-d20261224-25 | Klinik ve dermoskopi |
| 05 | case-d20261224-13 | Klinik ve dermoskopi |
| 06 | case-d20261224-09 | Klinik ve dermoskopi |

On görselin tamamı CC BY 4.0. Künye ve değişiklik bilgisi yanıt sonrasında, Atlas'ta ve patern örneklerinde açılır. Görüntü büyütme yeni bilgi üretmez. Prototip doğrulanmış bölge verisi içermez. Metin ve doğrulama durumları kayıt anındaki anlık görüntüdür. Çeviriler taslaktır. Dört seçenek aynı küçük tanı havuzundan gelir. Tüm yanlış seçeneklere özgü bir gerekçe üretilmez. Patern sözlüğünde üç dilde tanım bulunmayan yerlerde kayıtlı örnek ve gözlem gösterilir. Her hastalığın referans maddesi yoktur.

## Bakım

- extract.cjs seçimi kaynaktan denetimli olarak üretir. Bu klasörde `node extract.cjs` çalışır. Yeni kayıtların görsel, çeviri, gözlem, lisans, tanı sızıntısı ve eşleştirme kontrollerini gözden geçirin. Çeviri bloğu locale.js içindeki mevcut sabite bağlıdır. Şema değişirse üretimi yeniden inceleyin.
- snapshot.js çalıştırma sırasında sunucu istemez. Üretimde kopya kayıt tutulmamalı. Var olan yükleyiciye geçiş için [plan](../../PHASE2_IMPLEMENTATION_PLAN.md) geçerlidir.
- `node --test phase2.test.cjs` Node 24 ve Chromium ile çalışır. Tarayıcı PATH üzerinde değilse CHROME_BIN tam yolunu belirtin.
- `node pack.cjs /tmp/docutis-preview` iki giriş dosyasını boş bir klasöre paketler. Var olan dosyaların üzerine yazmaz. Kod ve yerel yazı tipi lisansları HTML'nin sonundadır.
- [İnceleme](../../PHASE2_UX_AUDIT.md) · [Testler](TEST_REPORT.md) · [Kaynak denetimi](../../SOURCE_AUDIT_20261224_DIVERSITY.md)
