#!/usr/bin/env python3
"""Write the Gita Press Mahabharata adhyayas (from structure.py's s1..s6.json)
as corpus files under stotras/mahabharata/<NN_parvan>/.

Text-only files: deva, iast (generated), and hi = the Gita Press's own Hindi
translation printed under each verse.  English and Telugu meanings are not
written here.

usage: write_files.py [--dry]
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
BIN = os.path.dirname(HERE)
sys.path.insert(0, BIN)
from dev2iast import dev2iast   # noqa: E402
from dev2tel import dev2tel     # noqa: E402

CACHE = os.path.join(BIN, 'cache', 'gitapress_mahabharata')
OUT = os.path.join(os.path.dirname(BIN), 'mahabharata')

PARVANS = [  # key, folder, English, Devanagari name, volume
    ('आदि', 'adi', 'Ādiparvan', 'आदिपर्व', 1), ('सभा', 'sabha', 'Sabhāparvan', 'सभापर्व', 1),
    ('वन', 'vana', 'Vanaparvan', 'वनपर्व', 2), ('विराट', 'virata', 'Virāṭaparvan', 'विराटपर्व', 2),
    ('उद्योग', 'udyoga', 'Udyogaparvan', 'उद्योगपर्व', 3), ('भीष्म', 'bhishma', 'Bhīṣmaparvan', 'भीष्मपर्व', 3),
    ('द्रोण', 'drona', 'Droṇaparvan', 'द्रोणपर्व', 4), ('कर्ण', 'karna', 'Karṇaparvan', 'कर्णपर्व', 4),
    ('शल्य', 'shalya', 'Śalyaparvan', 'शल्यपर्व', 4), ('सौप्तिक', 'sauptika', 'Sauptikaparvan', 'सौप्तिकपर्व', 4),
    ('स्त्री', 'stri', 'Strīparvan', 'स्त्रीपर्व', 4), ('शान्ति', 'shanti', 'Śāntiparvan', 'शान्तिपर्व', 5),
    ('अनुशासन', 'anushasana', 'Anuśāsanaparvan', 'अनुशासनपर्व', 6),
    ('आश्वमेधिक', 'ashvamedhika', 'Āśvamedhikaparvan', 'आश्वमेधिकपर्व', 6),
    ('आश्रमवासिक', 'ashramavasika', 'Āśramavāsikaparvan', 'आश्रमवासिकपर्व', 6),
    ('मौसल', 'mausala', 'Mausalaparvan', 'मौसलपर्व', 6),
    ('महाप्रस्थानिक', 'mahaprasthanika', 'Mahāprasthānikaparvan', 'महाप्रस्थानिकपर्व', 6),
    ('स्वर्गारोहण', 'svargarohana', 'Svargārohaṇaparvan', 'स्वर्गारोहणपर्व', 6),
]
PIDX = {p[0]: i for i, p in enumerate(PARVANS)}

SOURCE = {
    'noto': ("Base text and authority: the Gītā Press, Gorakhpur Mahābhārata with Hindi translation "
             "(six volumes), volume {vol}. The text was taken from the born-digital PDF of this "
             "edition on archive.org ({item}), a Unicode re-typesetting set in Noto Sans Devanāgarī "
             "1.05. That PDF's own text layer loses conjuncts, so every line was decoded from the "
             "font's glyph sequence with `bin/mahabharata/decode.py`: each run of glyphs was "
             "segmented into syllables and accepted only if shaping the decoded text with the same "
             "font gives back exactly the printed glyphs. The verse numbering, the adhyāya division "
             "and the colophon are the print's own. The Hindi in the `hi` field is the Gītā Press's "
             "own translation printed beneath each verse. The IAST was generated mechanically from "
             "the Devanāgarī with `bin/dev2iast.py`. Tools: `bin/mahabharata/`."),
    'chanakya': ("Base text and authority: the Gītā Press, Gorakhpur Mahābhārata with Hindi "
                 "translation (six volumes), volume {vol}, from the Press's own digital PDF on "
                 "archive.org (`20221031_20221031_0328`), whose text layer is the typesetter's own in "
                 "the Chanakya font. It was converted to Unicode with `bin/mahabharata/chanakya.py`, "
                 "whose glyph table was read off the embedded font's outlines and checked line by "
                 "line against the independent Chanakya decoder of `bin/bhagavata/`. The verse "
                 "numbering, the adhyāya division and the colophon are the print's own. The Hindi in "
                 "the `hi` field is the Gītā Press's own translation printed beneath each verse. The "
                 "IAST was generated mechanically from the Devanāgarī with `bin/dev2iast.py`. "
                 "Tools: `bin/mahabharata/`."),
}
ITEM = {1: '`20221031_20221031_0328`', 4: '`mahabharata-gita-press-gorakhpur`, "Mahabharata Volume 4.pdf"'}
KIND = {1: 'noto', 2: 'chanakya', 3: 'chanakya', 4: 'noto', 5: 'chanakya', 6: 'chanakya'}


def slug(text, maxlen=48):
    s = dev2iast(text).lower()
    s = (s.replace('ā', 'a').replace('ī', 'i').replace('ū', 'u').replace('ṛ', 'r').replace('ṝ', 'r')
         .replace('ṅ', 'n').replace('ñ', 'n').replace('ṭ', 't').replace('ḍ', 'd').replace('ṇ', 'n')
         .replace('ś', 'sh').replace('ṣ', 'sh').replace('ṁ', 'm').replace('ḥ', 'h').replace('ṃ', 'm'))
    s = re.sub(r'[^a-z]+', '_', s).strip('_')
    return s[:maxlen].rstrip('_')


def clean(line):
    line = line.replace('\u200d', '').replace('\u200c', '')
    line = re.sub(r'\s+', ' ', line).strip()
    for x, y in (('अो', 'ओ'), ('अौ', 'औ'), ('्र्र', '्र'), ('ुु', 'ु'), ('ृू', 'ू'), ('ोे', 'ो')):
        line = line.replace(x, y)
    # a space the typesetter left inside a conjunct (पृष् टः): these half forms never end a word
    line = re.sub(r'([षशसजचञहयलवभधथखघछझठढफ]्) (?=[क-ह])', r'\1', line)
    return line


def verse_block(label, lines, hi, mean=None):
    lines = [clean(x) for x in lines if clean(x)]
    if not lines:
        return None
    # half-verse ends: । inside, ॥ at the end of the verse
    out_lines = []
    for i, x in enumerate(lines):
        x = re.sub(r'\s*[।॥]+\s*$', '', x)
        if x.endswith('उवाच') and i < len(lines) - 1:
            out_lines.append(x); continue
        out_lines.append(x + (' ॥' if i == len(lines) - 1 else ' ।'))
    deva = '\n'.join(out_lines)
    iast = dev2iast(deva)
    s = f'--- verse {label} ---\ndeva:\n{deva}\niast:\n{iast}\n'
    if mean:
        s += f"en: {mean['en']}\ntel: {mean['tel']}\n"
    if hi:
        s += f'hi: {clean(hi)}\n'
    return s


def write_adhyaya(a, vol, dry=False):
    col = a['col']
    p = PARVANS[PIDX[col['parvan']]]
    n = col['n']
    folder = os.path.join(OUT, f'{PIDX[col["parvan"]] + 1:02d}_{p[1]}')
    topic = col.get('topic') or ''
    name = f'{n:03d}_' + (slug(topic) or 'adhyaya')
    path = os.path.join(folder, name + '.txt')
    verses = []
    top = 0
    for v in a['verses']:
        txt = ' '.join(v['lines'])
        if re.search(r'सम्पूर्ण|श्लोकसंख्या|पाठसे|[०-९]{3,}|पर्वणि|ऽध्यायः', txt) and (
                not v.get('n') or v['n'] > top + 5):
            continue                      # end-of-parvan tables, stray colophon pieces
        if v.get('n') and v['n'] > top + 25:
            continue
        if v.get('n'):
            top = max(top, v['n'])
        verses.append(v)
    units = []
    numbered = 0
    extras = 0
    mfile = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'meanings',
                         f'{PIDX[col["parvan"]] + 1:02d}_{p[1]}', f'{n:03d}.json')
    M = json.load(open(mfile)) if os.path.exists(mfile) else None
    seen = {}
    unkeyed = []

    def mean_for(label):
        if M is None:
            return None
        seen[label] = seen.get(label, 0) + 1
        k = (f'none.{seen[label]}' if label == 'none'
             else label if seen[label] == 1 else f'{label}.{seen[label]}')
        if k not in M:
            unkeyed.append(k)
        return M.get(k)
    for v in verses:
        lines = list(v['lines'])
        if v.get('speaker'):
            lines = [v['speaker']] + lines
        if v.get('n'):
            numbered += 1
            label = str(v['n'])
        else:
            extras += 1
            label = 'none'
            lines = ['(' + lines[0]] + lines[1:]
            lines[-1] = lines[-1] + ')'
        b = verse_block(label, lines, v.get('hi'), mean_for(label))
        if b:
            units.append(b)
    if a.get('colophon'):
        c = clean(re.sub(r'॥[०-९]+॥.*$', '', a['colophon']))
        cm = M.get('colophon') if M else None
        if M is not None and not cm:
            unkeyed.append('colophon')
        units.append(f'--- verse none ---\ndeva:\n{c} ॥\niast:\n{dev2iast(c + " ॥")}\n'
                     + (f"en: {cm['en']}\ntel: {cm['tel']}\n" if cm else ''))
    nums = [v['n'] for v in verses if v.get('n')]
    last = max(nums) if nums else 0
    missing = sorted(set(range(1, last + 1)) - set(nums))
    gp_total = a.get('gp_total')
    heading = clean(a.get('heading', '')) or ''
    deva_title = f'श्रीमहाभारते {p[3]}णि ' + (heading if heading.endswith('ऽध्यायः') else f'अध्यायः {n}')
    up = col.get('upaparvan', '')
    up_en = (' (' + dev2iast(up.replace('पर्वणि', 'पर्व')).capitalize() + ')') if up else ''
    title = f'Mahābhārata — {p[2]}, Adhyāya {n}{up_en}'
    if M is not None and not unkeyed:
        notes = [f"Text written 26 Dec 2026 (session S117). The `hi` field is the Gītā Press's own "
                 f"Hindi translation. The English and Telugu meanings were written from the Sanskrit, "
                 f"with that Hindi beside it, by one reader and checked by a second."]
    else:
        notes = [f"Text-only file, written 26 Dec 2026 (session S117). The `hi` field is the Gītā "
                 f"Press's own Hindi translation; English and Telugu meanings have not yet been written."]
        if unkeyed and M is not None:
            notes = [f"Text written 26 Dec 2026 (session S117). The `hi` field is the Gītā Press's own "
                     f"Hindi translation. The English and Telugu meanings were written from the Sanskrit, "
                     f"with that Hindi beside it, by one reader and checked by a second, except for "
                     f"these units, which were found after the meanings were written: "
                     + ', '.join(unkeyed) + '.']
            print(f'NOTE {mfile}: no meaning yet for {unkeyed[:6]}')
    notes.append(f'The print numbers {last} verses here.' + (
        f' Its own count at the foot of the adhyāya is {gp_total}.' if gp_total else ''))
    if missing:
        notes.append('Verse numbers not found by the reader, to be checked against the page: '
                     + ', '.join(map(str, missing[:40])) + ('…' if len(missing) > 40 else '') + '.')
    if extras:
        notes.append(f'{extras} unit(s) printed in round brackets without a number are the Southern '
                     f'(dākṣiṇātya) additional readings that the Gītā Press includes; they are kept '
                     f'in brackets, as printed.')
    if any(v.get('hi_range') for v in verses):
        notes.append('Where the print translates several verses together, the Hindi stands under '
                     'the last verse of the group.')
    pfix = sum(v.get('page_fixes', 0) for v in verses)
    if pfix:
        notes.append(f'In {pfix} place(s) the two digital files of the Gītā Press volume disagreed, '
                     f'and the word was settled by reading the page image.')
    nfix = sum(v.get('wit_fixes', 0) for v in verses)
    if nfix:
        notes.append(f'In {nfix} place(s) the reading of the Chanakya text layer was malformed '
                     f'Devanāgarī and the word was taken from the Unicode retypesetting of the same '
                     f'Gītā Press volume (archive.org mahabharata-gita-press-gorakhpur).')
    if col.get('flag'):
        notes.append('Structure note: ' + '; '.join(col['flag']) + '.')
    if p[0] == 'भीष्म' and 25 <= n <= 42:
        notes.append(f'This adhyāya is chapter {n - 24} of the Bhagavad Gītā. The corpus also holds '
                     f'the Gītā on its own in `bhagavadgita/`; neither file supersedes the other.')
    notes.append('Not yet collated against the Poona critical edition (GRETIL) or against a page '
                 'scan of the print.')
    head = [
        f'Title: {title}',
        f'Devanāgarī: {deva_title}',
        f'Telugu: {dev2tel(deva_title)}',
        '',
        'Author: Vedavyāsa, by tradition.',
        '',
        'Language: Sanskrit',
        f'Type: Epic (an adhyāya of the Mahābhārata, {p[2]})',
        f'Sort: {(PIDX[col["parvan"]] + 1) * 1000 + n}',
        '',
        'Source / recension: ' + SOURCE[KIND[vol]].format(vol=vol, item=ITEM.get(vol, '')),
        '',
        'Recension note: ' + ' '.join(notes),
        '',
        f'Verse count: {numbered}' + (f', plus {extras} bracketed Southern reading(s)' if extras else '')
        + ', plus the closing colophon printed unnumbered.',
        '',
        'Published: 2026-12-26',
        '',
    ]
    body = '\n'.join(head) + '\n' + '\n'.join(units)
    if units and 'श्लोक-संख्या' in units[0] and not a.get('colophon'):
        return None, 0, 0, []          # the print's verse-count table at the end of a parvan
    if not numbered and not a.get('colophon'):
        return None, 0, 0, []          # end-of-volume back matter (निवेदन, महाभारत-सार), not an adhyāya
    if not dry:
        os.makedirs(folder, exist_ok=True)
        if os.path.exists(path):
            raise SystemExit(f'refusing to overwrite {path}')
        open(path, 'w').write(body)
    return path, numbered, extras, missing


if __name__ == '__main__':
    dry = '--dry' in sys.argv
    tot = [0, 0, 0, 0]
    for vol in range(1, 7):
        adhy = json.load(open(os.path.join(CACHE, f's{vol}.json')))
        for a in adhy:
            if not a.get('col'):
                if vol == 1 and a['verses']:
                    # front matter runs into Adi 1: keep from the last verse 1
                    starts = [i for i, v in enumerate(a['verses']) if v.get('n') == 1]
                    a['verses'] = a['verses'][starts[-1]:] if starts else a['verses']
                    a['col'] = {'parvan': 'आदि', 'upaparvan': 'अनुक्रमणिकापर्वणि', 'topic': '',
                                'n': 1, 'flag': ['colophon not found; number inferred']}
                else:
                    continue
            path, nv, ne, miss = write_adhyaya(a, vol, dry)
            if not path:
                continue
            tot[0] += 1; tot[1] += nv; tot[2] += ne; tot[3] += len(miss)
    print(f'{tot[0]} files, {tot[1]} numbered verses, {tot[2]} bracketed, {tot[3]} missing numbers')
