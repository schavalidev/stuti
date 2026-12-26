"""Decode the Gita Press Mahabharata born-digital PDF (Noto Sans Devanagari 1.06 Regular + Bold,
glyph ids identical to the 1.05 release) into logical Unicode.

Each space-separated glyph run is segmented into syllables from a shaped-syllable dictionary
(syldict.py), then the whole run is re-shaped with the reference font: a run is 'ok' only when the
re-shaped glyph ids equal the printed ones exactly. Anything else is wrapped in ⟦ ⟧ for review.

usage: decode.py <pdf> <first_page> <last_page>  -> JSON lines {page, y, x0, font, text, ok}
"""
import json, sys
import fitz
from syldict import shaper

import os
CACHE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'cache', 'gitapress_mahabharata')
REF = {'NotoSansDevanagari': os.path.join(CACHE, 'fonts', 'NotoSansDevanagari-Regular-1.05.ttf'),
       'NotoSansDevanagari-Bold': os.path.join(CACHE, 'fonts', 'NotoSansDevanagari-Bold-1.05.ttf')}
DICT = {'NotoSansDevanagari': os.path.join(CACHE, 'sd_regular.json'),
        'NotoSansDevanagari-Bold': os.path.join(CACHE, 'sd_bold.json')}
SPACE = 3

class Face:
    def __init__(self, key):
        self.shape = shaper(REF[key])
        raw = json.load(open(DICT[key]))
        self.d = {tuple(map(int, k.split())): v for k, v in raw.items()}
        from fontTools.ttLib import TTFont
        tf = TTFont(REF[key]); gid = {n: i for i, n in enumerate(tf.getGlyphOrder())}
        for cp, name in tf.getBestCmap().items():
            if not (0x0900 <= cp <= 0x097F) or cp in (0x0964, 0x0965) or 0x0966 <= cp <= 0x096F:
                self.d.setdefault((gid[name],), [chr(cp)])
        self.maxlen = max(len(k) for k in self.d)

    def run(self, gids):
        n = len(gids)
        best = [None] * (n + 1); best[0] = (0, [])
        for i in range(n):
            if best[i] is None:
                continue
            for L in range(1, min(self.maxlen, n - i) + 1):
                key = tuple(gids[i:i + L])
                if key in self.d:
                    cand = (best[i][0] + 1, best[i][1] + [self.d[key]])
                    if best[i + L] is None or cand[0] < best[i + L][0]:
                        best[i + L] = cand
        if best[n] is None:
            return None
        # resolve ambiguous syllables by trying each and re-shaping the whole run
        segs = best[n][1]
        import itertools
        opts = [s if len(s) <= 3 else s[:3] for s in segs]
        for combo in itertools.islice(itertools.product(*opts), 64):
            t = ''.join(combo)
            if list(self.shape(t)) == list(gids):
                return t
        return None

FACES = {}
def face(k):
    if k not in FACES:
        FACES[k] = Face(k)
    return FACES[k]

def decode_span(s):
    fname = s['font']
    if fname not in REF:
        return ''.join(chr(c[0]) for c in s['chars']), True
    f = face(fname)
    out = []; ok = True; cur = []
    def flush():
        nonlocal ok
        if not cur:
            return
        t = f.run(cur)
        if t is None:
            ok = False
            out.append('⟦' + '.'.join(map(str, cur)) + '⟧')
        else:
            out.append(t)
        cur.clear()
    for c in s['chars']:
        if c[1] == SPACE:
            flush(); out.append(' ')
        else:
            cur.append(c[1])
    flush()
    return ''.join(out), ok

def page_lines(doc, pno):
    spans = doc[pno].get_texttrace()
    lines = {}
    for s in spans:
        if not s['chars']:
            continue
        y = round(s['chars'][0][2][1], 1)
        lines.setdefault(y, []).append(s)
    res = []
    for y in sorted(lines):
        parts = []; ok = True
        ss = sorted(lines[y], key=lambda s: s['chars'][0][2][0])
        for s in ss:
            t, o = decode_span(s); parts.append(t); ok &= o
        res.append({'page': pno + 1, 'y': y, 'x0': round(ss[0]['chars'][0][2][0], 1),
                    'font': ss[0]['font'], 'size': round(ss[0]['size'], 1),
                    'text': ''.join(parts), 'ok': ok})
    return res

if __name__ == '__main__':
    doc = fitz.open(sys.argv[1])
    a, b = int(sys.argv[2]), int(sys.argv[3])
    for pno in range(a - 1, b):
        for r in page_lines(doc, pno):
            print(json.dumps(r, ensure_ascii=False))
