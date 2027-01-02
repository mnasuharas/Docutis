import json, os, re, urllib.parse, urllib.request, pathlib, time
WORK = pathlib.Path(os.environ.get('VG_WORK', './work')); WORK.mkdir(parents=True, exist_ok=True)
REST = 'https://www.ebi.ac.uk/europepmc/webservices/rest/'
S3 = 'https://pmc-oa-opendata.s3.amazonaws.com/'
def get(url, tries=4, timeout=60):
    for n in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'python-urllib'}), timeout=timeout) as r: return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (403, 404): return None
            time.sleep(2 * (n + 1))
        except Exception: time.sleep(2 * (n + 1))
    return None
def load(name, default=None):
    p = WORK / name
    return json.loads(p.read_text()) if p.exists() else default
def save(name, data): (WORK / name).write_text(json.dumps(data, ensure_ascii=False, indent=1))
