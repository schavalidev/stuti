#!/usr/bin/env python3
"""English and Telugu meanings for the Mahabharata files.

The meanings live beside the pipeline, one JSON file per adhyaya, in
bin/mahabharata/meanings/<parvan folder>/<NNN>.json, so that a rebuild of the text
(write_files.py) never loses them: the writer merges them in.

    mbh_gloss.py skeleton <adhyaya.txt> <work.json>
        every unit of the file, keyed, with its deva and the Gita Press Hindi,
        and empty en / tel to fill in
    mbh_gloss.py check <adhyaya.txt> <work.json>
        verify that every unit has a one-line en and a one-line tel in the right
        script, then save {key: {en, tel}} to the meanings folder
    mbh_gloss.py path <adhyaya.txt>
        print where the meanings for this file are kept

Unit keys: a numbered verse is its number ("12"); if the print repeats a number the
second is "12.2". The bracketed Southern readings are "none.1", "none.2", ... in
order. The closing colophon (the unit whose text begins इति) is "colophon".
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
MEAN = os.path.join(HERE, 'meanings')


def units(path):
    text = open(path).read()
    parts = re.split(r'^--- verse (\S+) ---\n', text, flags=re.M)
    out = []
    seen = {}
    for label, body in zip(parts[1::2], parts[2::2]):
        m = re.search(r'^deva:\n(.*?)\niast:', body, re.S | re.M)
        deva = m.group(1).strip() if m else ''
        hi = re.search(r'^hi: (.*)$', body, re.M)
        if label == 'none' and deva.startswith('इति'):
            key = 'colophon'
        else:
            seen[label] = seen.get(label, 0) + 1
            if label == 'none':
                key = f'none.{seen[label]}'
            else:
                key = label if seen[label] == 1 else f'{label}.{seen[label]}'
        out.append((key, deva, hi.group(1) if hi else ''))
    return out


def mpath(path):
    folder = os.path.basename(os.path.dirname(os.path.abspath(path)))
    num = os.path.basename(path)[:3]
    return os.path.join(MEAN, folder, f'{num}.json')


TEL = re.compile(r'[\u0C00-\u0C7F]')
DEV = re.compile(r'[\u0900-\u097F]')


def check(path, work):
    W = json.load(open(work))
    bad = []
    out = {}
    for key, deva, hi in units(path):
        e = W.get(key) or {}
        en, tel = (e.get('en') or '').strip(), (e.get('tel') or '').strip()
        if not en or not tel:
            bad.append(f'{key}: en or tel missing'); continue
        if '\n' in en or '\n' in tel:
            bad.append(f'{key}: a meaning must be one line')
        if DEV.search(en) or TEL.search(en):
            bad.append(f'{key}: en carries Indic script')
        if not TEL.search(tel) or DEV.search(tel):
            bad.append(f'{key}: tel must be Telugu script only')
        if '*' in en + tel or 'italic' in en:
            bad.append(f'{key}: no markup')
        out[key] = {'en': en, 'tel': tel}
    extra = set(W) - {k for k, _, _ in units(path)}
    if extra:
        bad.append('keys not in the file: ' + ', '.join(sorted(extra)[:10]))
    if bad:
        print('NOT SAVED:\n  ' + '\n  '.join(bad[:40]))
        sys.exit(1)
    os.makedirs(os.path.dirname(mpath(path)), exist_ok=True)
    json.dump(out, open(mpath(path), 'w'), ensure_ascii=False, indent=1)
    print(f'saved {len(out)} units to {mpath(path)}')


if __name__ == '__main__':
    cmd, path = sys.argv[1], sys.argv[2]
    if cmd == 'skeleton':
        sk = {k: {'deva': d, 'hi': h, 'en': '', 'tel': ''} for k, d, h in units(path)}
        json.dump(sk, open(sys.argv[3], 'w'), ensure_ascii=False, indent=1)
        print(f'{len(sk)} units')
    elif cmd == 'check':
        check(path, sys.argv[3])
    elif cmd == 'path':
        print(mpath(path))
