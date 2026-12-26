import os, zipfile
from xml.sax.saxutils import escape

OUT_DIR = "/home/antigravity/docutis-audit-v24/research-staging/academy-system-audit"

def col_letter(idx):
    s = ""
    idx += 1
    while idx > 0:
        idx, rem = divmod(idx - 1, 26)
        s = chr(65 + rem) + s
    return s

def write_xlsx(filepath, sheets):
    """Write a standards-compliant OpenXML .xlsx workbook using Python stdlib only."""
    shared_strings = []
    ss_map = {}

    def intern(val):
        s = "" if val is None else str(val)
        if s not in ss_map:
            ss_map[s] = len(shared_strings)
            shared_strings.append(s)
        return ss_map[s]

    sheet_xmls = []
    for title, headers, rows, widths in sheets:
        cols_xml = "".join(
            f'<col min="{i+1}" max="{i+1}" width="{w}" customWidth="1"/>'
            for i, w in enumerate(widths)
        )
        rows_xml = []
        all_rows = [headers] + rows
        for r_idx, row in enumerate(all_rows, start=1):
            style = "1" if r_idx == 1 else "2"
            cells = []
            for c_idx, val in enumerate(row):
                ref = f"{col_letter(c_idx)}{r_idx}"
                si = intern(val)
                cells.append(f'<c r="{ref}" t="s" s="{style}"><v>{si}</v></c>')
            ht = ' ht="24" customHeight="1"' if r_idx == 1 else ""
            rows_xml.append(f'<row r="{r_idx}"{ht}>{"".join(cells)}</row>')
        last_ref = f"{col_letter(len(headers)-1)}{len(all_rows)}"
        sheet_xml = (
            '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
            '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
            '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>'
            f'<cols>{cols_xml}</cols>'
            f'<sheetData>{"".join(rows_xml)}</sheetData>'
            f'<autoFilter ref="A1:{last_ref}"/>'
            '</worksheet>'
        )
        sheet_xmls.append((title, sheet_xml))

    ss_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        f'<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="{len(shared_strings)}" uniqueCount="{len(shared_strings)}">'
        + "".join(f'<si><t xml:space="preserve">{escape(s)}</t></si>' for s in shared_strings)
        + '</sst>'
    )

    styles_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
        '<fonts count="2">'
        '<font><sz val="10"/><name val="Calibri"/></font>'
        '<font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>'
        '</fonts>'
        '<fills count="3">'
        '<fill><patternFill patternType="none"/></fill>'
        '<fill><patternFill patternType="gray125"/></fill>'
        '<fill><patternFill patternType="solid"><fgColor rgb="FF0D6A63"/><bgColor indexed="64"/></patternFill></fill>'
        '</fills>'
        '<borders count="2">'
        '<border><left/><right/><top/><bottom/><diagonal/></border>'
        '<border><left style="thin"><color rgb="FFD9E0E3"/></left><right style="thin"><color rgb="FFD9E0E3"/></right>'
        '<top style="thin"><color rgb="FFD9E0E3"/></top><bottom style="thin"><color rgb="FFD9E0E3"/></bottom><diagonal/></border>'
        '</borders>'
        '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
        '<cellXfs count="3">'
        '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
        '<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>'
        '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>'
        '</cellXfs></styleSheet>'
    )

    wb_sheets = "".join(
        f'<sheet name="{escape(t[:31])}" sheetId="{i+1}" r:id="rId{i+1}"/>'
        for i, (t, _) in enumerate(sheet_xmls)
    )
    workbook_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" '
        'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
        f'<sheets>{wb_sheets}</sheets></workbook>'
    )
    wb_rels = "".join(
        f'<Relationship Id="rId{i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet{i+1}.xml"/>'
        for i in range(len(sheet_xmls))
    ) + (
        f'<Relationship Id="rId{len(sheet_xmls)+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'
        f'<Relationship Id="rId{len(sheet_xmls)+2}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/>'
    )
    wb_rels_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        f'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">{wb_rels}</Relationships>'
    )
    ct_sheets = "".join(
        f'<Override PartName="/xl/worksheets/sheet{i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'
        for i in range(len(sheet_xmls))
    )
    content_types_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
        '<Default Extension="xml" ContentType="application/xml"/>'
        '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'
        f'{ct_sheets}'
        '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'
        '<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/>'
        '</Types>'
    )
    root_rels_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>'
        '</Relationships>'
    )

    with zipfile.ZipFile(filepath, "w", zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("[Content_Types].xml", content_types_xml)
        zf.writestr("_rels/.rels", root_rels_xml)
        zf.writestr("xl/workbook.xml", workbook_xml)
        zf.writestr("xl/_rels/workbook.xml.rels", wb_rels_xml)
        zf.writestr("xl/styles.xml", styles_xml)
        zf.writestr("xl/sharedStrings.xml", ss_xml)
        for i, (_, xml) in enumerate(sheet_xmls):
            zf.writestr(f"xl/worksheets/sheet{i+1}.xml", xml)

# 1. BUG-INVENTORY.xlsx
bug_headers = [
    "Hata ID", "Önem (P0-P3)", "Etkilenen Modül", "Yeniden Üretim Adımları",
    "Beklenen Davranış", "Gerçekleşen Davranış", "Kanıt",
    "Önerilen Çözüm", "Tahmini Efor", "Bağımlılıklar"
]
bug_rows = [
    [
        "BUG-001", "P0", "Vaka Kütüphanesi / Focus / Genel Pratik",
        "1. main (6f6fc48) üzerinde case-d20261224-12 kaydını aç.\n2. Kaydedilen tanı ve kategoriyi kaynak yayınla karşılaştır.",
        "Vaka doğru biçimde benign vasküler lezyon olarak sınıflandırılmalıdır.",
        "Canlı main üzerinde case-d20261224-12 hatalı sınıflandırma taşımaktadır.",
        "PR #317 diff & tests/diversity-batch.test.js (CI: SUCCESS, MERGEABLE).",
        "PR #317'yi hekim doğrulaması sonrası main dalına birleştir.",
        "0.25 gün (inceleme + merge)", "PR #317; PR #314 ile focus-app.js/general-practice-app.js çakışma kontrolü"
    ],
    [
        "BUG-002", "P1", "Saç ve Tırnak Vakaları (hairnail-case-data.js)",
        "1. main üzerinde hn-hair-03 ve hn-hair-04 vakalarını aç.\n2. Klinik panel ve kaynak bilgilerini incele.",
        "Her saç/tırnak vakası doğru klinik paneli ve kaynak atıfını göstermelidir.",
        "hn-hair-03 ve hn-hair-04 yanlış panel/kaynak verisi içermektedir.",
        "PR #315 diff (hn-hair-03-clinical.webp, hn-hair-04-clinical.webp, hair-data.js, THIRD_PARTY_LICENSES.md; CI: SUCCESS).",
        "PR #315'i inceleyip main dalına birleştir.",
        "0.25 gün", "PR #315; index.html sürüm damgası"
    ],
    [
        "BUG-003", "P1", "Tüm Görsel Modüller (Lisans & Atıf Uyumluluğu)",
        "1. Atlas, Contrastive, Dermoskopi Atlası, Quiz, Hair/Nail, Pink Case ekranlarını aç.\n2. Görsel altında yazar, kaynak URL, lisans ve değişiklik notlarını kontrol et.",
        "Her tıbbi fotoğrafın tam lisans ve atıf bilgisi modül içinde görünür olmalıdır.",
        "Bazı görsel modüllerde atıf/lisans alanları eksik veya kısmi gösterilmektedir.",
        "PR #316 (20 dosya, tests/image-credits.test.js; CI: SUCCESS).",
        "PR #316'yı #314 ve #315 sonrası rebase edip birleştir.",
        "0.5 gün", "PR #316; index.html, atlas-app.js, general-practice-app.js çakışma çözümü"
    ],
    [
        "BUG-004", "P1", "Çapraz Modül Öğrenme Bütünlüğü (learning-history.js)",
        "1. localStorage temizle.\n2. Atlas'ta case-g26-01 vakasını aç (expose).\n3. DOCUTIS_HISTORY.status('case-b20261202-12').blind değerini sorgula.",
        "Aynı lezyonu gösteren doğrulanmış çift (doi:10.3390/life14060659 Fig 2a/b) kör değerlendirme dışı kalmalıdır (blind: false).",
        "Canlı main üzerinde duplicate_b20261202_12_blind === true dönüyor; aynı lezyon iki kez kör sayılıyor.",
        "live-audit-results.json (integrity.duplicate_lesion_on_main) & independent-regression.test.js.",
        "PR #314'ü (lesion-identity.js) birleştir; PLE ve Differential Trainer dallarındaki paralel lezyon tablolarını tek kaynağa bağla.",
        "0.5 gün", "PR #314; ilk yük bütçesi (298.3/300 KB) kontrolü"
    ],
    [
        "BUG-005", "P1", "Performans — Soğuk Derin Bağlantı CLS (Focus & Atlas)",
        "1. #focusModule veya ?condition=cutaneous-melanoma#atlasModule adresini soğuk yükle.\n2. PerformanceObserver layout-shift değerini ölç.",
        "CLS < 0.10 (Core Web Vitals 'İyi' eşiği) olmalıdır.",
        "Ölçülen CLS: Home 0.1842, Focus 1.1929, Melanom Atlası 1.5170 (tembel yüklenen CSS/JS sonrası geç yerleşim kayması).",
        "live-audit-results.json (phase_f_performance.focus.cls=1.1929, atlas_melanoma.cls=1.517).",
        "Modül kabuklarına sabit min-height iskelet yer tutucu ve kritik CSS kuralları ekle; görsel kapsayıcılara aspect-ratio tanımla.",
        "1 gün", "index.html ilk yük bütçesi <= 300 KB sınırı"
    ],
    [
        "BUG-006", "P2", "Performans — İlk Yük Bütçesi Marjı (index.html)",
        "1. index.html içindeki eager script ve stylesheet'lerin toplam gzip boyutunu ölç.",
        "Gelecek PR'lar için en az 15–25 KB güvenlik payı bulunmalıdır.",
        "Mevcut ölçüm: 298.3 KB / 300.0 KB gzip (yalnızca 1.7 KB boşluk) ve 10/10 eager stylesheet (0 boşluk).",
        "Doğrudan ölçüm (Node zlib gzip): eager_scripts=25, eager_stylesheets=10, gzipped_kb=298.3.",
        "Kritik olmayan eager verileri (ör. praxis-catalog-data.js) tembel yüklemeye taşı veya tek CSS paketiyle konsolide et.",
        "1 gün", "tests/first-load-budget.test.js; PR #314 ve #316"
    ],
    [
        "BUG-007", "P2", "Erişilebilirlik & Mobil — Dokunma Hedefi Boyutları (<24px / <44px)",
        "1. 390×844 mobil görünümde Home, Focus, Atlas, Quiz ve Clinician Workbench ekranlarını aç.\n2. Görünür etkileşimli öğelerin getBoundingClientRect() boyutlarını ölç.",
        "Tüm etkileşimli öğeler en az 24×24px (WCAG 2.2 AA 2.5.8), mobilde tercihen 44×44px (iOS HIG) olmalıdır.",
        "24px altı hedefler: Home (7), Focus (11), Melanom Atlas (11), BCC Atlas (21), Quiz (14), Clinician WB (17). 44px altı: 12–38 öğe.",
        "live-audit-results.json (phase_g_accessibility.*.targetsUnder24px / targetsUnder44px).",
        "Alt bilgi bağlantıları, Atlas içindekiler hapları ve inceleyici ikon düğmelerine min-height/min-width >= 24px (mobilde 44px) uygula.",
        "1 gün", "style.css, academy-modules.css, clinician-review.css"
    ],
    [
        "BUG-008", "P2", "Erişilebilirlik — Atlas Galeri Düğmeleri Erişilebilir Eylem Etiketi",
        "1. Melanom/BCC/Nevüs Atlas sayfasını ekran okuyucu veya DOM inceleyiciyle aç.\n2. .aca-gallery-btn düğmelerini kontrol et.",
        "Her galeri düğmesi hem görsel açıklamasını hem de eylemi ('Görseli inceleyicide aç') belirten aria-label taşımalıdır.",
        "10–11 adet .aca-gallery-btn düğmesinde açık eylem aria-label özniteliği bulunmuyor.",
        "live-audit-results.json (phase_g_accessibility.atlas_melanoma.unlabeledSample).",
        "atlas-app.js içinde .aca-gallery-btn öğelerine EN/TR/DE eylem aria-label ekle.",
        "0.25 gün", "atlas-app.js"
    ],
    [
        "BUG-009", "P2", "Çapraz Modül Bütünlüğü — Yer İmi (Bookmark) Parçalanması",
        "1. Focus'ta bir vakayı yer imlerine ekle (docutis-ac-saved-cases-v1).\n2. İlk Bakışta Tanı (Blickdiagnosen) veya Referans Kütüphanesi'ne geç.",
        "Kaydedilen vakalar tüm eğitim modüllerinde tutarlı görünmelidir.",
        "Yer imleri yalnızca Focus içinde okunuyor; Blickdiagnosen'da yer imi ekleme/gösterme yok.",
        "Storage key taraması: docutis-ac-saved-cases-v1 yalnızca academy-continuity.js ve focus-app.js tarafından kullanılıyor.",
        "Ortak yer imi adaptörünü (academy-continuity.js) Blickdiagnosen geri bildirim ekranına bağla.",
        "0.5 gün", "blick.js, academy-continuity.js"
    ],
    [
        "BUG-010", "P2", "Çapraz Modül Bütünlüğü — 20+ Parçalı localStorage Anahtarı",
        "1. Tüm modülleri gez ve localStorage anahtarlarını listele.",
        "Kullanıcı ilerleme verisi tek bir sürüm şeması altında yedeklenebilir/sıfırlanabilir olmalıdır.",
        "20'den fazla ayrı anahtar (docutis-learning-v2, docutis-weak-spot-v1, docutis-blick-v1, docutis-insitu-v1, docutis-*-revisit-v1 vb.) paralel yaşamaktadır.",
        "git grep localStorage taraması (Phase A/C/H).",
        "Personal Learning Engine entegrasyonunda docutis-learning-v2'yi tek olay kaynağı yap; eski anahtarlar için salt-okunur göç katmanı koru.",
        "2 gün", "research/personal-learning-engine-v01"
    ],
    [
        "BUG-011", "P2", "Performans — Clinician Review Workbench 5.85 MB İlk Yükleme",
        "1. clinician-review-workbench.html sayfasını aç.\n2. Ağ aktarım boyutunu ve JS yığın belleğini ölç.",
        "Yalnızca vaka indeksi yüklenip seçilen vaka case-chunks/*.js üzerinden tembel yüklenmelidir (< 500 KB).",
        "Monolitik case-data.js yüklendiği için 5851 KB aktarım ve 16.31 MB JS heap kullanılıyor.",
        "live-audit-results.json (phase_f_performance.clinician_wb: transferKb=5851, heapMb=16.31).",
        "clinician-review-workbench.html içinde case-index.js + on-demand case-chunks/*.js yükleyicisine geç.",
        "0.5 gün", "clinician-review.js, case-loader.js"
    ],
    [
        "BUG-012", "P2", "Erişilebilirlik — prefers-reduced-motion Eksikliği (Yeni CSS Dosyaları)",
        "1. Tüm CSS dosyalarında prefers-reduced-motion medya sorgusunu tara.",
        "Hareket azaltma tercihi tüm modüllerde geçiş/animasyonları devre dışı bırakmalıdır.",
        "style.css, studio.css, praxis-pilot.css, insitu.css destekliyor; academy.css, academy-modules.css, blick.css, annotation-workbench.css, clinician-review.css içermiyor.",
        "live-audit-results.json (phase_g_accessibility.prefers_reduced_motion_css).",
        "İlgili 5 CSS dosyasına @media (prefers-reduced-motion: reduce) bloğu ekle.",
        "0.25 gün", "academy.css, academy-modules.css, blick.css"
    ],
    [
        "BUG-013", "P3", "Mobil UX — iPhone Safe-Area Eksikliği (Standalone Modüller)",
        "1. Tüm CSS dosyalarında safe-area-inset kullanımını tara.",
        "iPhone çentik/Dynamic Island ve alt gösterge için tüm sayfalarda safe-area-inset kullanılmalıdır.",
        "blick.css, academy-modules.css, annotation-workbench.css ve clinician-review.css içinde safe-area-inset tanımlı değil.",
        "live-audit-results.json (phase_d_mobile_matrix.safe_area_css).",
        "Header, sabit alt çubuklar ve tam ekran diyaloglara env(safe-area-inset-top/bottom) ekle.",
        "0.25 gün", "blick.css, academy-modules.css"
    ],
    [
        "BUG-014", "P3", "Teknik Borç — Referanssız 8 Yerelleştirilmiş Şematik SVG",
        "1. assets/media içindeki tüm görselleri kod tabanındaki referanslarla karşılaştır.",
        "Yerelleştirilmiş TR/DE şematik SVG'ler dil seçimine göre kullanılmalı veya gereksizse temizlenmelidir.",
        "8 adet *-schematic.de.svg ve *-schematic.tr.svg dosyası (0.02 MB) diskte bulunuyor ancak hiçbir JS/HTML tarafından çağrılmıyor.",
        "Statik varlık taraması (unused_assets_count: 8).",
        "Dil seçimine göre TR/DE şematik SVG'leri bağla veya arşivle.",
        "0.5 gün", "media-data.js, app.js"
    ]
]

write_xlsx(
    os.path.join(OUT_DIR, "BUG-INVENTORY.xlsx"),
    [("Hata Envanteri", bug_headers, bug_rows, [11, 12, 26, 36, 30, 34, 30, 34, 16, 28])]
)

# 2. TRANSLATION-AUDIT.xlsx
tr_headers = [
    "ID", "Dil", "Etkilenen Dosya", "Modül", "Mevcut Metin",
    "Önerilen Metin", "Sorun Türü", "Önem", "Klinik / Terminoloji Notu"
]
tr_rows = [
    [
        "TR-001", "TR", "clinician-review-workbench.html", "Hekim İnceleme Alanı",
        "<a href=\"index.html#focusModule\">Focus</a>",
        "Focus (marka adı tutarlı) — ancak aria-label=\"Docutis Focus vaka çalışmasına dön\" eklenmeli",
        "Erişilebilirlik / Dil Tutarlılığı", "P3",
        "Focus ürün adı olarak korunabilir; ekran okuyucu etiketi Türkçe olmalıdır."
    ],
    [
        "TR-002", "TR", "atlas-app.js", "Hastalık Atlası (Galeri)",
        "<button class=\"aca-gallery-btn\"> (eylem etiketi yok)",
        "aria-label=\"Görseli ortak inceleyicide aç\"",
        "Eksik Erişilebilirlik Çevirisi", "P2",
        "Kör değerlendirme dışı Atlas galerilerinde düğme eylemi Türkçe bildirilmelidir."
    ],
    [
        "TR-003", "DE", "atlas-app.js", "Krankheitsatlas (Galerie)",
        "<button class=\"aca-gallery-btn\"> (kein Aktionslabel)",
        "aria-label=\"Bild im gemeinsamen Viewer öffnen\"",
        "Fehlende A11y-Übersetzung", "P2",
        "Natürliche deutsche Fachsprache für den Bildbetrachter."
    ],
    [
        "TR-004", "TR", "focus-app.js", "Focus Geri Bildirim",
        "Tanısal sınırlar ve özgüllük uyarısı",
        "Tanısal sınırlar ve özgüllük sınırı (veya: Görsel değerlendirme sınırları)",
        "Üslup / Doğal Türkçe", "P3",
        "'Özgüllük uyarısı' anlaşılır olmakla birlikte klinik eğitimde 'Tanısal sınırlar' daha akıcıdır."
    ],
    [
        "TR-005", "TR", "media-data.js / assets/media/", "Şematik Görseller",
        "TR modunda İngilizce *-schematic.svg yükleniyor (melanoma-abcde-schematic.tr.svg kullanılmıyor)",
        "TR seçildiğinde assets/media/*-schematic.tr.svg kullanılmalı",
        "Kullanılmayan Yerelleştirilmiş Varlık", "P2",
        "4 adet hazır Türkçe şematik SVG mevcut ancak uygulamaya bağlı değil."
    ],
    [
        "TR-006", "DE", "media-data.js / assets/media/", "Schematische Grafiken",
        "Im DE-Modus wird die englische *-schematic.svg geladen (*-schematic.de.svg ungenutzt)",
        "Im DE-Modus assets/media/*-schematic.de.svg einbinden",
        "Ungenutzte lokalisierte Grafik", "P2",
        "4 fertige deutsche Schemata liegen vor, werden aber nicht referenziert."
    ],
    [
        "TR-007", "TR", "index.html / studio.js", "Navigasyon (İlk Bakışta Tanı)",
        "İlk Bakışta Tanı (PR #313 ile düzeltildi — doğrulandı)",
        "Değişiklik gerekmiyor (PR #313 ile canlı main'de doğrulandı)",
        "Doğrulanan Düzeltme", "Bilgi",
        "blickdiagnosen.html başlığı ve ana sayfa bağlantısı TR'de tutarlı: 'İlk Bakışta Tanı'."
    ],
    [
        "TR-008", "DE", "dermoscopy-atlas-app.js", "Dermatoskopie-Atlas",
        "Bildartefakt / Nicht-Läsions-Merkmal",
        "Bildartefakt / läsionsfremdes Merkmal",
        "Deutsche Fachsprache", "P3",
        "'läsionsfremdes Merkmal' klingt im deutschsprachigen dermatologischen Kontext idiomatischer."
    ],
    [
        "TR-009", "TR", "reasoning-pilot-data.js", "Klinik Muhakeme Pilotu",
        "Taslak eğitim sentezi (incelenmedi)",
        "Taslak eğitim sentezi (hekim incelemesi bekliyor)",
        "Yönetişim Tutarlılığı", "P3",
        "Diğer modüllerdeki 'hekim incelemesi bekliyor' ifadesiyle birebir hizalanır."
    ],
    [
        "TR-010", "EN/TR/DE", "research-staging/learning-engine & differential-trainer", "Araştırma Dalları (Gelecek Entegrasyon)",
        "Her araştırma dalı kendi ayrı i18n/{en,tr,de}.js sözlüğünü tutuyor",
        "Ortak terminoloji sözlüğü (locale.js / differential-locale.js) ile birleştirilmeli",
        "Mimari Çeviri Parçalanması", "P2",
        "Entegrasyon öncesi aynı hastalık/patern adlarının 3 farklı sözlükte çelişmesini önler."
    ]
]

write_xlsx(
    os.path.join(OUT_DIR, "TRANSLATION-AUDIT.xlsx"),
    [("Çeviri Denetimi", tr_headers, tr_rows, [10, 10, 30, 26, 36, 38, 24, 10, 38])]
)

print("Generated BUG-INVENTORY.xlsx and TRANSLATION-AUDIT.xlsx successfully.")
