import json, pathlib, collections
OUT = pathlib.Path('/private/tmp/claude-501/s/436609276932/scratchpad/audit/stn')
rows = json.loads((OUT / 'diffs.json').read_text()); files = {f['file']: f for f in json.loads((OUT / 'files.json').read_text())}
by = collections.defaultdict(list)
for r in rows: by[r['file']].append(r)
CAP, PER, MAXB = 10, 30, 24
wide = {f: len(v) for f, v in by.items() if len(v) > 25}
items = []
for f, v in sorted(by.items(), key=lambda x: len(x[1])):
    sel = v if len(v) <= 25 else v[::max(1, len(v) // CAP)][:CAP]
    for r in sel:
        items.append(dict(file=f, url=files[f]['url'], unit=r['unit'], corpus=r['corpus'], page=r['page'], file_diffs=len(v)))
batches = [items[i:i + PER] for i in range(0, len(items), PER)][:MAXB]
for old in (OUT / 'batches').glob('*.json'): old.unlink()
for i, b in enumerate(batches): (OUT / 'batches' / ('%02d.json' % (i + 1))).write_text(json.dumps(b, ensure_ascii=False, indent=1))
print('diffs', len(rows), 'files', len(by), '| sampled for triage', len(items), '| batches', len(batches), '| dropped', len(items) - sum(len(b) for b in batches))
print('files differing in more than 25 places (likely another recension):', len(wide))
for f, n in sorted(wide.items(), key=lambda x: -x[1])[:15]: print('   ', n, f)
