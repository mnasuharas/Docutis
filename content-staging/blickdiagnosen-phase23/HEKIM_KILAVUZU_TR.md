# Hekim kılavuzu: ilk inceleme oturumu

Eğitim amaçlı taslaktır. Hiçbir vaka onaylı değildir; kararı yalnızca hekim verir.

## Başlangıç

1. ZIP dosyasını tümüyle bir klasöre çıkar. ZIP içinden açma.
2. `INCELEMEYI_BASLAT.html` dosyasını Chrome veya Edge ile aç. İnternet gerekmez. Yalnızca DOI, PubMed ve PMC bağlantıları internet ister.
3. Sağ panelde hekim bilgilerini kaydet. Yayındaki profilini tek düğmeyle doldurabilirsin.
4. İlk oturumun on vakası açık gelir. Klasörün yerini ve tarayıcıyı değiştirme: kararlar bu tarayıcıda saklanır. Gizli pencere kullanma.

## Bir vakayı inceleme

1. Görüntüyü büyüt, “Özgün figür” sekmesinde kırpma alanını kontrol et.
2. “Bu vakada belgelenen” ile “Genel tıbbi bilgi” ayrı kartlardadır. Kanıt satırını açıp pasajın iddiayı gerçekten desteklediğine bak.
3. Yanlış metni “Düzenle” ile düzelt. Özgün metin ve tüm değişiklikler saklanır.
4. Her kartta “İncelendi” kutusunu işaretle, özgün makaleyi açıp “Özgün kaynağı kontrol ettim” kutusunu seç.
5. Hekim beyanını işaretle ve karar ver.

| Karar | Anlamı |
|---|---|
| ONAYLA | Bu sürüm klinik olarak uygun. Dokuz bölümün tümü, kaynak kontrolü ve beyan gerekir |
| DÜZELTME İSTE | Ne düzeltilmeli, her satıra bir madde |
| REDDET | Gerekçe gerekir |
| SONRA İNCELE | Karar vermeden bırakır |

## Bilmen gerekenler

- Onay; görüntünün, metnin ve kanıtın tam o sürümüne bağlıdır. Biri değişirse onay geçersiz olur.
- Türkçe, Almanca ve İngilizce ayrı ayrı onaylanır.
- Gizlilik kararı klinik karardan bağımsızdır. SARI ve KIRMIZI durumu bu panoda yükseltilemez.
- A, B ve C vakalarında bir hekimin klinik onayı yeterlidir. Dil ve gizlilik kararları ayrıca kaydedilir. C vakalarının klinik onayı canlı yayın izni vermez.
- D vakaları onaylanamaz. Düzeltme veya ek kanıt isteyebilirsin.
- Yarıda kalan form ve açık düzenleme geri gelir. Beyan kutusunu yeniden işaretlemen gerekir.

## Yedek

Her oturum sonunda “Verileri taşı” → “Kararları dışa aktar”. Dosya özel notları ve kararları içerir: herkese açık depoya veya paylaşılan klasöre koyma. Tarayıcı verilerini silersen kararlar da silinir; dışa aktarılan dosyayı içe aktararak geri alırsın.

## Diğer dosyalar

| Dosya | İçerik |
|---|---|
| `private/REVIEW_QUEUES.csv` | Beş kuyruk, sıra ve riskler |
| `private/EVIDENCE_AUDIT_BEFORE_AFTER.csv` | 94 zayıf ifadenin öncesi ve sonrası |
| `private/MEDICAL_REFERENCE_AUDIT.csv` | 315 ifadenin tümü, kaynak ve pasaj |
| `private/CONSENT_LICENCE_EVIDENCE_REGISTER.csv` | Onam ve lisans kaydı |
| `private/LANGUAGE_EDIT_LOG.csv` | Dil düzeltmeleri, eski ve yeni metin |
| `SCORE_COMPARISON.csv` | Puan karşılaştırması ve 90'ın altında kalma nedeni |
| `TEST_SONUCLARI.txt` | Otomatik testler |
