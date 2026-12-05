#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Collate the corpus Rudram, word for word, against Weber's Taittirīya Saṁhitā on TITUS.

Weber's edition (TITUS, YVB TS, part 24 = TS 4.5, part 26 = TS 4.7) is the scholarly edition of
the Saṁhitā. It is read here, never printed: TITUS does not permit republication. Accents are
stripped on both sides, because TITUS marks udātta and svarita in transliteration while the
corpus marks anudātta and svarita in Devanāgarī; the accents were collated separately against
vignanam (bin/rudram_collate.py). What this compares is the words.

Levelled before comparing: spacing and daṇḍas; avagraha; ʰ for h and r̥ for ṛ; the Taittirīya
anusvāra `gṁ` against Weber's `ṁ`; a nasal before a stop written as anusvāra; `cch` against `ch`;
the visarga before a sibilant against the doubled sibilant.

Usage: rudram_collate_titus.py <titus page dir> {nam|cha}
"""
import html, re, sys, unicodedata, difflib, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from dev2iast import dev2iast

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILES = {'nam': ('veda/taittiriya/08_sri_rudram_namakam.txt', 'ts024.htm'),
         'cha': ('veda/taittiriya/09_sri_rudram_chamakam.txt', 'ts026.htm')}

def titus_paragraphs(path):
    x = open(path, encoding='utf-8', errors='replace').read()
    x = re.sub(r'<script.*?</script>', '', x, flags=re.S | re.I)
    t = html.unescape(re.sub(r'<[^>]+>', ' ', x))
    paras, cur = {}, None
    for line in t.split('\n'):
        m = re.search(r'Paragraph:\s*(\d+)', line)
        if m:
            cur = int(m.group(1)); paras.setdefault(cur, []); continue
        m = re.search(r'Sentence:\s*\S+\s+(.*)$', line)
        if m and cur is not None:
            paras[cur].append(m.group(1))
    return {k: ' '.join(v) for k, v in paras.items()}

def corpus_units(path):
    t = open(os.path.join(ROOT, path), encoding='utf-8').read()
    out = []
    for body in re.split(r'(?m)^--- verse \d+ .*---$', t)[1:]:
        deva = re.search(r'(?ms)^deva:\n(.*?)^iast:', body).group(1)
        out.append(deva)
    return out

def norm_titus(s):
    s = unicodedata.normalize('NFD', s)
    s = s.replace('s\u0301', '\u015b').replace('S\u0301', '\u015a')   # keep ś: its acute is a letter, not an accent
    s = s.replace('\u0301', '').replace('\u0300', '')                     # udātta and svarita marks
    s = unicodedata.normalize('NFC', s)
    s = re.sub(r'as\s*\\\s*', 'aḥ ', s)  # Weber's pausa "námas \\" before the next sentence
    s = s.replace('\u02b0', 'h').replace('r\u0325', 'ṛ').replace('l\u0325', 'ḷ').replace('ṃ', 'ṁ')
    return s

def norm_both(s):
    s = s.lower()
    s = re.sub(r"[\s/|।॥'’‘\-,.()0-9०-९]", '', s)
    s = s.replace('gṁ', 'ṁ').replace('ṃ', 'ṁ').replace('cch', 'ch')
    s = re.sub(r'[ṅñṇnm](?=[kgcjṭḍtdpbhkhghchjhṭhḍhthdhphbh])', 'ṁ', s)
    s = re.sub(r'm(?=[kgcjṭḍtdpbylvrśṣsh])', 'ṁ', s)
    s = re.sub(r'ḥ(?=[śṣs])', 'S', s); s = re.sub(r'([śṣs])(?=\1)', 'S', s)
    s = s.replace('SS', 'S')
    s = re.sub(r'aḥ(?=[gjḍdbnmyrlv])', 'o', s)   # visarga sandhi across Weber's sentence breaks
    s = re.sub(r'aḥ(?=[aāiīuūeo])', 'a', s)
    s = s.replace('oṁ', '', 1) if s.startswith('oṁ') else s
    return s

def main(tdir, k):
    path, page = FILES[k]
    paras = titus_paragraphs(os.path.join(tdir, page))
    units = corpus_units(path)
    total = 0
    for i, deva in enumerate(units, 1):
        a = norm_both(dev2iast(deva))
        b = norm_both(norm_titus(paras.get(i, '')))
        sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
        diffs = [(tag, a[i1:i2], b[j1:j2], a[max(0, i1-12):i2+12], b[max(0, j1-12):j2+12])
                 for tag, i1, i2, j1, j2 in sm.get_opcodes() if tag != 'equal']
        total += len(diffs)
        print(f'== anuvāka {i}: corpus {len(a)} chars, Weber {len(b)} chars, {len(diffs)} differences, ratio {sm.ratio():.4f}')
        for tag, x, y, cx, cy in diffs:
            print(f'   {tag:7} corpus[{x}] weber[{y}]   …{cx}…  |  …{cy}…')
    print('total differences', total)

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
