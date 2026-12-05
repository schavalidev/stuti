#!/usr/bin/env python3
"""The other direction of stotranidhi_accent_check.py.

That tool starts from the corpus: every accented corpus line is looked up on
the page. It cannot see a mantra the corpus prints with no accent at all,
because it only reads lines that carry one. This starts from the page: every
accented page line is looked up in the whole `deva:` text of the corpus file.

  same        corpus has the words with the same accents
  bare        corpus has the words with NO accent mark — accent was dropped
  accent      corpus has the words with different accent marks
  not_used    the words are not in the corpus file (the page carries more than
              the file uses, or divides its lines differently)

Read-only. Usage:
    stotranidhi_accent_reverse.py <corpus file> [--url URL ...]
    stotranidhi_accent_reverse.py --all
"""
import argparse
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import stotranidhi_accent_check as T  # noqa: E402


def corpus_deva(path):
    out, in_deva = [], False
    for raw in open(path, encoding='utf-8'):
        l = raw.rstrip('\n')
        if l.startswith('--- verse'):
            in_deva = False
            continue
        if l.strip() == 'deva:':
            in_deva = True
            continue
        if re.match(r'^(iast|en|tel|hi|note|src|var|vidhi|variant)\s*:', l):
            in_deva = False
            continue
        if in_deva:
            out.append(l.strip())
    return out


def reverse(path, urls):
    res = {'file': os.path.relpath(path, T.ROOT), 'urls': urls, 'items': []}
    _, C, _ = T.squeeze(' '.join(corpus_deva(path)))
    Cs, Cmap = T.skeleton(C)
    counts = {'same': 0, 'bare': 0, 'accent': 0, 'not_used': 0}
    for u in urls:
        p, err = T.fetch(u)
        if not p:
            continue
        for raw in open(p, encoding='utf-8').read().split('\n'):
            l = T.level_page_line(raw)
            if not T.has_acc(l):
                continue
            # a page line is often several pādas; test each daṇḍa-bounded piece
            for piece in [x.strip() for x in re.split(r'[।॥|]+', l) if x.strip()]:
                if not T.has_acc(piece):
                    continue
                _, P, _ = T.squeeze(piece)
                Ps, _ = T.skeleton(P)
                if len(Ps) < 6:
                    continue
                best, start = None, 0
                while True:
                    k = Cs.find(Ps, start)
                    if k < 0:
                        break
                    a = Cmap[k]
                    b = Cmap[k + len(Ps) - 1] + 1
                    while b < len(C) and C[b] in T.ACC:
                        b += 1
                    seg = C[a:b]
                    if seg == P:
                        best = ('same', seg)
                        break
                    kind = 'bare' if not T.has_acc(seg) else 'accent'
                    if best is None or (best[0] == 'bare' and kind == 'accent'):
                        best = (kind, seg)
                    start = k + 1
                cls = best[0] if best else 'not_used'
                counts[cls] += 1
                if cls in ('bare', 'accent'):
                    res['items'].append({'class': cls, 'page': piece, 'corpus': best[1]})
    res['counts'] = counts
    return res


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('file', nargs='?')
    ap.add_argument('--url', action='append')
    ap.add_argument('--all', action='store_true')
    ap.add_argument('--out', default=os.path.join(T.HERE, 'cache', 'accent_check', 'reverse'))
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    files = T.all_accented() if a.all else [os.path.abspath(a.file)]
    allres = []
    for p in files:
        urls = a.url or T.cited_urls(p)
        if not urls:
            continue
        r = reverse(p, urls)
        allres.append(r)
        print('%-70s %s' % (r['file'], json.dumps(r['counts'])))
        name = r['file'].replace('/', '__').replace('.txt', '')
        json.dump(r, open(os.path.join(a.out, name + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    if a.all:
        json.dump([{'file': r['file'], 'counts': r['counts']} for r in allres],
                  open(os.path.join(a.out, '_summary.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
