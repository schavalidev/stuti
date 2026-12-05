import sys, re, json, pathlib, hashlib, time, threading, queue
sys.path.insert(0, '/Users/bhavanisrikrishna/Documents/Stuti/stotras/bin')
import fetch_source as fs
ROOT = pathlib.Path('/Users/bhavanisrikrishna/Documents/Stuti/stotras')
OUT = pathlib.Path('/private/tmp/claude-501/s/436609276932/scratchpad/audit/stn')
URL = re.compile(r'https?://(?:www\.)?stotranidhi\.com/[A-Za-z0-9/%_.-]+')
UNIT = re.compile(r'^--- (?!-)(.+?) ---$', re.M)
jobs = {}
for p in sorted(ROOT.rglob('*.txt')):
    rel = str(p.relative_to(ROOT))
    if rel.startswith(('bin/', 'hyphenation/')): continue
    t = p.read_text(encoding='utf-8'); m = UNIT.search(t)
    urls = [u.rstrip('.,;)') for u in URL.findall(t[:m.start()] if m else t[:6000])]
    if not urls: continue
    urls = [u if u.endswith('/') else u + '/' for u in urls]
    sk = [u for u in urls if '-in-sanskrit' in u]
    if sk: cands = [sk[0]]
    else:
        cands = []
        for u in urls:
            mm = re.match(r'https?://(?:www\.)?stotranidhi\.com/(?:[a-z]{2}/)?(.+?)-in-(?:telugu|english|kannada|tamil)/$', u)
            if mm: cands.append('https://stotranidhi.com/hi/%s-in-sanskrit/' % mm.group(1)); break
        cands += [u for u in urls if '-in-telugu' in u][:1]
    if cands: jobs[rel] = cands
print(len(jobs), 'files with a page to fetch', flush=True)
q = queue.Queue(); [q.put(x) for x in jobs.items()]
res = {}; lock = threading.Lock()
def work():
    while True:
        try: rel, cands = q.get_nowait()
        except queue.Empty: return
        got = None
        for u in cands:
            try:
                txt = fs.extract(u, fs.fetch(u))
                if len(txt) > 200: got = (u, txt); break
            except Exception as e:
                err = str(e)[:80]
            time.sleep(0.5)
        with lock:
            if got:
                name = hashlib.sha1(rel.encode()).hexdigest()[:16] + '.txt'
                (OUT / 'pages' / name).write_text(got[1], encoding='utf-8')
                res[rel] = dict(url=got[0], page=name)
            else:
                res[rel] = dict(url=None, tried=cands)
            if len(res) % 50 == 0:
                print(len(res), 'done', flush=True)
                (OUT / 'map.json').write_text(json.dumps(res, ensure_ascii=False, indent=0))
        time.sleep(0.6)
ts = [threading.Thread(target=work) for _ in range(3)]
[t.start() for t in ts]; [t.join() for t in ts]
(OUT / 'map.json').write_text(json.dumps(res, ensure_ascii=False, indent=0))
print('fetched', sum(1 for v in res.values() if v['url']), 'failed', sum(1 for v in res.values() if not v['url']))
