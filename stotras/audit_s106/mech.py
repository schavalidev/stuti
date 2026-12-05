import re, json, pathlib, collections, unicodedata
ROOT = pathlib.Path('/Users/bhavanisrikrishna/Documents/Stuti/stotras')
OUT = pathlib.Path('/private/tmp/claude-501/s/436609276932/scratchpad/audit')
UNIT = re.compile(r'^--- (?!-)(.+?) ---$', re.M)
FIELD = re.compile(r'^(deva|iast|en|tel|hi|vidhi|variant):[ \n](.*?)(?=\n(?:deva|iast|en|tel|hi|vidhi|variant):|\Z)', re.S | re.M)
TRAIL = re.compile(r'^-{3,}\s*$', re.M)
MARK = '[ऺ-ॏऀ-ः॑-ॗॢॣ]'
out = collections.defaultdict(list)
for p in sorted(ROOT.rglob('*.txt')):
    rel = str(p.relative_to(ROOT))
    if rel.startswith(('bin/', 'hyphenation/')): continue
    text = p.read_text(encoding='utf-8'); heads = list(UNIT.finditer(text))
    units = []
    for i, h in enumerate(heads):
        body = text[h.end():heads[i + 1].start() if i + 1 < len(heads) else len(text)]
        t = TRAIL.search(body)
        if t: body = body[:t.start()]
        units.append((h.group(1), dict(FIELD.findall(body))))
    have = collections.Counter(k for _, f in units for k in f if f[k].strip())
    n = sum(1 for _, f in units if f.get('deva', '').strip())
    seen = {}
    for lab, f in units:
        d = f.get('deva', '')
        if not d.strip(): continue
        for m in re.finditer(r'-' + MARK + r'|--|^-|-$|-[ ]|[ ]-(?=[ऀ-ॿ])', d, re.M):
            a = max(0, m.start() - 12); out['hyphen'].append((rel, lab, d[a:m.end() + 12].replace('\n', '⏎')))
        for k in ('iast', 'en', 'tel', 'hi'):
            if have[k] >= 0.8 * n and not f.get(k, '').strip():
                out['missing-' + k].append((rel, lab, d.strip()[:40].replace('\n', '⏎')))
        e = f.get('en', '').strip()
        if len(e) > 80:
            key = e
            nd = re.sub(r'[^ऀ-ॿ]', '', d)
            if key in seen and seen[key][1] != nd and len(nd) > 30:
                out['same-en-different-verse'].append((rel, lab, 'same en as ' + seen[key][0] + ': ' + e[:60]))
            seen.setdefault(key, (lab, nd))
        for k in ('en', 'tel', 'hi'):
            v = f.get(k, '').strip()
            if v and len(v) > 40 and re.search(r'[\wऀ-ॿఀ-౿,;]$', v) and not v.endswith(('…',)) :
                # ends without terminal punctuation
                out['no-terminal-' + k].append((rel, lab, v[-50:].replace('\n', '⏎')))
        if re.search(r'[ఀ-౿]', f.get('hi', '')): out['telugu-in-hi'].append((rel, lab, f['hi'][:50]))
        if re.search(r'[ऀ-ॣ०-ॿ]', f.get('tel', '')): out['deva-in-tel'].append((rel, lab, f['tel'][:60].replace('\n', '⏎')))
        dl = len(re.sub(r'[^ऀ-ॿ]', '', d)); el = len(e)
        if e and dl > 120 and el < dl * 0.25: out['en-too-short'].append((rel, lab, '%d deva chars, %d en chars: %s' % (dl, el, e[:50])))
json.dump({k: v for k, v in out.items()}, open(OUT / 'mech.json', 'w'), ensure_ascii=False, indent=0)
for k, v in sorted(out.items(), key=lambda x: -len(x[1])):
    print('%-26s %6d in %4d files' % (k, len(v), len({x[0] for x in v})))
    for x in v[:4]: print('     ', x[0], '|', x[1][:26], '|', x[2][:90])
