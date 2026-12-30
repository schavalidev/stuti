#!/usr/bin/env python3
"""Merge en/tel/hi meanings from JSON into a text-only corpus file (S139).

    merge_meanings.py check <file.txt> <meanings.json> [--from N --to M]
    merge_meanings.py apply <file.txt> <part1.json> [part2.json ...]

JSON: {"<verse number>": {"en": "...", "tel": "...", "hi": "..."}, "colophon": {...}}
`check` validates a part (with --from/--to, only that range plus colophon if present).
`apply` requires every unit covered, inserts the three lines after each unit's iast
block, and verifies the deva/iast lines come out byte for byte. Refuses a file that
already has meanings.
"""
import json, re, sys
HDR = re.compile(r'^--- verse (\S+) \|')
def units(lines):
    out = []
    for i, l in enumerate(lines):
        m = HDR.match(l)
        if m: out.append((m.group(1), i))
    return out
def key(k): return 'colophon' if k == 'none' else k
def bad(v):
    errs = []
    for f in ('en', 'tel', 'hi'):
        s = v.get(f, '')
        if not s or not s.strip(): errs.append(f'{f} empty')
        elif '\n' in s: errs.append(f'{f} has a line break')
        elif '*' in s or '_' in s: errs.append(f'{f} has markup')
    if v.get('tel') and not re.search('[\u0c00-\u0c7f]', v['tel']): errs.append('tel not Telugu')
    if v.get('hi') and not re.search('[\u0900-\u097f]', v['hi']): errs.append('hi not Devanagari')
    return errs
def main():
    cmd, f, *rest = sys.argv[1:]
    lines = open(f).read().split('\n')
    keys = [key(k) for k, _ in units(lines)]
    if cmd == 'check':
        js = rest[0]; d = json.load(open(js))
        lo = int(rest[rest.index('--from')+1]) if '--from' in rest else None
        hi = int(rest[rest.index('--to')+1]) if '--to' in rest else None
        want = [k for k in keys if k == 'colophon' and hi and hi >= max(int(x) for x in keys if x.isdigit())
                or k.isdigit() and (lo is None or lo <= int(k) <= hi)]
        if lo is None: want = keys
        errs = [f'{k}: missing' for k in want if k not in d]
        errs += [f'{k}: not a unit of this file' for k in d if k not in keys and k != '_brackets']
        d = {k: v for k, v in d.items() if k != '_brackets'}
        for k, v in d.items(): errs += [f'{k}: {e}' for e in bad(v)]
        print('\n'.join(errs) or f'OK {len(d)} units'); sys.exit(1 if errs else 0)
    d = {}
    for js in rest: d.update(json.load(open(js)))
    d.pop('_brackets', None)
    if any(l.startswith('en: ') for l in lines): sys.exit('file already has meanings')
    miss = [k for k in keys if k not in d]
    errs = [f'{k}: {e}' for k, v in d.items() for e in bad(v)]
    if miss or errs: sys.exit('refused: missing ' + ','.join(miss) + ' ' + '; '.join(errs))
    st = [(i, key(k)) for k, i in units(lines)]
    ins = {}
    for n, (i, k) in enumerate(st):
        end = st[n+1][0] if n+1 < len(st) else len(lines)
        j = end
        while j > i and lines[j-1] == '': j -= 1
        ins[j] = k
    out = []
    for i in range(len(lines)+1):
        if i in ins:
            v = d[ins[i]]; out += [f'en: {v["en"].strip()}', f'tel: {v["tel"].strip()}', f'hi: {v["hi"].strip()}']
        if i < len(lines): out.append(lines[i])
    before = [l for l in lines if not l.startswith(('en: ', 'tel: ', 'hi: '))]
    after = [l for l in out if not l.startswith(('en: ', 'tel: ', 'hi: '))]
    assert before == after, 'text moved'
    txt = '\n'.join(out).replace(' Meanings pending.', '')
    open(f, 'w').write(txt); print('applied', len(keys), 'units to', f)
main()
