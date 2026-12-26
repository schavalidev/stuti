#!/usr/bin/env python3
"""Decoded Gita Press Mahabharata lines (JSONL from decode.py or chanakya.py)
-> adhyayas of numbered verses, each with the print's own Hindi translation.

usage: structure.py <vol.jsonl> <out.json>

Reading order: page, then column (Chanakya volumes are two-column), then y.
A Sanskrit verse ends at ॥N॥; the Hindi paragraph that follows it ends with
the same ॥N॥ (or ॥N-M॥ for a group) and is attached by that number, never by
position.  An adhyaya ends at the Sanskrit colophon "इति श्रीमहाभारते ...
॥N॥", which gives the parvan, the upaparvan and the adhyaya number.  The
print's own verse total, "(... कुल N श्लोक हैं)", is kept as a check.
"""
import json, re, sys

DEV_NUM = '०१२३४५६७८९'
HINDI = set('है हैं में से ने था थे थी हुआ हुए हुई किया करते करके गया गये गयी कहते बोले जो '
            'यह वह उस इस उन इन और कहा लिये लिए आप मैं हम तुम अपने अपनी उनके उसके इसके '
            'जाता जाती जाते रहा रहे रही होता होते होती दिया दिये नहीं भी तब जब तथा-साथ ही-नहीं'.split())


def dnum(s):
    return int(''.join(str(DEV_NUM.index(c)) for c in s if c in DEV_NUM) or 0)


def norm(t):
    t = t.replace('\u200d', '').replace('\u200c', '')
    t = re.sub(r'\s*।\s*।\s*', '॥', t)
    t = re.sub(r'॥\s*([०-९\-–]+)\s*॥', r'॥\1॥', t)
    t = re.sub(r'\s+।', ' ।', t)
    t = re.sub(r'([^\s])।', r'\1 ।', t)
    t = re.sub(r'\s{2,}', ' ', t)
    return t.strip()


def is_hindi(text, font):
    if font == 'HindiContinuation':
        return True
    if text.rstrip().endswith('—') or text.rstrip().endswith('-'):
        return True                         # Hindi speaker label, e.g. युधिष्ठिरने पूछा—
    wl = re.findall(r'[\u0900-\u097F]+', text)
    words = set(wl)
    if len(words & HINDI) >= 1 and not text.rstrip().endswith('उवाच'):
        return True
    if 'Chanakya' not in font:
        # GP Hindi glues its postpositions on: देशको, कुमारने, सेनाके, भीमका
        score = sum(1 for w in wl if len(w) > 3 and w.endswith(
            ('को', 'ने', 'से', 'का', 'की', 'के', 'में', 'पर', 'द्वारा', 'वाले', 'वाली')))
        if any(c in text for c in 'ड़ढ़ँ'):
            score += 1
        if score >= 2:
            return True
    if 'Chanakya' in font:
        return not ('Bold' in font)
    return False


END = re.compile(r'॥([०-९]+(?:[\-–][०-९]+)?)॥\s*\)?\s*$')


def lines_in_order(path):
    rows = [json.loads(l) for l in open(path)]
    if not any('x1' in r for r in rows[:50]):
        rows.sort(key=lambda r: (r['page'], r['y'], r['x0']))
        return rows
    # Two-column pages: a full-width line (heading, colophon) divides the page
    # into bands; inside each band read the left column, then the right.
    out = []
    pages = {}
    for r in rows:
        pages.setdefault(r['page'], []).append(r)
    for p in sorted(pages):
        rs = sorted(pages[p], key=lambda r: (r['y'], r['x0']))
        band = 0
        ytop = rs[0]['y'] if rs else 0
        rs = [r for r in rs if not (r['y'] <= ytop + 4 and
              (']' in r['text'] or 'ऽध्याय' in r['text'] or '[' in r['text']
               or re.fullmatch(r'[\d०-९\s]+', r['text'])))]
        # the text layer breaks one printed line into several runs, often inside a word
        # (पितृ|न्, कूट|स्थो) or before a verse number standing apart (…ग्रहः|॥१०॥);
        # real spaces are characters in the runs, so a run is joined on with nothing between
        merged = []
        for r in rs:
            q = merged[-1] if merged else None
            if q and abs(r['y'] - q['y']) <= 2 and r['font'] == q['font'] \
                    and (r['x0'] > 220) == (q['x0'] > 220) and r['x0'] >= q['x1'] - 1:
                q['text'] += r['text']; q['raw'] += r['raw']; q['x1'] = r['x1']
                continue
            merged.append(dict(r))
        rs = merged
        for r in rs:
            wide = r['x0'] < 200 and r.get('x1', 0) > 245
            if wide:
                band += 1; r['band'] = band; r['col'] = 0; band += 1
            else:
                r['band'] = band; r['col'] = 1 if r['x0'] > 220 else 0
        out += sorted(rs, key=lambda r: (r['band'], r['col'], r['y'], r['x0']))
    return out


def build(path):
    adhy = []
    cur = None
    sa_buf = []        # pending Sanskrit lines
    hi_buf = []        # pending Hindi lines
    speaker = None
    state = 'body'     # body | colophon_sa | colophon_hi | heading
    def new_adhyaya():
        return {'verses': [], 'extras': [], 'speakers': {}, 'colophon': '', 'pages': [],
                'gp_total': None, 'heading': ''}
    def flush_hindi(force_num=None):
        nonlocal hi_buf
        if not hi_buf or cur is None:
            hi_buf = []; return
        text = ''
        for h in hi_buf:
            text = text[:-1] + h if text.endswith('-') else (text + ' ' + h if text else h)
        m = END.search(text)
        nums = None
        if m:
            a = m.group(1).replace('–', '-').split('-')
            nums = (dnum(a[0]), dnum(a[-1]))
            text = text[:m.start()].rstrip()
        target = None
        if nums:
            for v in cur['verses']:
                if v['n'] == nums[1] or v['n'] == nums[0]:
                    target = v
            if target is None and cur['verses']:
                target = cur['verses'][-1]
        else:
            for v in reversed(cur['verses']):
                if v.get('extra') and not v.get('hi'):
                    target = v; break
            if target is None and cur['verses']:
                target = cur['verses'][-1]
        if target is not None:
            target['hi'] = (target.get('hi', '') + ' ' + text).strip()
            if nums and nums[0] != nums[1]:
                target['hi_range'] = f'{nums[0]}-{nums[1]}'
        hi_buf = []

    rows = lines_in_order(path)
    indent = None
    if rows and 'x1' not in rows[0]:
        # Unicode volumes: verse lines sit at one indent; a Hindi paragraph's
        # continuation lines start further left.
        from collections import Counter
        c = Counter(round(r['x0']) for r in rows if norm(r['text']).endswith('।'))
        indent = c.most_common(1)[0][0] if c else None
    for r in rows:
        t = norm(r['text'])
        if indent is not None and r['x0'] < indent - 10 and not t.startswith('इति'):
            r['font'] = 'HindiContinuation'
        font = r.get('font', '')
        if not t or '⟦' in t and len(re.sub(r'⟦[^⟧]*⟧', '', t).strip()) < 3:
            continue
        if re.fullmatch(r'\(.*पर्व\)', t) or t.endswith('पर्व)'):
            continue                       # upaparvan title
        if t.endswith(']') or t.startswith('[') or re.fullmatch(r'[०-९\s]+', t):
            continue                       # running heads, page numbers
        if t.startswith('*'):
            continue                       # footnotes
        if cur is None:
            cur = new_adhyaya()
        if r['page'] not in cur['pages']:
            cur['pages'].append(r['page'])

        if state == 'colophon_sa':
            cur['colophon'] += ' ' + t
            if '॥' in t and END.search(cur['colophon']):
                state = 'after_colophon'
            continue
        if t.startswith('इति श्रीमहाभारते') or t.startswith('इति श्री महाभारते'):
            flush_hindi()
            cur['colophon'] = t
            state = 'after_colophon' if END.search(t) else 'colophon_sa'
            continue
        if t.startswith('इस प्रकार श्रीमहाभारत'):
            state = 'colophon_hi'; chi = 0; continue
        if state == 'colophon_hi':
            chi += 1
            if re.search(r'ऽध्यायः\s*$', t) and len(t) < 40 or chi > 3:
                state = 'after_colophon'   # the Hindi colophon ran out without its ॥
            else:
                if '॥' in t:
                    state = 'after_colophon'
                continue
        m = re.search(r'कुल\s+([०-९]+)\s+श्लोक', t)
        if m and t.startswith('('):
            cur['gp_total'] = dnum(m.group(1)); continue
        if re.search(r'ऽध्यायः\s*$', t) and len(t) < 40 and not t.startswith('इति'):
            # adhyaya heading: closes the previous one if it had a colophon
            if state == 'after_colophon':
                if cur['verses']:
                    adhy.append(cur)
                cur = new_adhyaya(); cur['pages'].append(r['page'])
            cur['heading'] = t
            state = 'heading'
            continue
        if state == 'after_colophon':
            # anything before the next heading is the next adhyaya's preamble
            if cur['verses']:
                adhy.append(cur); cur = new_adhyaya(); cur['pages'].append(r['page'])
            state = 'heading'
        if state == 'heading' and re.fullmatch(r'[\u0900-\u097F ]+(उवाच|ऊचुः|उवाचतुः)', t):
            state = 'body'
        if state == 'heading':
            # summary line(s) of the adhyaya, in Hindi, until first speaker or verse
            if not END.search(t) and not t.endswith('उवाच') and not t.endswith('।'):
                cur['summary'] = (cur.get('summary', '') + ' ' + t).strip()
                continue
            state = 'body'
        if re.fullmatch(r'[\u0900-\u097F ]+(उवाच|ऊचुः|उवाचतुः)', t) and len(t) < 40:
            flush_hindi()
            speaker = t
            continue
        if is_hindi(t, font):
            hi_buf.append(t)
            if END.search(t):
                flush_hindi()
            continue
        # Sanskrit verse line
        if len(re.sub(r'[\s।॥]', '', t)) <= 2:
            continue                       # rotated plate caption, one glyph per line
        if hi_buf:
            flush_hindi()
        sa_buf.append(t)
        m = END.search(t)
        closes_extra = t.endswith('॥)') or (t.endswith('॥') and not m)
        if m or closes_extra:
            text_lines = [re.sub(r'\s*॥[०-९\-–]*॥\s*\)?\s*$', '', x).strip() for x in sa_buf]
            extra = sa_buf[0].startswith('(')
            if extra:
                text_lines[0] = text_lines[0].lstrip('(').strip()
                text_lines[-1] = text_lines[-1].rstrip(')').rstrip('॥').strip()
            v = {'lines': text_lines, 'page': r['page']}
            if m and not extra:
                a = m.group(1).replace('–', '-').split('-')
                v['n'] = dnum(a[-1])
                if len(a) > 1:
                    v['n_from'] = dnum(a[0])
            else:
                v['n'] = None; v['extra'] = True
            if speaker:
                v['speaker'] = speaker; speaker = None
            cur['verses'].append(v)
            sa_buf = []
    if cur and cur['verses']:
        flush_hindi()
        adhy.append(cur)
    return adhy


PARVANS = {1: ['आदि', 'सभा'], 2: ['वन', 'विराट'], 3: ['उद्योग', 'भीष्म'],
           4: ['द्रोण', 'कर्ण', 'शल्य', 'सौप्तिक', 'स्त्री'], 5: ['शान्ति'],
           6: ['अनुशासन', 'आश्वमेधिक', 'आश्रमवासिक', 'मौसल', 'महाप्रस्थानिक', 'स्वर्गारोहण']}


def parse_colophon(c, vol, prev):
    """prev = (parvan, n) of the adhyaya before, used when the print's
    colophon is misspelt or cut short."""
    c = norm(c)
    body = re.sub(r'^इति श्री\s?महाभारते\s*', '', c)
    body = re.sub(r'शतसाहस्र्यां संहितायां वैयासिक्याम्?', '', body)
    m = re.search(r'॥([०-९]+)॥', body)
    n = dnum(m.group(1)) if m else None
    best = None
    for k in PARVANS[vol]:
        pos = body.find(k + 'पर्व')
        if pos < 0:
            pos = body.find(k + 'े पर्व')
        if pos >= 0 and (best is None or pos < best[0]):
            best = (pos, k)
    parvan = best[1] if best else (prev[0] if prev else PARVANS[vol][0])
    flag = []
    if prev and best and parvan != prev[0] and n not in (None, 1):
        parvan = prev[0]; flag.append('parvan word in topic ignored')
    if n is not None and 'गीतासूपनिषत्सु' in body and parvan == 'भीष्म':
        flag.append(f'Gita adhyaya {n}'); n = 24 + n
    if best is None:
        flag.append('parvan carried forward')
    if n is None:
        n = (prev[1] + 1) if prev and prev[0] == parvan else 1
        flag.append('number inferred')
    body = re.split(r'इस प्रकार|॥', body)[0]       # the Hindi colophon is not part of the topic
    words = body.split()
    up = [w for w in words if w.endswith('पर्वणि') and not w.startswith(parvan)]
    topic = ' '.join(w for w in words if not w.endswith('पर्वणि') and 'ऽध्याय' not in w
                     and '॥' not in w and w != 'पर्वणि')
    return {'parvan': parvan, 'upaparvan': up[0] if up else '', 'topic': topic, 'n': n,
            'flag': flag}


if __name__ == '__main__':
    adhy0 = build(sys.argv[1])
    # split where the verse numbering starts again (a colophon the reader missed)
    adhy = []
    for a in adhy0:
        cut = [0]
        last = 0
        for i, v in enumerate(a['verses']):
            if v.get('n'):
                if v['n'] <= 2 and last >= 8:
                    cut.append(i)
                last = v['n']
        if len(cut) == 1:
            adhy.append(a); continue
        cut.append(len(a['verses']))
        for k in range(len(cut) - 1):
            b = dict(a); b['verses'] = a['verses'][cut[k]:cut[k + 1]]
            if k < len(cut) - 2:
                b['colophon'] = ''; b['gp_total'] = None; b['missing_colophon'] = True
            adhy.append(b)
    vol = int(re.search(r'[vw](\d)\.jsonl', sys.argv[1]).group(1))
    prev = None
    for a in adhy:
        a['col'] = parse_colophon(a['colophon'], vol, prev) if a['colophon'] else None
        if a['col'] and a['col']['n'] > 400:
            a['col'] = None
        if a['col'] is None and prev and len(a['verses']) >= 3:
            a['col'] = {'parvan': prev[0], 'upaparvan': '', 'topic': '', 'n': prev[1] + 1,
                        'flag': ['colophon not found; number inferred']}
        if a['col']:
            prev = (a['col']['parvan'], a['col']['n'])
    json.dump(adhy, open(sys.argv[2], 'w'), ensure_ascii=False)
    ok = sum(1 for a in adhy if a['col'])
    nv = sum(len(a['verses']) for a in adhy)
    print(f'{len(adhy)} adhyayas ({ok} with colophon), {nv} verse units')
