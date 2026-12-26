#!/usr/bin/env python3
"""Apply page-read verdicts (page_verdicts.json, beside this script) to s<N>.json.

A verdict settles one word-level disagreement between the Chanakya text and the
Unicode retypesetting of the same Gita Press volume, read off the page image by an
agent.  'ours' changes nothing; 'other' takes the retypesetting's reading; 'neither'
takes the reading the agent saw printed.  Run after collate_witness.py --repair and
before write_files.py.

usage: apply_verdicts.py <vol>
"""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
C = os.path.join(os.path.dirname(HERE), 'cache', 'gitapress_mahabharata')


def main():
    vol = int(sys.argv[1])
    V = [x for x in json.load(open(os.path.join(HERE, 'page_verdicts.json'))) if x['vol'] == vol]
    want = {}
    for x in V:
        if x['verdict'] == 'other':
            new = x['other']
        elif x['verdict'] == 'neither' and x.get('printed', '').strip():
            new = x['printed'].strip()
        else:
            continue
        want.setdefault((x['parvan'], x['adhyaya'], x['verse']), []).append((x['ours'], new))
    sp = os.path.join(C, f's{vol}.json')
    S = json.load(open(sp))
    done = missed = 0
    for a in S:
        col = a.get('col')
        if not col:
            continue
        for v in a['verses']:
            for old, new in want.get((col['parvan'], col['n'], v.get('n')), []):
                ow = old.split()
                for li, ln in enumerate(v['lines']):
                    w = ln.split()
                    hit = next((i for i in range(len(w) - len(ow) + 1)
                                if [t.rstrip('।॥') for t in w[i:i + len(ow)]] == ow), None)
                    if hit is not None:
                        tail = w[hit + len(ow) - 1][len(ow[-1]):]
                        w[hit:hit + len(ow)] = new.split()
                        w[hit + len(new.split()) - 1] += tail
                        v['lines'][li] = ' '.join(w)
                        v['page_fixes'] = v.get('page_fixes', 0) + 1
                        done += 1
                        break
                else:
                    missed += 1
    json.dump(S, open(sp, 'w'), ensure_ascii=False)
    print(f'vol {vol}: {done} words corrected from the page, {missed} not located')


if __name__ == '__main__':
    main()
