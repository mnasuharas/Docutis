#!/usr/bin/env python3
"""Phone-size review PDF in Turkish: one numbered picture per page with diagnosis, attribution, licence and
consent sentence. Needs Pillow and reportlab. The output must stay outside the repository.

  python3 wartezimmer-rare/tools/review_pdf.py /path/outside/the/repository/inceleme.pdf [--groups ABCD]
"""
import argparse, collections, json, pathlib
from xml.sax.saxutils import escape as e
from PIL import Image
from reportlab.lib.colors import HexColor
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import BaseDocTemplate, Frame, Image as Pic, PageBreak, PageTemplate, Paragraph, Spacer, KeepInFrame
from gallery import HERE, load, outside_repository

W, H, M = 420, 840, 22
INK, RED, GREY = HexColor('#141517'), HexColor('#c8101a'), HexColor('#5b5f66')
FONTS = pathlib.Path('/usr/share/fonts/truetype/dejavu')
for name, file in (('T', 'DejaVuSans.ttf'), ('TB', 'DejaVuSans-Bold.ttf')):
    pdfmetrics.registerFont(TTFont(name, str(FONTS / file)))
pdfmetrics.registerFontFamily('T', normal='T', bold='TB', italic='T', boldItalic='TB')
S = lambda n, size, lead, **k: ParagraphStyle(n, fontName=k.pop('font', 'T'), fontSize=size, leading=lead, textColor=k.pop('color', INK), **k)
title, h, body, small, meta = S('t', 20, 25, font='TB'), S('h', 15, 19, font='TB'), S('b', 11.5, 16, spaceAfter=5), S('s', 9.8, 13.2, color=GREY, spaceAfter=3), S('m', 10, 14, color=RED, font='TB')

TR = {
    'Acrodermatitis enteropathica': 'Akrodermatitis enteropatika', 'Calciphylaxis': 'Kalsifilaksi', 'Chromoblastomycosis': 'Kromoblastomikoz', 'Chronic discoid lupus erythematosus': 'Kronik diskoid lupus eritematozus',
    'Cutaneous B-cell lymphoma': 'Kutanöz B hücreli lenfoma', 'Cutaneous leishmaniasis': 'Kutanöz layşmanyaz', 'Cutaneous mastocytosis': 'Kutanöz mastositoz', 'Cutaneous polyarteritis nodosa': 'Kutanöz poliarteritis nodoza',
    'Cutaneous sarcoidosis': 'Kutanöz sarkoidoz', 'Darier disease': 'Darier hastalığı', 'Dermatitis herpetiformis': 'Dermatitis herpetiformis', 'Disseminated superficial porokeratosis': 'Dissemine süperfisyel porokeratoz',
    'Eosinophilic cellulitis (Wells)': 'Eozinofilik selülit (Wells)', 'Eosinophilic fasciitis': 'Eozinofilik fasiit', 'Eosinophilic granulomatosis with polyangiitis': 'Eozinofilik granülomatöz polianjiit', 'Epidermolysis bullosa acquisita': 'Edinsel epidermolizis bülloza',
    'Eruptive xanthomas': 'Erüptif ksantomlar', 'Erythema gyratum repens': 'Eritema giratum repens', 'Erythrodermic psoriasis': 'Eritrodermik psoriazis', 'Erythromelalgia': 'Eritromelalji', 'Extragenital lichen sclerosus': 'Ekstragenital liken skleroz',
    'Generalized pustular psoriasis': 'Yaygın püstüler psoriazis', 'Granuloma faciale': 'Granüloma fasiale', 'Hailey-Hailey disease': 'Hailey-Hailey hastalığı', 'IgA pemphigus': 'IgA pemfigus', 'Interstitial granulomatous dermatitis': 'İnterstisyel granülomatöz dermatit',
    'Kaposi sarcoma': 'Kaposi sarkomu', 'Linear IgA bullous dermatosis': 'Lineer IgA büllöz dermatoz', 'Livedoid vasculopathy': 'Livedoid vaskülopati', 'Lupus erythematosus tumidus': 'Lupus eritematozus tumidus', 'Lymphomatoid papulosis': 'Lenfomatoid papüloz',
    'Morphea': 'Morfea', 'Mucous membrane pemphigoid': 'Müköz membran pemfigoidi', 'Multicentric reticulohistiocytosis': 'Multisentrik retikülohistiyositoz', 'Necrobiosis lipoidica': 'Nekrobiyozis lipoidika', 'Necrobiotic xanthogranuloma': 'Nekrobiyotik ksantogranülom',
    'Necrolytic migratory erythema': 'Nekrolitik migratuvar eritem', 'Neutrophilic dermatosis of the dorsal hands': 'El sırtının nötrofilik dermatozu', 'Pemphigus foliaceus': 'Pemfigus foliaseus', 'Phaeohyphomycosis': 'Feohifomikoz', 'Pityriasis rubra pilaris': 'Pitiriyazis rubra pilaris',
    'Porokeratosis of Mibelli': 'Mibelli porokeratozu', 'Porphyria cutanea tarda': 'Porfiriya kutanea tarda', 'Pretibial myxedema': 'Pretibial miksödem', 'Primary cutaneous amyloidosis': 'Primer kutanöz amiloidoz', 'Primary cutaneous anaplastic large-cell lymphoma': 'Primer kutanöz anaplastik büyük hücreli lenfoma',
    'Pseudoxanthoma elasticum': 'Psödoksantoma elastikum', 'Reactive perforating collagenosis': 'Reaktif perforan kollajenoz', 'Scleredema': 'Skleredem', 'Scleromyxedema': 'Skleromiksödem', 'Sporotrichosis': 'Sporotrikoz',
    'Subacute cutaneous lupus erythematosus': 'Subakut kutanöz lupus eritematozus', 'Sweet syndrome': 'Sweet sendromu', 'Sézary syndrome': 'Sézary sendromu'}
KIND = {'Classic representative image': 'Klasik temsilî görünüm', 'Atypical variant': 'Atipik varyant', 'Differential comparison': 'Ayırıcı tanı karşılaştırması', 'Follow-up image': 'İzlem fotoğrafı', 'Histopathological support': 'Histopatolojik destek', 'Insufficient visual evidence': 'Yetersiz görsel kanıt'}
GROUP = {'A': 'A · Güçlü aday', 'B': 'B · Yararlı varyant', 'C': 'C · Onam ifadesi eksik', 'D': 'D · Reddedildi, çok küçük'}


def order(text):
    return text.replace('İ', 'Iz').replace('é', 'e').replace('ö', 'oz').replace('ü', 'uz')


def page(c, crop, n, total):
    with Image.open(crop) as im:
        im = im.convert('RGB'); im.thumbnail((1000, 1000)); small_file = crop.parent.parent / 'pdf' / crop.name
        small_file.parent.mkdir(exist_ok=True); im.save(small_file, quality=84)
        w, hh = im.size
    scale = min((W - 2 * M) / w, 370 / hh)
    p = c['publication']
    b = c['diagnosticBasis']
    basis = f'“{e(b["quote"][:330])}”' if 'quote' in b else e(b['summary']) + ' (kendi özetimiz)'
    doubt = 'explicit' not in c['consent']['level']
    text = [
        Paragraph(f'<a name="{c["id"]}"/>{e(GROUP[c["group"]])}', meta), Paragraph(f'{c["id"]} · {e(TR[c["disease"]])}', h), Spacer(1, 5), Pic(str(small_file), w * scale, hh * scale), Spacer(1, 6),
        Paragraph(f'<b>{KIND[c["imageClass"]]}</b>. {e(c["subtype"])}', body),
        Paragraph(f'{e(c["site"])}: {e(c["morphology"])}.', body),
        Paragraph(f'<b>Sınırları:</b> {e(c["limitations"])}', small),
        Paragraph('<b>Tanı dayanağı:</b> ' + basis, small),
        Paragraph(f'<b>Onam{" (yazılı denmiyor)" if doubt else ""}:</b> “{e(c["consent"]["quote"])}” ({e(c["consent"]["location"])})', small),
        Paragraph(f'<b>Lisans:</b> {e(c["licence"]["name"])}. <b>Mahremiyet:</b> {e(c["privacy"]["note"])}{" <b>Dikkatle bakılmalı.</b>" if c["privacy"]["needsReviewer"] else ""}', small),
        Paragraph(f'<b>Kaynak:</b> {e(c["attribution"])} <a href="{e(c["sourceUrl"])}" color="#c8101a">Makaleyi aç</a>', small),
    ]
    return [KeepInFrame(W - 2 * M, H - 2 * M - 22, text, mode='shrink'), PageBreak()]


def main():
    a = argparse.ArgumentParser(); a.add_argument('target'); a.add_argument('--groups', default='ABCD'); a = a.parse_args()
    target = outside_repository(a.target)
    slots = json.loads((HERE / 'simulations/photo-slots.json').read_text('utf8'))['slots']
    first = {s['disease']: i for i, s in enumerate(slots)}
    rows = sorted(load(target.parent / 'galeri', a.groups), key=lambda r: ('ABCD'.index(r[0]['group']), first.get(r[0]['disease'], 99), order(TR[r[0]['disease']]), r[0]['id']))
    n = collections.Counter(c['group'] for c, _ in rows)
    story = [Spacer(1, 30), Paragraph('Nadir dermatoloji', title), Paragraph('Klinik fotoğraf adayları, hekim incelemesi', h), Spacer(1, 14),
             Paragraph(f'{len(rows)} fotoğraf, {len({c["patient"] for c, _ in rows})} hasta, {len({c["disease"] for c, _ in rows})} hastalık. 31 Aralık 2026.', body),
             Paragraph('<b>Hiçbir fotoğraf onaylı değildir.</b> Ne hekim ne mahremiyet onayı kaydedildi. Dosya depoda değildir ve dağıtılmamalıdır.', body),
             Paragraph('<b>Nasıl bakılır:</b> Her sayfada bir fotoğraf var. Tanı uyuyor mu, görünüm öğretici mi, kişi tanınabilir mi? Kararlarını numarayla yazman yeterli, örneğin “WZR-029 uygun, WZR-033 hayır”.', body), Spacer(1, 6)]
    for g in 'ABCD':
        if n[g]: story.append(Paragraph(f'<b>{GROUP[g]}:</b> {n[g]} fotoğraf', body))
    story += [Paragraph('Önce 12 yeni Sprechstunde olgusunun hastalıkları, sonra diğerleri gelir. Kırpmalar öneridir. Bölge ve bulgu tarifleri ile alıntılar İngilizcedir.', small), PageBreak(), Paragraph('Hastalık dizini', h), Spacer(1, 6)]
    index = collections.defaultdict(list)
    for c, _ in rows: index[c['disease']].append(c)
    for d in sorted(index, key=lambda d: (first.get(d, 99), order(TR[d]))):
        story.append(Paragraph(f'{e(TR[d])}: ' + ', '.join(f'<a href="#{c["id"]}" color="#c8101a">{c["id"][4:]}{c["group"]}</a>' for c in index[d]), S('i', 9, 12.6)))
    gaps = [r['disease'] for r in json.loads((HERE / 'images/coverage.json').read_text('utf8')) if r['status'] == 'gap']
    story += [Spacer(1, 8), Paragraph('<b>Uygun fotoğraf bulunamadı:</b> ' + e(', '.join(gaps)), small), PageBreak()]
    for i, (c, crop) in enumerate(rows): story += page(c, crop, i + 1, len(rows))

    def foot(canvas, doc):
        canvas.setFont('T', 8); canvas.setFillColor(GREY); canvas.drawString(M, 14, 'Onaysız aday · yalnız inceleme için'); canvas.drawRightString(W - M, 14, str(doc.page))
    doc = BaseDocTemplate(str(target), pagesize=(W, H), title='Nadir dermatoloji, fotoğraf adayları', author='Docutis', leftMargin=M, rightMargin=M, topMargin=M, bottomMargin=M + 8)
    doc.addPageTemplates(PageTemplate(frames=[Frame(M, M + 8, W - 2 * M, H - 2 * M - 8, 0, 0, 0, 0)], onPage=foot))
    doc.build(story)
    print(target, round(target.stat().st_size / 1e6, 1), 'MB', len(rows), 'pictures')


if __name__ == '__main__':
    main()
