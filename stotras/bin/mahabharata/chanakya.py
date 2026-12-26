#!/usr/bin/env python3
"""Chanakya (legacy 8-bit Devanagari font) -> Unicode, for the Gita Press
Mahabharata volumes 2, 3, 5 and 6.

The PDF's text layer gives the font's glyph names as Mac-Roman/AGL characters
(e.g. '∑§' for क).  The table below was read off the embedded font's glyph
outlines (rendered to contact sheets), then corrected against GRETIL.

Usage as a module: to_unicode(s).  As a script: chanakya.py <pdf> <first> <last>
writes JSON lines {page, y, x0, font, size, text} like decode.py does.
"""
import json, re, sys

H = '\u094d'  # virama
# Half forms (consonant + virama): a following 'Ê' completes them.
M = {
    # full consonants
    '∑': 'क', 'π': 'ख', 'ª': 'ग', 'ø': 'च', '¿': 'छ', '¡': 'ज', '≈': 'ट', '∆': 'ठ',
    '«': 'ड', '…': 'ढ', 'Ã': 'त', 'Õ': 'थ', 'Œ': 'द', 'º': 'द', 'œ': 'ध', 'Ÿ': 'न',
    '¬': 'प', '»': 'फ', '’': 'ब', '÷': 'भ', '◊': 'म', 'ÿ': 'य', '⁄': 'र', '‹': 'ल',
    'ﬂ': 'व', '·': 'ष', '‚': 'स', '„': 'ह', '%': 'त्त',
    # half forms
    'Ä': 'क' + H, 'Å': 'ख' + H, 'Ç': 'ग' + H, 'É': 'घ' + H, 'ë': 'च' + H, 'Ö': 'ज' + H,
    '¤': 'झ' + H, 'á': 'ण' + H, 'à': 'त' + H, 'â': 'थ' + H, 'ä': 'ध' + H, 'ã': 'न' + H,
    'å': 'प' + H, 'é': 'ब' + H, 'è': 'भ' + H, 'ê': 'म' + H, 'ƒ': 'य' + H, 'À': 'ल' + H,
    '√': 'व' + H, '‡': 'श' + H, 'c': 'ष' + H, 'S': 'स' + H, 'ˇ': 'क्ष' + H,
    'ò': 'त्र' + H, 'û': 'त्त' + H, 'ü': 'श्र' + H, 'ô': 'ज्ञ' + H,
    # conjunct glyphs (complete)
    'Q': 'क्त', 'L': 'रु', 'M': 'रू', 'h': 'द्ध', 'j': 'द्भ', 'k': 'द्म', 'l': 'द्य',
    'm': 'द्व', 'g': 'द्द', 'e': 'द्ग', 'q': 'ह्न', 'r': 'ह्म' + H, 's': 'ह्य', 't': 'ह्ल',
    'u': 'ह्व', 'N': 'हृ', 'O': 'ह्र', 'D': 'ष्ठ', 'E': 'श्व', 'X': 'ङ्ग', 'K': H + 'य',
    '@': 'ञ्च', '^': 'ट्ट', '_': 'ट्ठ', 'b': 'ड्ढ', 'd': 'स्र', '#': 'प्त',
    # vowels
    '•': 'अ', 'ß': 'इ', '©': 'उ', '™': 'ऊ', '´': 'ऋ', '∞': 'ए',
    # signs
    'Ê': 'ा', 'Ë': 'ी', 'È': 'ु', 'Â': 'ु', 'Í': 'ू', 'Î': 'ृ', '\uf8ff': 'े', 'Ò': 'ै',
    '¥': 'ं', '¢': 'ं', '°': 'ँ', '—': 'ः', '˜': H, '∏': '़', '˝': H + 'र', '˛': H + 'र',
    '˘': 'ऽ', 'Ù': 'ो', 'ı': 'ौ', '‰': 'ु', 'A': H + 'न', '˙': 'ॐ', '∂': 'ल',
    # bold-face ligatures (read from context against GRETIL)
    'ì': 'च्च' + H, 'î': 'ज्ज' + H, 'Û': 'न्न' + H, 'æ': 'ङ' + H, '±': 'ह' + H, 'í': 'ज' + H,
    'p': 'श्च', 'o': 'श', 'V': 'ङ्क', 'C': 'ष्ट', 'ˆ': 'ह्ण', 'W': 'ङ्ख', 'T': 'ञ्ज',
    'Y': 'ङ्घ', 'a': 'ड्ड', '¶': 'ष्ट्व', 'i': 'द्ब', 'F': 'स्न', 'ù': 'स्त्र', 'Ñ': 'ल्ल',
    '`': 'क्व', 'ö': 'ँ', 'ñ': 'ङ्क्त', 'P': 'क्क', 'f': 'द्ध', 'n': 'ट्ठ',
    # punctuation
    '–': '।', 'H': '॥', '“': '“', '”': '”', 'ó': '—', 'Ü': 'ञ' + H,
    '0': '०', '1': '१', '2': '२', '3': '३', '4': '४', '5': '५', '6': '६', '7': '७',
    '8': '८', '9': '९',
}
DROP = set('U§Ô†$')
REPH = '\x01'     # placeholder for reph (¸), resolved after reordering
IMAT = '\x02'     # placeholder for pre-base i-matra (Á)
ANU = '\x05'
FREPH = '\x04'    # reph belonging to the following syllable
CONS = set('कखगघङचछजझञटठडढणतथदधनपफबभमयरलवशषसह')
VSIGN = set('ािीुूृॄेैोौंःँ़')


def tokens(s):
    out = []
    i = 0
    while i < len(s):
        c = s[i]
        if c in DROP:
            i += 1; continue
        if c == 'ß' and i + 1 < len(s) and s[i + 1] == '¸':
            out.append('ई'); i += 2; continue
        if c == '¸':
            out.append(REPH); i += 1; continue
        if c == 'Z':
            out.append(REPH); out.append('ं'); i += 1; continue
        if c == 'Á':
            if i + 1 < len(s) and s[i + 1] == '¢':
                out += [IMAT, ANU]; i += 2; continue   # ि and ं both typed before the cluster
            out.append(IMAT); i += 1; continue
        if c == 'Ï':   # र्विं-type: reph on next syllable, i-matra, anusvara
            out += [FREPH, IMAT, ANU]; i += 1; continue
        if c == '®':   # िं pre-base
            out += [IMAT, ANU]; i += 1; continue
        if c == 'Ì':   # i-matra carrying a reph for the next syllable (वÌजत = वर्जित)
            out.append(FREPH); out.append(IMAT); i += 1; continue
        if c == 'Á' and i + 1 < len(s) and s[i + 1] == '¢':
            out += [IMAT, ANU]; i += 2; continue   # ि and ं both typed before the cluster
        if c == '˛' and i + 1 < len(s) and s[i + 1] == '˛':
            i += 1; continue           # doubled ्र under a conjunct
        if c == '‘' and out and out[-1][-1:] >= 'क' and out[-1][-1:] <= 'ह':
            out.append('े'); i += 1; continue   # the े glyph after र, not a quote
        if c == 'Ê' and len(out) >= 2 and out[-1] == 'ं' and out[-2].endswith(H) and out[-2] != H:
            out[-2] = out[-2][:-1]; i += 1; continue   # half form, ं, then the stroke that completes it
        if c == '˝' and i + 1 < len(s) and s[i + 1] == '˝':
            i += 1; continue           # the typesetter's doubled ्र
        if c == ' ' and out and out[-1].endswith(H) and out[-1] != H and i + 1 < len(s) \
                and M.get(s[i + 1], '')[:1] >= 'क' and M.get(s[i + 1], '')[:1] <= 'ह':
            i += 1; continue           # a space left inside a conjunct after a half form
        if c == 'Ê' and out and out[-1].endswith(H) and out[-1] not in (H,):
            out[-1] = out[-1][:-1]; i += 1; continue
        out.append(M.get(c, c))
        i += 1
    return ''.join(out)


def reorder(t):
    t = list(t)
    while FREPH in t:
        i = t.index(FREPH); del t[i]
        j = i
        while j < len(t) and t[j] not in CONS:
            j += 1
        t[j:j] = ['र', H]
    # pre-base i-matra: move after the following consonant cluster
    i = 0
    while i < len(t):
        if t[i] == IMAT:
            j = i + 1
            while j < len(t):
                if t[j] in CONS:
                    if j + 1 < len(t) and t[j + 1] == '़':
                        j += 1
                    if j + 1 < len(t) and t[j + 1] == H and j + 2 < len(t) and t[j + 2] in CONS:
                        j += 2; continue
                    if (j + 3 < len(t) and t[j + 1] == H and t[j + 2] == 'ं'
                            and t[j + 3] in CONS):   # ÁS¢◊ = स्मिं: anusvara typed mid-cluster
                        del t[j + 2]; t.insert(i + 1, ANU)
                        j += 2; continue
                    break
                j += 1
            sign = ['ि']
            if i + 1 < len(t) and t[i + 1] == ANU:
                sign = ['ि', 'ं']; del t[i + 1]; j -= 1
            if j < len(t):
                t[j + 1:j + 1] = sign; del t[i]
                continue
            t[i:i + 1] = sign
        i += 1
    # reph: र् goes before the start of the preceding syllable
    i = 0
    while i < len(t):
        if t[i] == REPH:
            del t[i]
            k = i - 1
            while k >= 0 and t[k] in VSIGN:
                k -= 1
            # k at consonant (or vowel); walk back over C+H clusters
            while k - 2 >= 0 and t[k - 1] == H and t[k - 2] in CONS:
                k -= 2
            if k < 0: k = 0
            t[k:k] = ['र', H]
            i += 1
            continue
        i += 1
    s = ''.join(t)
    s = s.replace(H + H, H).replace('ृृ', 'ॄ')
    s = re.sub('([ंँ])([ािीुूृॄेैोौ]+)', r'\2\1', s)
    s = re.sub('([ािीुूृॄेैोौ]+)(्र)', r'\2\1', s)       # ˝ typed after the matra
    s = re.sub('ॄ(?=[क-ढत-धप-ह])', 'ृ', s)          # ॄ is long ṝ only before न/ण (पितॄन्)
    s = re.sub('र्([अआइईउऊएऐओऔ])', r'\1र्', s)        # reph typed before an initial vowel
    for x, y in (('ोे', 'ो'), ('ेो', 'ो'), ('ुु', 'ु'), ('ूू', 'ू'), ('ॄृ', 'ॄ'), ('ॄॄ', 'ॄ'),
                 ('ैै', 'ै'), ('़़', '़'), ('ंं', 'ं'), ('ाा', 'ा')):
        s = s.replace(x, y)
    s = re.sub('([ेो]ं?)े', r'\1', s)          # e-matra printed twice
    for a, b in (('अा', 'आ'), ('आे', 'ओ'), ('आै', 'औ'), ('ाे', 'ो'), ('ाै', 'ौ'),
                 ('ंे', 'ें'), ('ंा', 'ां'), ('ंी', 'ीं'), ('ंै', 'ैं'), ('ंो', 'ों'),
                 ('ए े', 'ऐ'), ('एे', 'ऐ'), ('ं ', 'ं '), ('ंु', 'ुं'), ('ंू', 'ूं'),
                 ('ँा', 'ाँ'), ('ँे', 'ेँ'), ('़्', '़्')):
        s = s.replace(a, b)
    s = s.replace('़्', '़्')
    return s


def to_unicode(s):
    return reorder(tokens(s))


def page_lines(doc, p):
    # Split every span into runs by the characters' own baselines, so two
    # printed lines inside one span come out as two lines.
    runs = []
    for sp in doc[p].get_texttrace():
        font = sp['font'].split('+')[-1]
        if not font.startswith('Chanakya'):
            continue
        cur = None
        for c in sp['chars']:
            y = round(c[2][1])
            x = c[2][0]
            if cur is None or abs(y - cur['y']) > 2 or x < cur['xl'] - 30:
                cur = {'y': y, 'x0': x, 'xl': x, 'font': font, 'size': sp['size'], 'raw': ''}
                runs.append(cur)
            cur['raw'] += chr(c[0]); cur['xl'] = x
    # A combining glyph is sometimes set as a run of its own, a point or two off the
    # baseline and of zero width: the ृ that makes ॄ in पितॄन्, the ्र of सहस्र.  It belongs at
    # the end of the run immediately to its left on the same line.
    keep = []
    for r in runs:
        if len(r['raw']) == 1 and r['raw'] in 'Î˝˛¸ÔÈ‰Í' and r['xl'] == r['x0']:
            left = [q for q in runs if q is not r and q['font'] == r['font']
                    and abs(q['y'] - r['y']) <= 3 and q['xl'] <= r['x0'] + 0.5
                    and r['x0'] - q['xl'] < 15 and len(q['raw']) > 1]
            if left:
                max(left, key=lambda q: q['xl'])['raw'] += r['raw']
                continue
        keep.append(r)
    runs = keep
    out = []
    for r in sorted(runs, key=lambda r: (r['x0'] > 220, r['y'], r['x0'])):
        if not r['raw'].strip():
            continue
        out.append({'page': p + 1, 'y': r['y'], 'x0': round(r['x0'], 1), 'x1': round(r['xl'], 1),
                    'font': r['font'],
                    'size': round(r['size'], 1), 'raw': r['raw'], 'text': to_unicode(r['raw'])})
    return out


if __name__ == '__main__':
    import fitz
    doc = fitz.open(sys.argv[1])
    a, b = int(sys.argv[2]), int(sys.argv[3])
    for p in range(a - 1, min(b, doc.page_count)):
        for ln in page_lines(doc, p):
            print(json.dumps(ln, ensure_ascii=False))
