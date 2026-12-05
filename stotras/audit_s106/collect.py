import json, glob, pathlib, collections, re, sys
ROOT = pathlib.Path('/Users/bhavanisrikrishna/Documents/Stuti/stotras')
AUD = pathlib.Path('/private/tmp/claude-501/s/436609276932/scratchpad/audit')
texts = {}
def has(file, quote):
    if not quote: return False
    p = ROOT / file
    if file not in texts: texts[file] = p.read_text(encoding='utf-8') if p.is_file() else ''
    return quote in texts[file]
def load(p):
    try: return json.load(open(p, encoding='utf-8'))
    except Exception as e: return None
LINT = ('lint-high-a', 'lint-high-b', 'lint-mid')
verd = {}
for p in glob.glob(str(AUD / 'verify' / '*.json')):
    d = load(p)
    if not d: print('BAD', p); continue
    for v in d.get('verdicts', []): verd[(v.get('file'), (v.get('quote') or '').strip())] = v
find = []; cov = collections.defaultdict(lambda: [0, 0]); bad = 0; rulings = []
for p in sorted(glob.glob(str(AUD / 'findings' / '*' / '*.json'))):
    sl = pathlib.Path(p).parent.name; d = load(p)
    if d is None: print('BAD', p); bad += 1; continue
    if sl in LINT:
        for r in d.get('rulings', []):
            r['slice'] = sl; r['quote_ok'] = has(r.get('file', ''), r.get('quote', '')); r['v'] = verd.get((r.get('file'), (r.get('quote') or '').strip())); rulings.append(r)
        continue
    cov[sl][0] += 1; cov[sl][1] += int(d.get('units_read') or 0)
    for f in d.get('findings', []):
        f['file'] = d.get('file'); f['slice'] = sl; f['quote_ok'] = has(f['file'] or '', f.get('quote', ''))
        f['v'] = verd.get((f['file'], (f.get('quote') or '').strip())); find.append(f)
stn = []
for p in sorted(glob.glob(str(AUD / 'stn' / 'rulings' / '*.json'))):
    d = load(p)
    if d is None: print('BAD', p); continue
    for r in d.get('rulings', []):
        r['quote_ok'] = has(r.get('file', ''), r.get('quote', '')) if r.get('verdict') == 'corpus-slip' else None; stn.append(r)
json.dump(dict(findings=find, rulings=rulings, stn=stn, coverage=cov), open(AUD / 'collected.json', 'w'), ensure_ascii=False, indent=0)
c = collections.Counter((f.get('severity'), (f['v'] or {}).get('verdict', 'unchecked'), f['quote_ok']) for f in find)
print('reader slices reported:', len(cov), 'files', sum(v[0] for v in cov.values()), 'units', sum(v[1] for v in cov.values()))
for k, n in sorted(c.items(), key=str): print('  ', k, n)
print('lint rulings', len(rulings), dict(collections.Counter(r.get('verdict') for r in rulings)))
print('stn rulings', len(stn), dict(collections.Counter(r.get('verdict') for r in stn)), 'slips with quote found', sum(1 for r in stn if r['quote_ok']))
print('verify files', len(glob.glob(str(AUD / 'verify' / '*.json'))), 'verdicts', len(verd))
