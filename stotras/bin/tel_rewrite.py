#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Rewrite the Telugu meaning lines of a corpus file, and nothing else.

    tel_rewrite.py dump  <file>              # JSON list: every tel: meaning, with its unit, deva and en
    tel_rewrite.py apply <file> <new.json>   # new.json: {"<i>": "<new Telugu>", ...}

Why this exists (S112, 26 Dec 2026): the user ruled that the Telugu meanings must be spoken
Telugu, not the old book register (చూచెను, చూడుము, రక్షించుగాక). The rewrite is done by agents,
so the edit itself is done here, where it can be checked.

`i` is the ordinal of the tel: field in the file, counted from 0, as `dump` gives it. A field
is either `tel: <text>` on one line, or a bare `tel:` with its text on the next line; the
layout is kept as found.

`apply` refuses, and writes nothing, unless every line that is not a Telugu meaning comes out
byte for byte the same, the number of tel: fields is unchanged, each new value is one
non-empty line in Telugu script, and every index named exists. Indices not named are left alone.
"""
import sys, json, re

TEL = re.compile(r'[\u0c00-\u0c7f]')


def fields(lines):
    """Yield (i, line_index_of_text, inline) for every tel: field."""
    out = []
    for n, l in enumerate(lines):
        if l.startswith('tel:'):
            rest = l[4:].strip()
            if rest:
                out.append((n, True))
            elif n + 1 < len(lines) and lines[n + 1].strip() and not re.match(r'^[a-z]+:', lines[n + 1]):
                out.append((n + 1, False))
    return out


def text_of(lines, n, inline):
    return lines[n][4:].strip() if inline else lines[n].strip()


def unit_context(lines, n):
    head, deva, en = '', [], ''
    k = n
    while k >= 0 and not lines[k].startswith('--- '):
        k -= 1
    if k >= 0:
        head = lines[k].strip('- \n')
    j = k + 1
    cur = None
    while j < len(lines) and not lines[j].startswith('--- '):
        l = lines[j]
        m = re.match(r'^([a-z]+):\s?(.*)$', l)
        if m:
            cur = m[1]
            if cur == 'deva' and m[2]:
                deva.append(m[2])
            if cur == 'en':
                en = m[2]
        elif cur == 'deva' and l.strip():
            deva.append(l.strip())
        elif cur == 'en' and not en and l.strip():
            en = l.strip()
        j += 1
    return head, '\n'.join(deva), en


def dump(path):
    lines = open(path, encoding='utf-8').read().split('\n')
    res = []
    for i, (n, inline) in enumerate(fields(lines)):
        head, deva, en = unit_context(lines, n)
        res.append({'i': i, 'unit': head, 'deva': deva, 'en': en, 'tel': text_of(lines, n, inline)})
    json.dump(res, sys.stdout, ensure_ascii=False, indent=1)
    print()


def apply(path, newp):
    text = open(path, encoding='utf-8').read()
    lines = text.split('\n')
    new = json.load(open(newp, encoding='utf-8'))
    F = fields(lines)
    changed = 0
    for k, v in new.items():
        i = int(k)
        if not 0 <= i < len(F):
            raise SystemExit(f'REFUSED: no tel field {i} (file has {len(F)})')
        v = str(v).strip()
        if not v or '\n' in v or not TEL.search(v):
            raise SystemExit(f'REFUSED: field {i} must be one non-empty line of Telugu')
        n, inline = F[i]
        nl = ('tel: ' + v) if inline else v
        if nl != lines[n]:
            lines[n] = nl
            changed += 1
    out = '\n'.join(lines)
    keep = lambda ls, fs: [l for x, l in enumerate(ls) if x not in {n for n, _ in fs}]
    if keep(out.split('\n'), fields(out.split('\n'))) != keep(text.split('\n'), F):
        raise SystemExit('REFUSED: a line other than a Telugu meaning would change')
    if len(fields(out.split('\n'))) != len(F):
        raise SystemExit('REFUSED: the number of tel fields would change')
    open(path, 'w', encoding='utf-8').write(out)
    print(f'OK {changed} of {len(F)} Telugu meanings rewritten in {path}')


if __name__ == '__main__':
    if len(sys.argv) == 3 and sys.argv[1] == 'dump':
        dump(sys.argv[2])
    elif len(sys.argv) == 4 and sys.argv[1] == 'apply':
        apply(sys.argv[2], sys.argv[3])
    else:
        raise SystemExit(__doc__)
