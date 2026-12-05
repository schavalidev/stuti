import sys, re, json, pathlib, unicodedata, collections
from rapidfuzz import fuzz
from rapidfuzz.distance import Levenshtein
ROOT = pathlib.Path('/Users/bhavanisrikrishna/Documents/Stuti/stotras')
OUT = pathlib.Path('/private/tmp/claude-501/s/436609276932/scratchpad/audit/stn')
UNIT = re.compile(r'^--- (?!-)(.+?) ---$', re.M)
FIELD = re.compile(r'^(deva|iast|en|tel|hi|vidhi|variant):[ \n](.*?)(?=\n(?:deva|iast|en|tel|hi|vidhi|variant):|\Z)', re.S | re.M)
TRAIL = re.compile(r'^-{3,}\s*$', re.M)
def norm(s):
    s = unicodedata.normalize('NFC', s)
    if sum(1 for c in s if 'ఀ' <= c <= '౿') > sum(1 for c in s if 'ऀ' <= c <= 'ॿ'):
        s = ''.join(chr(ord(c) - 0x300) if 'ఀ' <= c <= '౿' else c for c in s)
    s = re.sub(r'\([^)\n]*\)|\[[^\]\n]*\]', '', s)
    s = re.sub(r'(?<=[ऀ-ॿ]):', 'ः', s)
    s = ''.join(c for c in s if ('ऀ' <= c <= 'ॿ') and c not in '।॥ऽ॒॑॓॔०१२३४५६७८९॰')
    s = s.replace('ँ', 'ं')
    s = re.sub(r'[ङञणनम]्(?=[कखगघचछजझटठडढतथदधपफबभ])', 'ं', s)
    s = re.sub(r'म्(?=[क-ह])', 'ं', s)
    s = re.sub(r'म्$', 'ं', s)
    return s
def ortho(s):
    s = s.replace('च्छ', 'छ').replace('त्त्व', 'त्व').replace('ळ', 'ल').replace('ओम्', 'ओं').replace('ॐ', 'ओं')
    s = re.sub(r'र्(.)्\1', r'र्\1', s)
    s = s.replace('ःश', 'श्श').replace('ःस', 'स्स').replace('ःष', 'ष्ष')
    s = s.replace('ॆ', 'े').replace('ॊ', 'ो').replace('द्ध्य', 'ध्य').replace('त्त्र', 'त्र')
    return s
m = json.loads((OUT / 'map.json').read_text())
rows = []; files = []; edges = []
for rel, info in sorted(m.items()):
    if not info.get('url'): files.append(dict(file=rel, status='no-page')); continue
    P = norm((OUT / 'pages' / info['page']).read_text(encoding='utf-8'))
    text = (ROOT / rel).read_text(encoding='utf-8')
    heads = list(UNIT.finditer(text))
    c = collections.Counter(); fr = []
    for i, h in enumerate(heads):
        body = text[h.end():heads[i + 1].start() if i + 1 < len(heads) else len(text)]
        t = TRAIL.search(body)
        if t: body = body[:t.start()]
        f = dict((k, v) for k, v in FIELD.findall(body))
        u = norm(f.get('deva', ''))
        if len(u) < 14: c['short'] += 1; continue
        alts = [u] + ([u[:-1] + 'म्', u[:-1]] if u.endswith('ं') else []) + ([u[:-1]] if u.endswith('ः') else [])
        if any(a in P for a in alts): c['exact'] += 1; continue
        if len(P) < 40: c['absent'] += 1; continue
        al = fuzz.partial_ratio_alignment(u, P)
        if al is None or al.score < 72: c['absent'] += 1; continue
        w = P[al.dest_start:al.dest_end]
        if ortho(u) == ortho(w): c['ortho'] += 1; continue
        ou, ow = ortho(u), ortho(w)
        ops = [o for o in Levenshtein.opcodes(ou, ow) if o.tag != 'equal']
        groups = []
        for o in ops:
            if groups and o.src_start - groups[-1][1] <= 2: groups[-1][1] = o.src_end; groups[-1][3] = o.dest_end
            else: groups.append([o.src_start, o.src_end, o.dest_start, o.dest_end])
        real = []
        for a, b, x, y in groups:
            edge = a <= 1 or b >= len(ou) - 1
            real.append(dict(file=rel, unit=h.group(1), corpus=ou[max(0, a - 7):b + 7], page=ow[max(0, x - 7):y + 7],
                             c_frag=ou[a:b], p_frag=ow[x:y], edge=edge, score=round(al.score, 1)))
        inner = [r for r in real if not r['edge']]
        if not inner:
            c['edge-only'] += 1
            edges.append(dict(file=rel, unit=h.group(1), corpus_head=ou[:14], page_head=ow[:14], corpus_tail=ou[-14:], page_tail=ow[-14:]))
            continue
        c['diff'] += 1; fr += inner
    n = sum(c.values()) - c['short']
    status = 'no-units' if n == 0 else ('page-mismatch' if c['absent'] > 0.5 * n else 'collated')
    files.append(dict(file=rel, url=info['url'], status=status, **c))
    if status == 'collated': rows += fr
(OUT / 'files.json').write_text(json.dumps(files, ensure_ascii=False, indent=0))
(OUT / 'edges.json').write_text(json.dumps(edges, ensure_ascii=False, indent=0))
(OUT / 'diffs.json').write_text(json.dumps(rows, ensure_ascii=False, indent=0))
st = collections.Counter(f['status'] for f in files)
print('files', dict(st))
tot = collections.Counter()
for f in files:
    if f['status'] == 'collated':
        for k in ('exact', 'ortho', 'diff', 'absent', 'edge-only', 'short'): tot[k] += f.get(k, 0)
print('units in collated files', dict(tot))
print('diff groups', len(rows), 'in', len({r['file'] for r in rows}), 'files')
small = [r for r in rows if len(r['c_frag']) <= 2 and len(r['p_frag']) <= 2]
print('small (<=2 codepoints each side)', len(small))
for e in edges[:12]: print('EDGE', e['file'], e['unit'][:20], e['corpus_head'], '⇄', e['page_head'], '…', e['corpus_tail'], '⇄', e['page_tail'])
for r in rows[:60]: print(r['file'], '|', r['unit'][:28], '|', r['corpus'], '⇄', r['page'])
