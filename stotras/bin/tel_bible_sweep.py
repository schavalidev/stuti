#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Take the Bible-sounding forms out of the Telugu meanings, and nothing else.

    tel_bible_sweep.py            # report what would change
    tel_bible_sweep.py --write    # change it, file by file, through tel_rewrite.apply

The user's ruling (S112, 26 Dec 2026): the old book Telugu of the meanings is fine
(ప్రణామము చేసి … నమస్కరించిరి); only the style of the Telugu Bible is not — చూడుడు, కాపాడుడు,
ఏలయన. Two things are changed:

1. The -ుడు / -ుడి polite imperative becomes the ordinary polite -ండి:
   చూడుడు → చూడండి, క్షమించుడు → క్షమించండి, స్వీకరింపుడు → స్వీకరించండి,
   తెలిసికొనుడు → తెలిసికోండి, భయపడకుడు → భయపడకండి.
   A word is treated as such an imperative only if the same stem is attested in the corpus with
   the singular imperative -ుము (చూడుము beside చూడుడు). That test admits one noun, ఇనుడు ("the
   sun", beside ఇనుము "iron"), which is excluded by name. Words that are also nouns are changed
   only before punctuation or at the end of the line.
2. ఏలయన / ఏలయనగా ("for", "because") becomes ఎందుకంటే.

Only tel: fields change; tel_rewrite refuses anything else.
"""
import os, re, sys, json, collections, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import tel_rewrite as TR

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TW = re.compile(r'[\u0c00-\u0c7f]+')
NEVER = {'ఇనుడు', 'విందుడు'}
# Commands that the -ుము test misses, because the corpus has no -ుము form of the same verb.
# Found by their verb endings (-ించుడు, -ింపుడు, -ొనుడు, -పోవుడు, -ండుడు …) and read one by one;
# nouns with the same endings (విరించుడు, వక్రతుండుడు, అల్లుడు, మార్తాండుడు) are not in it.
EXTRA = set('''పోషించుడు ఆచరించుడు కీర్తించుడు అనుసరించుడు ఊరకుండుడు పఠించుడు అర్పించుడు
ఆరంభింపుడు తెప్పించుడు తీసుకొనిపోవుడు వెళ్ళగొట్టుడు సృజించుడు అలంకరించుడు నిర్వర్తింపుడు
తెప్పింపుడు నిర్మింపుడు అంటించుడు అలంకరింపుడు తెచ్చిపెట్టుడు పట్టుడు పోవుడు విశ్వసింపుడు
భక్షించుకొనుడు కాల్చివేయుడు ఖండించుడు శిక్షింపుడు మండింపుడు నశించుడు ప్రార్థించుడు ముగించుడు
పరిశీలింపుడు సత్కరింపుడు నియోగింపుడు ఏర్పరచుకొనుడు జీవించియుండుడు పుట్టించుడు పొందింపుడు
నిర్వర్తించుడు జన్మించుడు మూసుకొనుడు నిలబెట్టుడు విరమింపుడు లేకుండుడు మథింపుడు సంచరింపుడు
తీసుకొనుడు కట్టించుడు గురిచేయుడు కట్టివేయుడు నిర్ణయించుడు వెలిగింపుడు కాకుండుడు సమర్పింపుడు
జపించుడు అభ్యసించుడు మూసికొనుడు సంతోషింపుడు మథించుడు దర్శింపుడు స్పృశించుడు కొనిపోవుడు
స్పృశింపుడు నడిపించుడు జన్మింపజేయుడు'''.split())
FINAL_ONLY = {'ఎక్కుడు', 'తిరుగుడు', 'చెప్పుడు', 'చూపుడు', 'కట్టుడు', 'పాడుడు'}
PUNCT_AFTER = re.compile(r'^[\s]*([.!?,;:—\-"\'”’)]|$)')


def corpus_files():
    for r, ds, fs in os.walk(ROOT):
        ds[:] = sorted(d for d in ds if d not in ('bin', 'hyphenation') and 'audit' not in d)
        for f in sorted(fs):
            if f.endswith('.txt'):
                yield os.path.join(r, f)


def imperatives(paths):
    W = collections.Counter()
    for p in paths:
        lines = open(p, encoding='utf-8').read().split('\n')
        for n, inline in TR.fields(lines):
            W.update(TW.findall(TR.text_of(lines, n, inline)))
    return ({w for w in W if w.endswith(('ుడు', 'ుడి')) and W.get(w[:-2] + 'ము', 0) >= 2} | EXTRA) - NEVER


def convert(w):
    b = w[:-3]                       # drop ు డ ు / ు డ ి
    if b.endswith('ింపక'):           # శోకింపకుడు → శోకించకండి
        return b[:-4] + 'ించకండి'
    if w.endswith(('ింపుడు', 'ింపుడి')):
        return w[:-6] + 'ించండి'
    if w.endswith(('పోవుడు', 'పోవుడి')):        # తీసుకొనిపోవుడు → తీసుకొనిపోండి
        return w[:-5] + 'ోండి'
    if w.endswith(('ొనుడు', 'ొనుడి')):
        return w[:-5] + 'ోండి'
    return b + 'ండి'


def fix_line(t, IMP):
    out, k = [], 0
    for m in TW.finditer(t):
        w = m.group()
        new = None
        if w in IMP:
            if w in FINAL_ONLY and not PUNCT_AFTER.match(t[m.end():]):
                new = None
            else:
                new = convert(w)
        elif w in ('ఏలయన', 'ఏలయనగా'):
            new = 'ఎందుకంటే'
        if new:
            out.append(t[k:m.start()]); out.append(new); k = m.end()
    out.append(t[k:])
    return ''.join(out)


def main(write):
    paths = list(corpus_files())
    IMP = imperatives(paths)
    tot_f = tot_l = 0
    seen = collections.Counter()
    for p in paths:
        lines = open(p, encoding='utf-8').read().split('\n')
        new = {}
        for i, (n, inline) in enumerate(TR.fields(lines)):
            t = TR.text_of(lines, n, inline)
            u = fix_line(t, IMP)
            if u != t:
                new[str(i)] = u
                for a, b in zip(TW.findall(t), TW.findall(u)):
                    if a != b:
                        seen[f'{a} → {b}'] += 1
        if new:
            tot_f += 1; tot_l += len(new)
            if write:
                with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False, encoding='utf-8') as fh:
                    json.dump(new, fh, ensure_ascii=False)
                TR.apply(p, fh.name)
                os.unlink(fh.name)
    for k, v in seen.most_common():
        print(v, k)
    print(f'{tot_l} lines in {tot_f} files', '(written)' if write else '(report only)')


if __name__ == '__main__':
    main('--write' in sys.argv)
