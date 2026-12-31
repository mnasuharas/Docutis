"""Offline editorial review. Never writes an image into a tracked directory."""
import argparse, base64, hashlib, html, json
from pathlib import Path
ROOT=Path(__file__).resolve().parent
def load(name):return json.loads((ROOT/name).read_text(encoding='utf8'))
queue=load('queue.json')
photos={x['id']:x for x in load('images.json')}
def gallery(folder):
    import io
    from PIL import Image
    esc=html.escape
    out=ROOT/'.scratch'
    out.mkdir(exist_ok=True)
    if out.is_symlink():raise ValueError('Refusing linked output directory')
    cards=[]
    for v in queue:
        p=photos.get(v['id'])
        body='<p>Kein geeigneter Bildvorschlag</p>'
        if p:
            src=folder/(v['id']+'.photo')
            image='<p>Datei lokal nicht vorhanden</p>'
            if src.is_file():
                raw=src.read_bytes()
                if hashlib.sha256(raw).hexdigest()!=p['sha256']:raise ValueError('Wrong source bytes for '+v['id'])
                fmt=Image.open(io.BytesIO(raw)).format
                if fmt not in ('JPEG','WEBP','PNG'):raise ValueError('Unexpected format')
                image='<img alt="Separates Publikationsbild zur Prüfung" src="data:image/'+fmt.lower()+';base64,'+base64.b64encode(raw).decode()+'">'
            body=f"""<p>{esc(p['pmcid'])} · Fig. {p['figure']} · {esc(p['panel'])}</p>
            {image}<p>{esc(p['teachingValue'])}</p><p>{esc(p['proposedCrop'])}</p>
            <details><summary>Herkunft und Rechte</summary><p>{esc(p['attribution'])}</p>
            <p>{esc(p['confirmationMethod'])}</p><p>{esc(p['consentLocation'])} · {esc(p['consentStatus'])}</p>
            <p>{esc(p['thirdParty'])}</p><code>{p['sha256']}</code></details>"""
        cards.append(f"""<article><small>{v['id']} · {esc(v['imageState'])}</small>
          <h2>{esc(v['diagnosis']['de'])}</h2><strong>Fremdes Lehrbild · andere Person</strong>{body}
          <details><summary>Fiktiver Verlauf und Prüffrage</summary><p>{esc(v['documentationDE'])}</p>
          <p>{esc(v['question']['de'])}</p></details></article>""")
    target=out/'review.html'
    if target.is_symlink():raise ValueError('Linked target')
    target.write_text("""<!doctype html><html lang="de"><meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'">
    <meta name="viewport" content="width=device-width,initial-scale=1"><title>Docutis · Interne Bildprüfung</title>
    <style>body{font:17px/1.52 system-ui;background:#edf3f2;color:#132e38;max-width:760px;margin:auto;padding:14px}
    article{padding:18px;margin:22px 0;border-radius:18px;background:white;overflow-wrap:anywhere}
    img{display:block;max-width:100%;height:auto;margin:auto}strong,small{color:#006b62}
    h2{line-height:1.22}summary{cursor:pointer;padding:14px 0}p{white-space:pre-line}</style>
    <h1>Interne Bildprüfung</h1><p>Keine Freigabe. Keine Weitergabe. Die Angaben im Lehrfall gehören nie zur abgebildeten Person.</p>"""
    +''.join(cards)+'</html>',encoding='utf8')
    print(target)

def sheet():
    from reportlab.pdfgen.canvas import Canvas
    from reportlab.pdfbase import pdfmetrics as fonts
    from reportlab.pdfbase.ttfonts import TTFont
    for name,style in [('R',''),('B','-Bold')]:
        fonts.registerFont(TTFont(name,'/usr/share/fonts/truetype/dejavu/DejaVuSans'+style+'.ttf'))
    c=Canvas(str(ROOT/'Review.pdf'),pagesize=(396,792),invariant=True)
    c.setTitle('Docutis | Wartezimmer • Ärztlicher Prüfbogen')
    ink='#173244';teal='#006D66';amber='#944B1F'
    for i,v in enumerate(queue):
        p=photos.get(v['id'])
        def line(y,s,size=12,font='R',color=ink,x=23):
            assert fonts.stringWidth(s,font,size)<=374-x,(v['id'],s)
            c.setFont(font,size);c.setFillColor(color);c.drawString(x,y,s)
        def wrap(y,s,size=13,font='R',color=ink):
            words=s.split()
            while words:
                part=words.pop(0)
                while words and fonts.stringWidth(part+' '+words[0],font,size)<349:
                    part+=' '+words.pop(0)
                line(y,part,size,font,color);y-=size*1.34
            return y
        c.bookmarkPage(v['id']);c.addOutlineEntry(v['id']+' '+v['diagnosis']['de'],v['id'])
        c.setFillColor(ink);c.rect(0,733,396,59,fill=1,stroke=0)
        line(757,'DOCUTIS    /    WARTEZIMMER',12,'B','#FFFFFF')
        line(757,f'{i+1:02d}   /   24',11,'B','#B2F2E2',307)
        line(708,v['id'].upper()+'    ·    FIKTIVER LEHRFALL',11,'B',teal)
        y=wrap(678,v['diagnosis']['de'],19,'B')-6
        line(y,'LERNZIEL',10,'B',teal)
        y=wrap(y-19,v['objective']['de'])-5
        line(y,'ÄRZTLICH PRÜFEN',10,'B',teal)
        y=wrap(y-19,v['question']['de'])-6
        line(y,'ZWEITER BLICK',10,'B',teal)
        y=wrap(y-19,v['second']['de'])-10
        c.setStrokeColor('#CADBD9');c.line(23,y,373,y)
        line(y-24,'BILDPRÜFUNG    /    ANDERE PERSON',10,'B',amber)
        y-=46
        if p:
            line(y,f"{p['pmcid']}    ·    Fig. {p['figure']}  {p['panel'].replace('whole','Gesamt').replace('upper right','oben rechts').replace('lower left','unten links')}    ·    CC BY 4.0",11,'B')
            y=wrap(y-21,p['reviewDE'],12)-4
            y=wrap(y,('Einwilligung widersprüchlich. Gesperrt.' if p['status']=='conflict hold' else 'Schriftliche Bildpublikationseinwilligung laut Artikel. Persönlich nachprüfen.'),10.5,'R',amber)-8
            for x,label,url in [(23,'Originalartikel',p['articleURL']),(205,'Ganze Abbildung',p['figureURL'])]:
                c.setFillColor(teal);c.roundRect(x,y-29,166,34,7,fill=1,stroke=0)
                line(y-16,label,12,'B','#FFFFFF',x+12)
                c.linkURL(url,(x,y-29,x+166,y+5),relative=0,thickness=0)
            y-=42
        else:
            y=wrap(y,'Kein passendes Bild. Neuen Fallbericht mit dokumentierter Einwilligung zur Bildpublikation und geeigneter Lizenz suchen.',13)
        assert y>145,(v['id'],y)
        for j,label in enumerate(['Klinik und Medikation geprüft','Bildrechte und Einwilligung geprüft','Identität und Bildausschnitt geprüft']):
            c.rect(24,124-23*j,11,11);line(125-23*j,label,11,'R',ink,44)
        c.setFillColor('#E9F3F1');c.rect(0,0,396,56,fill=1,stroke=0)
        line(33,'Entwurf zur Prüfung. Keine Freigabe.',11,'B',teal)
        line(15,'Keine Patientendaten aus der Abbildung ableiten.',10)
        c.showPage()
    c.save()

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--local',type=Path)
    p.add_argument('--pdf',action='store_true')
    args=p.parse_args()
    if args.pdf:sheet()
    else:gallery(args.local or ROOT/'.scratch')
