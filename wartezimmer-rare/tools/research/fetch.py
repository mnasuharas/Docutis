import sys,os,json,re,concurrent.futures as cf,urllib.request,urllib.error,time
import xml.etree.ElementTree as ET
B='https://pmc-oa-opendata.s3.amazonaws.com/'
def get(u,n=4):
    for i in range(n):
        try: return urllib.request.urlopen(B+u,timeout=40).read()
        except urllib.error.HTTPError as e:
            if e.code in(403,404): return None
        except Exception: time.sleep(1+i)
    return None
def meta(p):
    f=f'xml/{p}.json'
    if os.path.exists(f): return json.load(open(f))
    for v in (1,2,3):
        d=get(f'metadata/PMC{p}.{v}.json')
        if d:
            open(f,'wb').write(d); return json.loads(d)
XL='{http://www.w3.org/1999/xlink}'
tx=lambda e:re.sub(r'\s+',' ',''.join(e.itertext())).strip() if e is not None else ''
CONS=re.compile(r'[^.]*\b(consent|permission)[^.]*\.(?:\s*[^.]*(?:publi|photo|image)[^.]*\.)?',re.I)
def parse(p,m):
    f=f'xml/{p}.xml'
    if not os.path.exists(f):
        d=get(f"PMC{p}.{m['version']}/PMC{p}.{m['version']}.xml")
        if not d: return None
        open(f,'wb').write(d)
    r=ET.parse(f).getroot()
    lic=r.find('.//article-meta/permissions')
    if lic is None: lic=r.find('.//permissions')
    hrefs=[] if lic is None else sorted({(e.get(XL+'href') or (e.text or '')).strip() for e in lic.iter() if 'creativecommons' in ((e.get(XL+'href') or '')+(e.text or ''))})
    figs=[]
    for g in r.iter('fig'):
        gr=[x.get(XL+'href') for x in g.iter('graphic')]
        figs.append(dict(label=tx(g.find('label')),cap=tx(g.find('caption')),g=gr,perm=tx(g.find('permissions')) or ' '.join(tx(x) for x in g.iter('attrib'))))
    for e in r.iter():
        if e.tag in('p','title','fn','sec','label','caption','ref','notes'): e.tail=' ¶ '+(e.tail or '')
    full=re.sub(r'(?: ?¶ ?)+',' ¶ ',tx(r.find('body'))+' ¶ '+tx(r.find('back')))
    cons=[]
    for s in re.split(r'(?<=[.!?])\s+|\s*¶\s*',full+' ¶ '+tx(r.find('.//article-meta'))):
        if re.search(r'consent|permission',s,re.I) and s not in cons: cons.append(s[:500])
    au=[ (tx(a.find('name/surname'))+' '+tx(a.find('name/given-names'))).strip() for a in r.findall(".//article-meta/contrib-group/contrib[@contrib-type='author']")]
    return dict(pmc='PMC'+p,v=m['version'],pmid=m['pmid'],doi=m['doi'],title=m['title'],cit=m['citation'],lic=m['license_code'],lichref=hrefs,lictext=tx(lic)[:900],figs=figs,cons=cons[:14],authors=au,media=[x.split('?')[0].replace('s3://pmc-oa-opendata/','') for x in m['media_urls']],retracted=m['is_retracted'],journal=tx(r.find('.//journal-title')),n=len(full))
def run(p):
    m=meta(p)
    if not m: return dict(pmc='PMC'+p,lic=None)
    if m['license_code'] not in('CC BY','CC0','CC BY-SA'): return dict(pmc='PMC'+p,lic=m['license_code'],title=m['title'],doi=m['doi'],pmid=m['pmid'],cit=m['citation'])
    try: return parse(p,m) or dict(pmc='PMC'+p,lic=m['license_code'],err='noxml')
    except Exception as e: return dict(pmc='PMC'+p,lic=m['license_code'],err=str(e),title=m['title'])
if __name__=='__main__':
    ids=[]
    for a in sys.argv[2:]: ids+=re.findall(r'\d+',open(a).read())
    ids=list(dict.fromkeys(ids))
    out={}
    if os.path.exists(sys.argv[1]): out=json.load(open(sys.argv[1]))
    todo=[i for i in ids if 'PMC'+i not in out]
    with cf.ThreadPoolExecutor(8) as ex:
        for r in ex.map(run,todo): out[r['pmc']]=r
    json.dump(out,open(sys.argv[1],'w'),ensure_ascii=False)
    from collections import Counter
    print(len(ids),len(out),Counter(str(r.get('lic')) for r in out.values()),sum('err' in r for r in out.values()))
