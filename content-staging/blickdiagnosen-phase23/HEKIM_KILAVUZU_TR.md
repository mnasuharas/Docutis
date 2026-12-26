# Hekim kılavuzu: ilk inceleme oturumu

Eğitim amaçlı taslaktır. Hiçbir vaka onaylı değildir; kararı yalnızca hekim verir.

## Başlangıç

1. ZIP dosyasını tümüyle bir klasöre çıkar. ZIP içinden açma.
2. `INCELEMEYI_BASLAT.html` dosyasını Chrome veya Edge ile aç. İnternet gerekmez. Yalnızca DOI, PubMed ve PMC bağlantıları internet ister.
3. Sağ panelde hekim bilgilerini kaydet. Yayındaki profilini tek düğmeyle doldurabilirsin.
4. İlk oturumun on vakası açık gelir. Klasörün yerini ve tarayıcıyı değiştirme: kararlar bu tarayıcıda saklanır. Gizli pencere kullanma.

## 2.3.2'de karar verdiysen

- Aynı tarayıcıda eski kararların ilk açılışta kendiliğinden kopyalanır. Eski kayıt silinmez.
- Kopyalanmazsa: 2.3.2'yi aç, “Verileri taşı” → “Kararları dışa aktar”, sonra dosyayı 2.3.3'te içe aktar.
- “Verileri taşı” → “Önceki kararların durumu” hangi kararların geçerli kaldığını gösterir. Metni değişen 14 vaka yeniden inceleme ister: p23-014, 018, 029, 035, 037, 038, 041, 056, 057, 068, 069, 070, 096, 100.
- 2.3.3'te karar vermeye başladıktan sonra 2.3.2'de devam etme. 2.3.2 yeni dosyaları okuyamaz.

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
- p23-059 aday havuzunda değil; yalnızca arşiv olarak görünür ve karar kabul etmez.
- D vakaları onaylanamaz. Düzeltme veya ek kanıt isteyebilirsin.
- Yarıda kalan form ve açık düzenleme geri gelir. Beyan kutusunu yeniden işaretlemen gerekir.

## İki hekimli vakalar (C)

İkinci hekim henüz belirlenmedi; 33 YEŞİL C vakası bekliyor.

1. Her hekim kendi adıyla ayrı oturum açar. Pano her hekime kalıcı bir kimlik numarası verir.
2. En iyisi: ikinci hekim paketi kendi bilgisayarında açar ve dışa aktardığı dosyayı sana verir. Aynı bilgisayarda önce “Oturumu bitir” düğmesine bas.
3. Başka bir hekimin kararı varsa pano, ikinci hekim kendi kararını kaydedene kadar ne varlığını ne içeriğini gösterir. Eski sürüme ait bir karar da gizli kalır.
4. Kararlar farklıysa vaka “Hekimler farklı karar verdi” durumuna geçer. Konuşun, sonucu ve gerekçeyi yazın. Bu kayıt onay sayılmaz; ardından her iki hekim yeniden karar verir.
5. Aynı hekim aynı sürümü iki kez onaylayamaz. İki onay için iki farklı kişi gerekir.

**Sınır:** Ad ve kimlik elle girilir; pano kişinin gerçekten o hekim olduğunu doğrulayamaz. Gizleme de yalnızca iş akışı desteğidir: dışa aktarılan dosyayı açan kişi kararları okuyabilir. Dosyayı ikinci hekime kararından önce verme.

## Yedek

Her oturum sonunda “Verileri taşı” → “Kararları dışa aktar”. Dosya özel notları ve kararları içerir: herkese açık depoya veya paylaşılan klasöre koyma. Tarayıcı verilerini silersen kararlar da silinir; dışa aktarılan dosyayı içe aktararak geri alırsın.

## Diğer dosyalar

| Dosya | İçerik |
|---|---|
| `private/REVIEW_QUEUES.csv` | Beş kuyruk, sıra ve riskler |
| `private/YONETICI_OZETI_TR.md` | Kısa özet ve bekleyen kararlar |
| `private/correspondence/OKU_BENI.md` | 31 yazar mektubu taslağı, öncelik ve gönderim kuralları |
| `private/MEVCUT_VAKA_DENETIMI_case-d20261224-12.md` | Yayındaki kiraz anjiyomu vakasının denetimi ve öneri |
| `private/TIBBI_KANIT_TAMAMLAMA_RAPORU.md` | Kanıt sonuçları ve değişen metinler |
| `private/TAKE_HOME_EVIDENCE_AUDIT.csv` | “Akılda kalsın” cümleleri, kaynak ve pasaj |
| `private/EVIDENCE_AUDIT_BEFORE_AFTER.csv` | 94 zayıf ifadenin öncesi ve sonrası |
| `private/MEDICAL_REFERENCE_AUDIT.csv` | 315 ifadenin tümü, kaynak ve pasaj |
| `private/CONSENT_LICENCE_EVIDENCE_REGISTER.csv` | Onam ve lisans kaydı |
| `private/LANGUAGE_EDIT_LOG.csv` | Dil düzeltmeleri, eski ve yeni metin |
| `SCORE_COMPARISON.csv` | Puan karşılaştırması ve 90'ın altında kalma nedeni |
| `TEST_SONUCLARI.txt` | Otomatik testler |
