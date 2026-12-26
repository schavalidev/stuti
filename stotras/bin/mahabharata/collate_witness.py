#!/usr/bin/env python3
"""Collate the Chanakya reading of a volume (s<N>.json, the base) against the
Noto re-typesetting of the same volume (t<N>.json), decoded independently by
decode.py.  Verses are matched by parvan, adhyaya and verse number, and a
pair is accepted as the same verse only if their opening words agree.

usage: collate_witness.py <vol> [--patterns]
Writes cache/gitapress_mahabharata/collate_<vol>.json:
  {key: {"base": text, "wit": text}} for every verse whose texts differ.
"""
import collections, difflib, json, os, re, sys

C = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'cache',
                 'gitapress_mahabharata')


def norm(t):
    t = t.replace('\u200d', '').replace('\u200c', '')
    t = re.sub(r'[।॥\s\-–—(),;!?‘’“”\'"0-9०-९]+', '', t)
    return t


def index(path):
    out = {}
    for a in json.load(open(path)):
        col = a.get('col')
        if not col:
            continue
        for v in a['verses']:
            if v.get('n'):
                out[(col['parvan'], col['n'], v['n'])] = ' '.join(v['lines'])
    return out


def main():
    vol = int(sys.argv[1])
    base = index(os.path.join(C, f's{vol}.json'))
    wit = index(os.path.join(C, f't{vol}.json'))
    same = differ = unmatched = 0
    diffs = {}
    pat = collections.Counter()
    ex = {}
    for k, b in base.items():
        w = wit.get(k)
        if w is None:
            unmatched += 1; continue
        nb, nw = norm(b), norm(w)
        if nb[:6] != nw[:6] and difflib.SequenceMatcher(None, nb[:20], nw[:20]).ratio() < .6:
            unmatched += 1; continue
        if nb == nw:
            same += 1; continue
        differ += 1
        diffs['|'.join(map(str, k))] = {'base': b, 'wit': w}
        sm = difflib.SequenceMatcher(None, nb, nw, autojunk=False)
        for op, i1, i2, j1, j2 in sm.get_opcodes():
            if op != 'equal':
                key = (nb[max(0, i1 - 1):i2 + 1], nw[max(0, j1 - 1):j2 + 1])
                pat[key] += 1
                ex.setdefault(key, k)
    json.dump(diffs, open(os.path.join(C, f'collate_{vol}.json'), 'w'), ensure_ascii=False)
    tot = same + differ
    print(f'vol {vol}: {tot} matched, {same} identical ({same / max(tot, 1):.1%}), '
          f'{differ} differ, {unmatched} unmatched')
    if '--patterns' in sys.argv:
        for (a, b), n in pat.most_common(40):
            print(f'  {n:5d}  base {a!r:14} wit {b!r:14}  e.g. {ex[(a, b)]}')


if __name__ == '__main__' and '--repair' not in sys.argv:
    main()


# ---- repair: take a word from the witness only where ours is malformed ----
BAD = re.compile(r'[ािीुूृॄेैोौं]्|ं[ािीुूृॄेैोौ]|[ािीुूृॄेैोौ]{2}|^[ािीुूृॄेैोौंः्]|^र्(?=[क-ह])'
                 r'|[^\u0900-\u097F\u200c\u200d।॥\-–—(),;!?‘’“”\'"0-9 ]|ृृ')


def bad(w):
    return bool(BAD.search(w))


def repair(vol):
    """Rewrite s<vol>.json, replacing malformed base words by the witness's words at the
    same place, when the witness's words are well formed and the verse otherwise agrees."""
    sp = os.path.join(C, f's{vol}.json')
    S = json.load(open(sp))
    wit = index(os.path.join(C, f't{vol}.json'))
    fixed = 0
    for a in S:
        col = a.get('col')
        if not col:
            continue
        for v in a['verses']:
            w = wit.get((col['parvan'], col['n'], v.get('n'))) if v.get('n') else None
            if not w or not any(bad(x) for ln in v['lines'] for x in ln.split()):
                continue
            ww = w.replace('।', ' ').replace('॥', ' ').split()
            if difflib.SequenceMatcher(None, norm(' '.join(v['lines'])), norm(w)).ratio() < .9:
                continue
            flat = [(li, x) for li, ln in enumerate(v['lines']) for x in ln.split()]
            bw = [x for _, x in flat]
            sm = difflib.SequenceMatcher(None, bw, ww, autojunk=False)
            out = [[] for _ in v['lines']]
            for op, i1, i2, j1, j2 in sm.get_opcodes():
                seg = bw[i1:i2]
                if op == 'replace' and any(bad(x) for x in seg) \
                        and not any(bad(x) for x in ww[j1:j2]) and 0 < j2 - j1 <= i2 - i1 + 1 \
                        and flat[i1][0] == flat[i2 - 1][0] and not any(x in '।॥' for x in seg):
                    tail = re.findall(r'[।॥]+$', seg[-1])
                    seg = list(ww[j1:j2])
                    if tail and not seg[-1].endswith(tail[0]):
                        seg[-1] += tail[0]
                    fixed += 1
                    v['wit_fixes'] = v.get('wit_fixes', 0) + 1
                    out[flat[i1][0]] += seg
                else:
                    for k in range(i1, i2):
                        out[flat[k][0]].append(bw[k])
            new_lines = [' '.join(o) for o in out]
            v['lines'] = new_lines
    json.dump(S, open(sp, 'w'), ensure_ascii=False)
    print(f'vol {vol}: {fixed} malformed word groups replaced from the witness')


if __name__ == '__main__' and '--repair' in sys.argv:
    repair(int(sys.argv[1]))
