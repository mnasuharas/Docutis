# Hekim kılavuzu: ilk inceleme oturumu

Eğitim amaçlı taslaktır. Hiçbir vaka onaylı değildir; kararı yalnızca hekim verir.

## Başlangıç

1. ZIP dosyasını tümüyle bir klasöre çıkar. ZIP içinden açma.
2. `INCELEMEYI_BASLAT.html` dosyasını Chrome veya Edge ile aç. İnternet gerekmez. Yalnızca DOI, PubMed ve PMC bağlantıları internet ister.
3. Sağ panelde hekim bilgilerini kaydet. Yayındaki profilini tek düğmeyle doldurabilirsin.
4. İlk oturumun on vakası açık gelir. Klasörün yerini ve tarayıcıyı değiştirme: kararlar bu tarayıcıda saklanır. Gizli pencere kullanma.

## Önceki sürümde karar verdiysen

| Geldiğin sürüm | Etkin 109 vaka | Arşiv (p23-059) |
|---|---|---|
| 2.3.3 | 109 değişmedi, 0 yeniden inceleme | değişmedi |
| 2.3.2 | 95 değişmedi, 14 yeniden inceleme | değişmedi |

1. Aynı bilgisayar ve tarayıcıda yeni paketi aç. 2.3.3 kararların doğrudan görünür. 2.3.2 kararların ilk açılışta kopyalanır; eski kayıt silinmez.
2. Görünmezse eski sürümü aç, “Verileri taşı” → “Kararları dışa aktar”. Dosyayı 2.3.3.1'de içe aktar.
3. “Verileri taşı” → “Önceki kararların durumu” sonucu gösterir; etkin vakalar ve arşiv ayrı sayılır.
4. 2.3.2'den gelirken yeniden inceleme isteyen vakalar: p23-014, 018, 029, 035, 037, 038, 041, 056, 057, 068, 069, 070, 096, 100.
5. 2.3.3'te tek onayla bekleyen C vakaları artık onaylı görünür. Uzlaşma kayıtları geçmişte okunur kalır.
6. 2.3.3.1'de karar vermeye başladıktan sonra eski sürümde devam etme.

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
- A, B ve C vakalarında tek hekim onayı yeterlidir. İkinci hekim gerekmez.
- Klinik onay yayın izni değildir. Üretim dosyasına ancak şunların tümü tamamsa aday yazılır: YEŞİL durum, gizlilik kararı, üç dil incelemesi, açık işaret olmaması ve üretimin kabul ettiği doğrulama yöntemi. C vakaları ve yama testli vakalar bugünkü üretim kuralında aday olmaz.
- p23-059 arşivdedir; yalnızca okunur ve karar kabul etmez.
- D vakaları onaylanamaz. Düzeltme veya ek kanıt isteyebilirsin.
- Yarıda kalan form ve açık düzenleme geri gelir. Beyan kutusunu yeniden işaretlemen gerekir.

## Ek görüş (isteğe bağlı)

Başka bir hekim kendi adıyla görüş yazabilir veya dosyasını gönderebilir. Bu görüş “Ek görüşler” altında görünür. Senin kararını değiştirmez ve onayı engellemez.

**Sınır:** Ad elle girilir; pano kişinin gerçekten o hekim olduğunu doğrulayamaz.

## Yedek

Her oturum sonunda “Verileri taşı” → “Kararları dışa aktar”. Dosya özel notları ve kararları içerir: herkese açık depoya veya paylaşılan klasöre koyma. Tarayıcı verilerini silersen kararlar da silinir; dışa aktarılan dosyayı içe aktararak geri alırsın.

## Diğer dosyalar

| Dosya | İçerik |
|---|---|
| `private/REVIEW_QUEUES.csv` | Beş kuyruk, sıra ve riskler |
| `private/YONETICI_OZETI_TR.md` | Kısa özet ve bekleyen kararlar |
| `private/correspondence/OKU_BENI.md` | 31 yazar mektubu taslağı, öncelik ve gönderim kuralları |
| `private/correspondence/ONCELIKLI_15_MEKTUP_OZETI.md` | İlk 15 mektubun kısa özeti |
| `private/hiba/HIBA_DENETIM_RAPORU.md` | Yayındaki 50 HIBA vakasının etik muafiyet denetimi |
| `private/case-d20261224-12/DUZELTME_RAPORU.md` | Yayındaki vakanın hazır düzeltmesi ve yama dosyası |
| `private/MEVCUT_VAKA_DENETIMI_case-d20261224-12.md` | Düzeltmeden önceki denetim |
| `private/TIBBI_KANIT_TAMAMLAMA_RAPORU.md` | Kanıt sonuçları ve değişen metinler |
| `private/TAKE_HOME_EVIDENCE_AUDIT.csv` | “Akılda kalsın” cümleleri, kaynak ve pasaj |
| `private/EVIDENCE_AUDIT_BEFORE_AFTER.csv` | 94 zayıf ifadenin öncesi ve sonrası |
| `private/MEDICAL_REFERENCE_AUDIT.csv` | 315 ifadenin tümü, kaynak ve pasaj |
| `private/CONSENT_LICENCE_EVIDENCE_REGISTER.csv` | Onam ve lisans kaydı |
| `private/LANGUAGE_EDIT_LOG.csv` | Dil düzeltmeleri, eski ve yeni metin |
| `SCORE_COMPARISON.csv` | Puan karşılaştırması ve 90'ın altında kalma nedeni |
| `TEST_SONUCLARI.txt` | Otomatik testler |
