#!/usr/bin/env python3
"""Compare the accented Devanāgarī of a corpus file with a stotranidhi page.

Read-only. It changes no corpus file. For every `deva:` line that carries a
svara mark, it finds the same words on the stotranidhi page and says whether
the page prints them with the same accents.

Each line ends in one of four classes:

  same      text and accents agree after the conventions below are levelled
  accent    the words agree, the accent marks do not
  text      the line is on the page but the words themselves differ
  absent    no part of the line was found on the page

Conventions levelled before comparing, because each has been mistaken for a
real difference before:

  - stotranidhi writes the visarga as an ASCII colon on its Veda pages;
  - it prints the dīrgha svarita as a Latin closing quote, but only on lines
    that already carry an accent (elsewhere the quote is a real quote);
  - the order of an accent mark and an anusvāra/visarga on one akṣara;
  - spaces, daṇḍas, digits, hyphens and joiners.

Usage:
    stotranidhi_accent_check.py <corpus file> [--url URL ...] [--out DIR]
    stotranidhi_accent_check.py --all [--out DIR]

Without --url the page is the stotranidhi address cited in the file's header.
Pages are cached under bin/cache/stotranidhi/.
"""
import argparse
import difflib
import hashlib
import json
import os
import re
import subprocess
import sys
import unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
CACHE = os.path.join(HERE, 'cache', 'stotranidhi')

ACC = set('॒॑॓॔᳚᳓᳜᳝᳞᳟᳛'
          '᳭᳠꣠꣡꣢꣣꣤꣥꣦꣧꣨'
          '꣩꣪꣫꣬꣭꣮꣯꣰꣱')
ACC_CORE = '॒॑᳚'
NASAL = set('ंःँ')
DROP = set(' \t ­‐‑​‌‍﻿-–—।॥|॰.,;()[]{}\'"“‘’*·')
DIGITS = set('0123456789०१२३४५६७८९')
URL_RE = re.compile(r'https?://stotranidhi\.com/[^\s`)>\]"]+')


def has_acc(s):
    return any(c in ACC for c in s)


def level_page_line(l):
    """Undo stotranidhi's two ASCII stand-ins on one page line."""
    l = unicodedata.normalize('NFC', l)
    # the quote first: the page prints `”:` for a dīrgha svarita followed by a
    # visarga, and the colon rule cannot see the akṣara through a Latin quote
    if has_acc(l):
        l = l.replace('”', '᳚')
    l = re.sub(r'(?<=[ऀ-ॿ᳐-᳿]):', 'ः', l)
    return l


def reorder(s):
    """Put accent marks before anusvāra/visarga within one run of marks."""
    out, run = [], []
    for c in s:
        if c in ACC or c in NASAL:
            run.append(c)
        else:
            if run:
                out.extend([x for x in run if x in ACC] + [x for x in run if x in NASAL])
                run = []
            out.append(c)
    if run:
        out.extend([x for x in run if x in ACC] + [x for x in run if x in NASAL])
    return ''.join(out)


def squeeze(s):
    """Accented form with spacing and punctuation removed, and a map back."""
    s = reorder(unicodedata.normalize('NFC', s).replace('ॐ', 'ओं'))
    chars, idx = [], []
    for i, c in enumerate(s):
        if c in DROP or c in DIGITS:
            continue
        chars.append(c)
        idx.append(i)
    return s, ''.join(chars), idx


def skeleton(acc):
    """Accent-free form of a squeezed string, with a map back into it."""
    chars, idx = [], []
    for i, c in enumerate(acc):
        if c in ACC:
            continue
        chars.append(c)
        idx.append(i)
    return ''.join(chars), idx


def corpus_lines(path):
    """Every accented line of every deva: field, with its verse label."""
    out, verse, in_deva = [], '', False
    for n, raw in enumerate(open(path, encoding='utf-8'), 1):
        l = raw.rstrip('\n')
        m = re.match(r'^--- verse (\S+)', l)
        if m:
            verse, in_deva = m.group(1), False
            continue
        if l.strip() == 'deva:':
            in_deva = True
            continue
        if re.match(r'^(iast|en|tel|hi|note|src|var)\s*:', l):
            in_deva = False
            continue
        if in_deva and has_acc(l):
            out.append({'file_line': n, 'verse': verse, 'text': l.strip()})
    return out


def cited_urls(path):
    head = open(path, encoding='utf-8').read().split('\n--- verse', 1)[0]
    seen = []
    for u in URL_RE.findall(head):
        u = u.rstrip('.,;*')
        if u not in seen:
            seen.append(u)
    return seen


def fetch(url):
    os.makedirs(CACHE, exist_ok=True)
    name = re.sub(r'[^a-z0-9]+', '-', url.split('stotranidhi.com/', 1)[1].lower()).strip('-')[:90]
    path = os.path.join(CACHE, name + '-' + hashlib.md5(url.encode()).hexdigest()[:6] + '.txt')
    if not os.path.exists(path) or os.path.getsize(path) < 200:
        r = subprocess.run([sys.executable, os.path.join(HERE, 'fetch_source.py'), url, '-o', path],
                           capture_output=True, text=True)
        if r.returncode != 0 or not os.path.exists(path):
            return None, (r.stderr or r.stdout).strip()[-300:]
    return path, ''


def ops(a, b, ctx=7):
    """Readable list of the places two strings differ."""
    out = []
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == 'equal':
            continue
        out.append({'corpus': a[max(0, i1 - ctx):i2 + ctx], 'page': b[max(0, j1 - ctx):j2 + ctx],
                    'corpus_only': a[i1:i2], 'page_only': b[j1:j2]})
    return out


def names(s):
    return ' '.join('U+%04X' % ord(c) for c in s)


def check(path, urls):
    rel = os.path.relpath(path, ROOT)
    res = {'file': rel, 'urls': urls, 'fetch_errors': [], 'lines': [], 'counts': {}}
    page_lines = []
    for u in urls:
        p, err = fetch(u)
        if not p:
            res['fetch_errors'].append({'url': u, 'error': err})
            continue
        page_lines += [level_page_line(l) for l in open(p, encoding='utf-8').read().split('\n')]
    lines = corpus_lines(path)
    res['accented_lines'] = len(lines)
    page_acc_marks = sum(1 for l in page_lines for c in l if c in ACC)
    res['page_accent_marks'] = page_acc_marks
    res['corpus_accent_marks'] = sum(1 for x in lines for c in x['text'] if c in ACC)
    if not page_lines:
        res['counts'] = {'no_page': len(lines)}
        return res
    _, P, _ = squeeze('\n'.join(page_lines).replace('\n', ' '))
    Ps, Pmap = skeleton(P)
    counts = {'same': 0, 'accent': 0, 'text': 0, 'absent': 0}
    for x in lines:
        _, C, _ = squeeze(x['text'])
        Cs, _ = skeleton(C)
        entry = {'file_line': x['file_line'], 'verse': x['verse'], 'corpus': x['text']}
        hits, start = [], 0
        while True:
            k = Ps.find(Cs, start)
            if k < 0:
                break
            hits.append(k)
            start = k + 1
        if hits:
            best = None
            for k in hits:
                a = Pmap[k]
                b = Pmap[k + len(Cs) - 1] + 1
                while b < len(P) and P[b] in ACC:
                    b += 1
                seg = P[a:b]
                if seg == C:
                    best = ('same', seg)
                    break
                d = ops(C, seg)
                if best is None or len(d) < len(best[2]):
                    best = ('accent', seg, d)
            entry['class'] = best[0]
            if best[0] == 'accent':
                entry['page'] = best[1]
                entry['diffs'] = best[2]
                for d in entry['diffs']:
                    d['corpus_only_cp'] = names(d['corpus_only'])
                    d['page_only_cp'] = names(d['page_only'])
        else:
            # the words differ somewhere: find the stretch of page it sits on
            seeds = []
            n = 10 if len(Cs) >= 30 else max(5, len(Cs) // 3)
            for off in range(0, max(1, len(Cs) - n + 1), max(1, n // 2)):
                k = Ps.find(Cs[off:off + n])
                if k >= 0:
                    seeds.append(k - off)
            if seeds:
                seeds.sort()
                k = max(0, seeds[len(seeds) // 2] - 6)
                win = Ps[k:k + len(Cs) + 12]
                sm = difflib.SequenceMatcher(None, Cs, win, autojunk=False)
                blocks = [b for b in sm.get_matching_blocks() if b.size]
                if blocks:
                    j1, j2 = blocks[0].b, blocks[-1].b + blocks[-1].size
                    a = Pmap[k + j1]
                    b = Pmap[min(len(Pmap) - 1, k + j2 - 1)] + 1
                    while b < len(P) and P[b] in ACC:  # keep a line-final accent mark
                        b += 1
                    seg = P[a:b]
                    entry['class'] = 'text'
                    entry['page'] = seg
                    entry['ratio'] = round(difflib.SequenceMatcher(None, C, seg, autojunk=False).ratio(), 3)
                    entry['diffs'] = ops(C, seg)
                    entry['seeds_found'] = len(seeds)
                else:
                    entry['class'] = 'absent'
            else:
                entry['class'] = 'absent'
        counts[entry['class']] += 1
        if entry['class'] != 'same':
            res['lines'].append(entry)
    res['counts'] = counts
    return res


def write_md(res, out_dir):
    name = res['file'].replace('/', '__').replace('.txt', '')
    c = res['counts']
    md = ['# ' + res['file'], '',
          'Pages: ' + (', '.join(res['urls']) or 'none cited'),
          'Accented lines in the corpus file: %d. Counts: %s.' % (res.get('accented_lines', 0), json.dumps(c)),
          'Accent marks: corpus %d, page %d.' % (res.get('corpus_accent_marks', 0), res.get('page_accent_marks', 0)), '']
    for e in res['fetch_errors']:
        md.append('FETCH FAILED: %s — %s' % (e['url'], e['error']))
    for e in res['lines']:
        md.append('## line %d, verse %s — %s%s' % (e['file_line'], e['verse'], e['class'],
                                                  (' (ratio %s)' % e['ratio']) if 'ratio' in e else ''))
        md.append('corpus: ' + e['corpus'])
        if 'page' in e:
            md.append('page:   ' + e['page'])
        for d in e.get('diffs', [])[:12]:
            md.append('  - corpus «%s» [%s]  page «%s» [%s]   in: «%s» / «%s»' % (
                d['corpus_only'], names(d['corpus_only']), d['page_only'], names(d['page_only']),
                d['corpus'], d['page']))
        md.append('')
    os.makedirs(out_dir, exist_ok=True)
    open(os.path.join(out_dir, name + '.md'), 'w', encoding='utf-8').write('\n'.join(md))
    json.dump(res, open(os.path.join(out_dir, name + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


def all_accented():
    out = []
    for d, _, fs in os.walk(ROOT):
        if os.sep + 'bin' in d or os.sep + 'hyphenation' in d:
            continue
        for f in sorted(fs):
            if f.endswith('.txt') and re.match(r'^\d', f):
                p = os.path.join(d, f)
                if corpus_lines(p):
                    out.append(p)
    return sorted(out)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('file', nargs='?')
    ap.add_argument('--url', action='append')
    ap.add_argument('--all', action='store_true')
    ap.add_argument('--out', default=os.path.join(HERE, 'cache', 'accent_check'))
    a = ap.parse_args()
    files = all_accented() if a.all else [os.path.abspath(a.file)]
    summary = []
    for p in files:
        urls = a.url or cited_urls(p)
        res = check(p, urls)
        write_md(res, a.out)
        summary.append({'file': res['file'], 'urls': res['urls'], 'accented_lines': res.get('accented_lines', 0),
                        'counts': res['counts'], 'fetch_errors': len(res['fetch_errors']),
                        'page_accent_marks': res.get('page_accent_marks', 0)})
        print('%-70s %4d  %s  page-marks %d%s' % (res['file'], res.get('accented_lines', 0), json.dumps(res['counts']),
                                                 res.get('page_accent_marks', 0),
                                                 '  FETCH-ERR' if res['fetch_errors'] else ''))
    if a.all:
        json.dump(summary, open(os.path.join(a.out, '_summary.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
