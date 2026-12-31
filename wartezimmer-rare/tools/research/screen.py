import json,re,sys
db=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'db.json')); K=json.load(open('known-ids.json')); KD=set(K['doi']);KP=set(K['pmc']);KM=set(K['pmid'])
IMG=r'photo|image|picture|figure|illustration'
def consent(cons):
    best=('none','')
    for s in cons:
        l=s.lower()
        if 'consent' not in l and 'permission' not in l: continue
        if re.search(IMG,l) and re.search(r'publi|print|journal|report',l) and re.search(r'written|signed',l): c='explicit'
        elif re.search(IMG,l) and re.search(r'publi|print|journal',l): c='image-not-written'
        elif re.search(r'waive|not applicable|not required|not needed',l): c='waiver'
        elif re.search(r'publi',l) and re.search(r'written|signed',l): c='publication-only'
        elif re.search(r'publi',l): c='publication-unspecific'
        else: c='generic'
        rank=['none','waiver','generic','publication-unspecific','publication-only','image-not-written','explicit']
        if rank.index(c)>rank.index(best[0]): best=(c,s)
    return best
def version(r):
    t=' '.join(r['lichref'])+' '+r['lictext']
    m=re.search(r'licenses/(by|by-sa)/(\d\.\d)',t) or re.search(r'()Attribution (?:License )?\(?(4\.0)',t)
    if m: return m.group(2)
    if re.search(r'zero/1\.0|CC0',t): return 'CC0'
    return None
if __name__=='__main__':
    from collections import Counter
    c=Counter();v=Counter();known=0
    for r in db.values():
        if 'figs' not in r: continue
        r['consent'],r['consentText']=consent(r['cons']); r['licver']=version(r)
        r['known']=r['doi'].lower() in KD or r['pmc'] in KP or str(r['pmid']) in KM
        c[r['consent']]+=1; v[r['licver']]+=1; known+=r['known']
    json.dump(db,open(sys.argv[1] if len(sys.argv)>1 else 'db.json','w'),ensure_ascii=False)
    print(c,v,'known',known)
    print([ (r['pmc'],r['title'][:70]) for r in db.values() if r.get('known')])
