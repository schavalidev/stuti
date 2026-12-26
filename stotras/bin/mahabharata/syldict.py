"""Build a glyph-sequence -> syllable dictionary by shaping every Devanagari orthographic syllable
found in the given text files with the reference font.

usage: syldict.py <ref.ttf> <out.json> <textfile>...
"""
import json, re, sys
import uharfbuzz as hb

C = '[\u0915-\u0939\u0958-\u095F\u0978-\u097F]'
SYL = re.compile(
    '(?:' + C + '\u093c?\u094d[\u200c\u200d]?)*' + C + '\u093c?'
    '(?:\u094d(?!' + C + ')|[\u093e-\u094c\u0962\u0963\u0955-\u0957]*)[\u0900-\u0903\u0951-\u0954\u093a\u093b]*'
    '|[\u0904-\u0914\u0960\u0961\u0972-\u0977][\u0900-\u0903\u0951-\u0954\u093e-\u094c]*'
    '|[\u0964-\u096f\u0970\u0971\u093d\u0950]')

def shaper(path):
    font = hb.Font(hb.Face(hb.Blob.from_file_path(path)))
    def shape(t):
        b = hb.Buffer(); b.add_str(t); b.guess_segment_properties(); hb.shape(font, b, {})
        return tuple(i.codepoint for i in b.glyph_infos)
    return shape

if __name__ == '__main__':
    shape = shaper(sys.argv[1])
    syls = set()
    for fn in sys.argv[3:]:
        try:
            txt = open(fn, encoding='utf-8', errors='ignore').read()
        except Exception:
            continue
        syls.update(SYL.findall(txt))
    d = {}
    for s in syls:
        g = shape(s)
        if 0 in g:
            continue
        d.setdefault(' '.join(map(str, g)), set()).add(s)
    json.dump({k: sorted(v) for k, v in d.items()}, open(sys.argv[2], 'w'), ensure_ascii=False)
    print('syllables', len(syls), 'glyph keys', len(d), 'ambiguous keys', sum(1 for v in d.values() if len(v) > 1))
