# Özet: Ayırıcı Tanı Eğitmeni v0.1

> DRAFT — CLINICIAN REVIEW REQUIRED (Taslak – klinisyen incelemesi gerekli)

Prototip çalışıyor ve yerel olarak incelenebilir. Tıbbi içeriğin hiçbiri henüz bir klinisyen tarafından incelenmedi; bu nedenle yayına hazır değil.

## Sayılar

| Konu | Sonuç |
|---|---|
| İncelenen kayıt | 492 (223 olgu, 229 ISIC görüntüsü, 40 diğer kayıt) |
| Uygun karşılaştırma | 52 |
| Uygulanan karşılaştırma | 20 (16 mevcut kayıttan, 4 yeni) |
| Yedekte bekleyen uygun karşılaştırma | 32 |
| Uygun bulunmayan mevcut karşılaştırma | 33 |
| Ertelenen (inflamatuvar, enfeksiyöz, oral) | 24 |
| Tanı grubu | 15 |
| Alıştırma | 58 |

Kayıtların tümü betikle okundu ve sınıflandırıldı. Görüntülerin hepsine tek tek bakılmadı; uygulanan çiftlerin ve yakın adayların görüntüleri incelendi. Yedekteki çiftler yalnızca kayıt düzeyinde değerlendirildi.

## Modlara göre alıştırmalar

| Mod | Alıştırma |
|---|---|
| A: Yan yana karşılaştırma | 13 |
| B: Ayırt ettirici ipucunu bul | 13 |
| C: Rehberli karşılaştırma (puansız) | 20 |
| D: Tanısal belirsizlik | 12 (7 belirsiz, 5 ayrılabilir) |

20 karşılaştırmanın 13’ünde kayıtlı bir bulgu taraflardan birini destekliyor. 7’sinde görüntüler güvenilir bir ayrıma izin vermiyor; uygulama bunu açıkça söylüyor.

## Klinik inceleme

- 20 çiftin tümü ve üç dildeki metinler incelenmeli.
- Önce şu dört çift: ddx-011, ddx-013, ddx-016, ddx-017. Bunlarda en az bir tarafın histopatolojisi belgelenmemiş.
- Literatürde yalnızca PubMed özetleri okundu. Sayılar yayından önce tam metinlerle karşılaştırılmalı.
- Ayrıntılı sorular ve onay tablosu: `CLINICIAN-REVIEW-QUEUE.md`.

## Eksik içerik

İstenen iki karşılaştırma mevcut olgularla kurulamadı:

- **Bowen hastalığı – yüzeyel BHK:** Uygun dermoskopik çift yok.
- **Tromboze anjiyom – melanom:** Tromboze olarak etiketlenmiş olgu yok. Yerine anjiyokeratom kullanıldı ve bu açıkça belirtildi.

Keratoakantom, subungual hemoraji ve tırnak melanomu için daha güçlü doğrulanmış olgular gerekiyor. Öncelikli liste: `CONTENT-GAPS.md`.

## Mevcut olgularda fark edilenler

Bu kayıtlar değiştirilmedi:

- `case-g26-01` ile `case-b20261202-12` ve `case-g26-02` ile `case-b20261202-13` aynı kaynak şekil panellerini kullanıyor, ancak ayrı olgu sayılıyor.
- `case-x20261203-02` kaydındaki “daha koyu kenar” ifadesi görüntüyle tam örtüşmüyor olabilir.

## Testler

- Modülün testleri: 35/35 başarılı (18 veri ve mantık, 17 tarayıcı).
- Deponun mevcut testleri: 685/685 başarılı.
- Yapılmayanlar: Safari, Firefox, gerçek telefon, iki parmakla yakınlaştırma ve ekran okuyucu testi.

## Yerel önizleme

Depo kök klasöründe:

```sh
git fetch origin research/differential-trainer-v01
git worktree add ../docutis-ddx origin/research/differential-trainer-v01
cd ../docutis-ddx
python3 -m http.server 8080
```

Adres: <http://localhost:8080/research-staging/differential-trainer/?lang=tr>

## Çalışma alanı

Çalışma ayrı bir Git worktree içinde ve `research/differential-trainer-v01` dalında yapıldı. Değişikliklerin tümü `research-staging/differential-trainer/` içinde. Birleştirme, yayın veya PR yapılmadı.

## Sınırlamalar

- Tanılar geliştirici araçlarıyla görülebilir; uygulama sınav için uygun değildir.
- Bazı kaynak görüntüler çok küçük (en küçüğü 272 piksel genişliğinde).
- Bu klasör `main` dalına alınırsa GitHub Pages üzerinden adresi bilen herkes açabilir. Onaya kadar araştırma dalında kalmalı.
