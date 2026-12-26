#!/usr/bin/env python3
"""List word-level disagreements between the Chanakya text (s<N>.json) and the Noto
witness (t<N>.json) that a page reader must settle.  Skips differences that are only
the witness dropping a halant or a space, which are known witness-side faults."""
import difflib, json, os, re, sys
C = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'cache', 'gitapress_mahabharata')
PDF = {2: 'v2.pdf', 3: 'v3.pdf', 5: 'v5.pdf', 6: 'v6.pdf'}


def words(t):
    return t.replace('।', ' ').replace('॥', ' ').split()


def trivial(b, w):
    b, w = ''.join(b), ''.join(w)
    if b.replace('्', '') == w.replace('्', ''):
        return True
    if re.sub(r'[ँं]', '', b) == re.sub(r'[ँं]', '', w) and 'ँ' in b + w:
        return True
    if w.endswith(b) and len(w) - len(b) <= 8:   # speaker glued on in the witness
        return True
    return False


items = []
for vol in (2, 3, 5, 6):
    wit = {}
    for a in json.load(open(f'{C}/t{vol}.json')):
        col = a.get('col')
        if col:
            for v in a['verses']:
                if v.get('n'):
                    wit[(col['parvan'], col['n'], v['n'])] = ' '.join(v['lines'])
    for a in json.load(open(f'{C}/s{vol}.json')):
        col = a.get('col')
        if not col:
            continue
        for v in a['verses']:
            w = wit.get((col['parvan'], col['n'], v.get('n'))) if v.get('n') else None
            if not w:
                continue
            bw, ww = words(' '.join(v['lines'])), words(w)
            if difflib.SequenceMatcher(None, ''.join(bw), ''.join(ww)).ratio() < .9:
                continue
            for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, bw, ww, autojunk=False).get_opcodes():
                if op == 'equal' or trivial(bw[i1:i2], ww[j1:j2]):
                    continue
                if op != 'replace' or i2 - i1 > 3:
                    continue
                items.append({'vol': vol, 'pdf': f'{C}/{PDF[vol]}', 'page': v['page'],
                              'parvan': col['parvan'], 'adhyaya': col['n'], 'verse': v['n'],
                              'ours': ' '.join(bw[i1:i2]), 'other': ' '.join(ww[j1:j2]),
                              'context': ' '.join(bw[max(0, i1 - 3):i2 + 3])})
json.dump(items, open(sys.argv[1], 'w'), ensure_ascii=False, indent=0)
print(len(items), 'disagreements')
