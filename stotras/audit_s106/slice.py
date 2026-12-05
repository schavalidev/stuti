import hashlib, json, os, pathlib, re, csv, collections
ROOT = pathlib.Path('/Users/bhavanisrikrishna/Documents/Stuti/stotras')
OUT = pathlib.Path('/private/tmp/claude-501/s/436609276932/scratchpad/audit')
BUDGET = 200_000
WINDOW = 55_000
BIG = 75_000
SLICES = [
 ('vr-bala-ayodhya', ['rama/valmiki_balakanda/', 'rama/valmiki_ayodhyakanda/']),
 ('vr-aranya-kishkindha', ['rama/valmiki_aranyakanda/', 'rama/valmiki_kishkindhakanda/']),
 ('vr-sundara', ['rama/valmiki_sundarakanda/']),
 ('vr-yuddha', ['rama/valmiki_yuddhakanda/']),
 ('vr-uttara', ['rama/valmiki_uttarakanda/']),
 ('bhagavata-a', ['vishnu/bhagavata/@0']),
 ('bhagavata-b', ['vishnu/bhagavata/@1']),
 ('bhagavata-c', ['vishnu/bhagavata/@2']),
 ('bhagavata-d', ['vishnu/bhagavata/@3']),
 ('narayaniyam', ['vishnu/narayaniyam/']),
 ('dattatreya-gurucaritra', ['dattatreya/']),
 ('devi-durga', ['devi/durga/', 'devi/durga_saptashati/']),
 ('devi-lalita', ['devi/lalita/', 'devi/bala/', 'devi/syamala/', 'devi/varahi/']),
 ('devi-lakshmi', ['devi/lakshmi/', 'devi/saraswati/', 'devi/gayatri/', 'devi/annapurna/']),
 ('devi-mahavidya', ['devi/dasamahavidya/', 'devi/kalika/', 'devi/pratyangira/']),
 ('devi-main', ['devi/main/', 'devi/meenakshi/', 'devi/nadi/', 'devi/goda/']),
 ('puja-smarta', ['puja/smarta/']),
 ('puja-pauranika', ['puja/pauranika/']),
 ('puja-vrata', ['puja/vrata/', 'puja/vaishnava/', 'puja/vikalpa/']),
 ('vidhi', ['vidhi/', 'pitr/']),
 ('veda', ['veda/', 'misc_vedic/']),
 ('shiva-ganesha', ['shiva/', 'ganesha/']),
 ('subrahmanya', ['Subrahmanya/']),
 ('krishna-venkateswara', ['krishna/', 'venkateswara/']),
 ('vishnu-narasimha', ['vishnu/=', 'narasimha/']),
 ('hanuman-rama', ['hanuman/', 'rama/=', 'rama/sundarkand/']),
 ('graha-misc', ['navagraha/', 'shani/', 'ayyappa/', 'brahma/', 'kubera/', 'ganga/', 'guru/']),
 ('gita', ['bhagavadgita/', 'ashtavakragita/']),
]
files = sorted(str(p.relative_to(ROOT)) for p in ROOT.rglob('*.txt')
               if not str(p.relative_to(ROOT)).startswith(('bin/', 'hyphenation/')) and '.venv' not in str(p))
def h(s): return int(hashlib.sha1(('S106:' + s).encode()).hexdigest(), 16)
def match(f, pat):
    if '@' in pat:
        pre, k = pat.split('@'); return f.startswith(pre) and sorted(x for x in files if x.startswith(pre)).index(f) * 4 // len([x for x in files if x.startswith(pre)]) == int(k)
    if pat.endswith('='):
        pre = pat[:-1]; return f.startswith(pre) and '/' not in f[len(pre):]
    return f.startswith(pat)
UNIT = re.compile(r'^--- (?!-)(.+?) ---$')
assigned = collections.Counter(); summary = []
for sid, pats in SLICES:
    pool = [f for f in files if any(match(f, p) for p in pats)]
    for f in pool: assigned[f] += 1
    # round-robin across the slice's patterns so each sub-folder is represented
    groups = [sorted([f for f in pool if match(f, p)], key=h) for p in pats]
    order = []
    while any(groups):
        for g in groups:
            if g: order.append(g.pop(0))
    picked, used = [], 0
    for f in order:
        if used >= BUDGET: break
        p = ROOT / f; size = p.stat().st_size
        lines = p.read_text(encoding='utf-8').split('\n')
        heads = [i for i, l in enumerate(lines) if UNIT.match(l)]
        if not heads: continue
        if size <= BIG:
            entry = dict(file=f, bytes=size, whole=True, start=1, end=len(lines), units=len(heads)); cost = size
        else:
            # header + a window of ~WINDOW bytes starting at a hash-chosen unit
            offs = [0]
            for l in lines: offs.append(offs[-1] + len(l.encode()) + 1)
            cands = [i for i in heads if offs[len(lines)] - offs[i] >= WINDOW * 0.6] or heads[:1]
            s = cands[h(f + '#w') % len(cands)]
            e = s
            while e < len(lines) and offs[e] - offs[s] < WINDOW: e += 1
            nxt = [i for i in heads if i >= e]
            e = nxt[0] if nxt else len(lines)
            entry = dict(file=f, bytes=size, whole=False, header_end=heads[0], start=s + 1, end=e,
                         units=len([i for i in heads if s <= i < e]), total_units=len(heads))
            cost = offs[e] - offs[s] + offs[heads[0]]
        if used + cost > BUDGET * 1.15 and picked: continue
        picked.append(entry); used += cost
    (OUT / 'manifests' / f'{sid}.json').write_text(json.dumps(dict(slice=sid, pool=len(pool), read_bytes=used, files=picked), ensure_ascii=False, indent=1))
    summary.append((sid, len(pool), len(picked), used))
missing = [f for f in files if assigned[f] == 0]; dup = [f for f in files if assigned[f] > 1]
for s in summary: print('%-26s pool %4d  read %2d files %7d bytes' % s)
print('files', len(files), 'unassigned', len(missing), missing[:10], 'double', len(dup), dup[:5])
print('total read', sum(s[3] for s in summary), 'of', sum((ROOT/f).stat().st_size for f in files))
# lint triage manifests
rows = list(csv.DictReader(open(OUT.parent / 'lint.tsv', encoding='utf-8'), delimiter='\t'))
high = [r for r in rows if r['severity'] == 'high']
hf = sorted({r['file'] for r in high}); half = len(hf) // 2
for name, fs in (('lint-high-a', set(hf[:half])), ('lint-high-b', set(hf[half:]))):
    sel = [r for r in high if r['file'] in fs]
    (OUT / 'manifests' / f'{name}.tsv').write_text('\n'.join('\t'.join((r['file'], r['check'], r['message'])) for r in sel))
    print(name, len(fs), 'files', len(sel), 'rows')
mid = [r for r in rows if r['severity'] == 'mid' and r['check'] in ('numbering', 'dup-unit', 'header', 'accent-shelf', 'names', 'structure')]
(OUT / 'manifests' / 'lint-mid.tsv').write_text('\n'.join('\t'.join((r['file'], r['check'], r['message'])) for r in mid))
print('lint-mid', len(mid), 'rows')
