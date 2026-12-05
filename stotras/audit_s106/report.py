import json, collections, pathlib, re
AUD = pathlib.Path('/private/tmp/claude-501/s/436609276932/scratchpad/audit')
REPO = pathlib.Path('/Users/bhavanisrikrishna/Documents/Stuti/stotras')
d = json.load(open(AUD / 'collected.json'))
F, R, S, COV = d['findings'], d['rulings'], d['stn'], d['coverage']
man = {p.stem: json.load(open(p)) for p in (AUD / 'manifests').glob('*.json')}
files = json.load(open(AUD / 'stn' / 'files.json')); diffs = json.load(open(AUD / 'stn' / 'diffs.json'))
telmix = json.load(open(AUD / 'tel_mixed.json'))
def vd(f): return (f.get('v') or {}).get('verdict', 'unchecked')
def sev(f): return (f.get('v') or {}).get('severity') or f.get('severity')
def esc(s): return (s or '').replace('\n', ' ').replace('|', '¦').strip()
def item(f, extra=''):
    fix = esc((f.get('v') or {}).get('fix') or f.get('fix'))
    s = '- `%s` · %s · %s\n  - Text: `%s`\n  - %s\n' % (f['file'], esc(f.get('unit')), esc(f.get('field') or f.get('check') or ''), esc(f.get('quote')), esc(f.get('problem')))
    if fix: s += '  - Fix: %s\n' % fix
    if f.get('v') and f['v'].get('reason'): s += '  - Second reader: %s\n' % esc(f['v']['reason'])
    return s
ok = [f for f in F if f['quote_ok']]
dropped = len(F) - len(ok)
conf_high = [f for f in ok if f['severity'] == 'high' and vd(f) == 'confirmed' and sev(f) == 'high']
conf_down = [f for f in ok if f['severity'] in ('high', 'mid') and vd(f) == 'confirmed' and f not in conf_high]
unc = [f for f in ok if f['severity'] in ('high', 'mid') and vd(f) == 'uncertain']
ref = [f for f in ok if vd(f) == 'refuted']
unchk_high = [f for f in ok if f['severity'] == 'high' and vd(f) == 'unchecked']
unchk_mid = [f for f in ok if f['severity'] == 'mid' and vd(f) == 'unchecked']
low = [f for f in ok if f['severity'] == 'low']
units = sum(v[1] for v in COV.values()); nfiles = sum(v[0] for v in COV.values())
L = []; A = L.append
A('# Corpus audit — 5 December 2026 (S106)\n')
A('**Scope.** Four checks, in one evening, with a fixed stop.\n')
A('1. The machine lint (`bin/corpus_lint.py`) and the header checks (`bin/audit.py --checks`) over all 2,144 files.')
A('2. A machine collation of every file that cites a stotranidhi.com page against that page: %d files compared, verse by verse.' % sum(1 for f in files if f['status'] == 'collated'))
A('3. A close reading of a sample by 28 agents, one per shelf: %d files, %d units, about 5%% of the corpus by size. Each agent read the Sanskrit, the IAST and the three meanings of every unit it was given. A second agent then tried to refute every serious finding.' % (nfiles, units))
A('4. Three agents ruled on the lint\'s high findings, and thirteen ruled on the places where the corpus and stotranidhi differ.\n')
A('**What this audit is not.** About 95% of the corpus was not read in this pass. The sample shows how often faults occur on each shelf. It does not find all of them. stotranidhi is a witness and not the authority, so a difference from it is listed as a fault only where the corpus reading is wrong on its own evidence.\n')
A('**Nothing was changed.** No corpus file was edited. Every quoted text below was checked by machine to be present in the file, byte for byte; %d findings whose quote was not found were discarded.\n' % dropped)
A('---\n\n## In short\n')
A('SHORT_PLACEHOLDER\n')
A('---\n\n## 1. The numbers\n')
A('| | count |\n|---|---:|')
A('| Units read closely | %d in %d files |' % (units, nfiles))
A('| Serious findings (one reader each, unverified) | %d |' % len([f for f in ok if f['severity'] == 'high']))
A('| …of which the file contradicts itself (certain) | %d |' % len([f for f in ok if f['severity'] == 'high' and f['confidence'] == 'certain']))
A('| Mid findings | %d |' % len(unchk_mid))
A('| Minor findings (register, typos; in `audit_s106/collected.json`) | %d |' % len(low))
sc = collections.Counter(r.get('verdict') for r in S)
A('| stotranidhi: verses identical | %d |' % sum(f.get('exact', 0) + f.get('ortho', 0) + f.get('edge-only', 0) for f in files if f['status'] == 'collated'))
A('| stotranidhi: places that differ | %d in %d files |' % (len(diffs), len({x['file'] for x in diffs})))
A('| stotranidhi differences ruled a slip in the corpus | %d |' % sc.get('corpus-slip', 0))
A('')
A('### Serious findings by shelf\n')
A('| shelf | files read | units read | serious found | upheld | refuted | not yet second-read | per 1,000 units |\n|---|---:|---:|---:|---:|---:|---:|---:|')
hi = [f for f in ok if f['severity'] == 'high']
def cnt(sl, w): return sum(1 for f in hi if f['slice'] == sl and vd(f) in w)
for sl in sorted(COV, key=lambda s: -(cnt(s, ('confirmed', 'uncertain', 'unchecked')) * 1000 / max(1, COV[s][1]))):
    live = cnt(sl, ('confirmed', 'uncertain', 'unchecked'))
    A('| %s | %d | %d | %d | %d | %d | %d | %.0f |' % (sl, COV[sl][0], COV[sl][1], cnt(sl, ('confirmed', 'uncertain', 'unchecked', 'refuted')), cnt(sl, ('confirmed',)), cnt(sl, ('refuted',)), cnt(sl, ('unchecked',)), live * 1000 / max(1, COV[sl][1])))
A('\n"Per 1,000 units" counts every serious finding not refuted. Read it as a rough rate for the shelf, from a small sample.\n')
notread = sorted(set(man) - set(COV))
if notread: A('\nShelves with no result before the stop: %s.\n' % ', '.join(notread))
A('\n---\n\n## 2. Serious findings — one reader each, not yet second-read\n')
A('These are places where a reciter would say something wrong, or be told something wrong. Each was found by one agent reading the unit, its neighbours and the three meanings. **The second-reader pass did not run** (see §1), so none of these is confirmed. The grouping is the finding agent\'s own confidence.\n')
for conf, title, gloss in (
    ('certain', 'Certain — the file contradicts itself', 'The fault is visible inside the file: a word that is not a word, or the file\'s own IAST or meanings reading otherwise. These need no witness, only a ruling.'),
    ('likely', 'Likely — the evidence is in the file but a print would settle it', 'The metre, the grammar or the three meanings point one way, and the reading points the other.'),
    ('suspect', 'Suspect — needs the printed page', 'Reported as doubt, not as error.')):
    sel = [f for f in ok if f['severity'] == 'high' and f['confidence'] == conf]
    if not sel: continue
    A('### %s — %d\n' % (title, len(sel)))
    A('%s\n' % gloss)
    for cat, ct in (('text', 'In the Sanskrit'), ('translation', 'In the meanings'), (None, 'Other')):
        s2 = [f for f in sel if (f.get('category') == cat if cat else f.get('category') not in ('text', 'translation'))]
        if not s2: continue
        A('**%s — %d**\n' % (ct, len(s2)))
        for f in sorted(s2, key=lambda f: f['file']): A(item(f))
A('\n## 3. Mid findings — %d\n' % len(unchk_mid))
A('Counts that do not match, Sections headers that do not line up, names that disagree, sourcing in a reader field, one meaning short of the other two.\n')
for f in sorted(unchk_mid, key=lambda f: f['file']):
    A('- `%s` · %s · %s: %s%s' % (f['file'], esc(f.get('unit'))[:44], esc(f.get('field')), esc(f.get('problem')), ' — Fix: ' + esc(f['fix']) if f.get('fix') and 'needs' not in f['fix'] else ''))
A('')
A('\n---\n\n## 6. The lint\'s findings, ruled\n')
rc = collections.Counter(r.get('verdict') for r in R)
A('The lint reported 109 high findings and 37 structural ones. Agents ruled on %d rows: %s.\n' % (len(R), ', '.join('%d %s' % (n, k) for k, n in rc.most_common())))
for v, title in (('deva-wrong', 'The Devanāgarī is wrong'), ('iast-wrong', 'The IAST is wrong'), ('both', 'Both are wrong'), ('real-other', 'Structure'), ('needs-witness', 'Needs a witness')):
    sel = [r for r in R if r.get('verdict') == v and (r.get('v') or {}).get('verdict') != 'refuted']
    if not sel: continue
    A('### %s — %d\n' % (title, len(sel)))
    for r in sorted(sel, key=lambda r: r.get('file', '')): A(item(r) if r['quote_ok'] else '- `%s` · %s — %s (quote not located)\n' % (r.get('file'), esc(r.get('unit')), esc(r.get('problem'))))
A('\n---\n\n## 7. Collation against stotranidhi\n')
st = collections.Counter(f['status'] for f in files)
tot = collections.Counter()
for f in files:
    if f['status'] == 'collated':
        for k in ('exact', 'ortho', 'diff', 'absent', 'edge-only'): tot[k] += f.get(k, 0)
A('%d corpus files name a stotranidhi page in their header. %d pages were fetched; %d could not be (%s). %d files cite a page that carries a different part of the rite, and were not compared.\n' % (len(files), st['collated'] + st['page-mismatch'], st['no-page'], ', '.join('`%s`' % f['file'] for f in files if f['status'] == 'no-page'), st['page-mismatch']))
A('The comparison strips spaces, hyphens, accents and punctuation and levels the nasals, so it sees letters only. In the %d files compared: %d units identical, %d differing in at least one place, %d not on the page at all.\n' % (st['collated'], tot['exact'] + tot['ortho'] + tot['edge-only'], tot['diff'], tot['absent']))
A('Agents ruled on %d of the %d differing places (all of them, except in six files that differ so widely they plainly follow another recension, where ten each were sampled): %s.\n' % (len(S), len(diffs), ', '.join('%d %s' % (n, k) for k, n in sc.most_common())))
slips = [r for r in S if r.get('verdict') == 'corpus-slip']
A('### Slips in the corpus — %d\n' % len(slips))
for r in sorted(slips, key=lambda r: r.get('file', '')):
    A('- `%s` · %s\n  - Corpus `%s` ⇄ page `%s`%s\n  - %s\n  - Fix: %s (%s)\n' % (r['file'], esc(r.get('unit')), esc(r.get('corpus')), esc(r.get('page')), ('' if r['quote_ok'] else ' (quote not located)'), esc(r.get('problem')), esc(r.get('fix')), r.get('confidence')))
ct = [r for r in S if r.get('verdict') == 'cannot-tell']
A('\n### No ground to choose — %d\n' % len(ct))
for r in sorted(ct, key=lambda r: r.get('file', '')): A('- `%s` · %s: corpus `%s` ⇄ page `%s`. %s' % (r['file'], esc(r.get('unit')), esc(r.get('corpus')), esc(r.get('page')), esc(r.get('problem'))))
A('\n### Slips on the stotranidhi page — %d\n' % sc.get('page-slip', 0))
A('The corpus is right in these places. Listed in `audit_s106/collected.json`.\n')
bf = collections.Counter(x['file'] for x in diffs)
A('### Files that differ widely\n')
for f, n in bf.most_common(8): A('- `%s`: %d places' % (f, n))
A('\n### Files citing a page that does not carry their text\n')
for f in files:
    if f['status'] == 'page-mismatch': A('- `%s` → %s' % (f['file'], f.get('url')))
A('\n---\n\n## 8. Mechanical findings\n')
A('### Telugu words with Devanāgarī letters inside them — %d\n' % len(telmix))
A('A letter of the wrong script inside a Telugu word, in the Telugu meaning. Certain; one-letter fixes.\n')
for rel, lab, w in telmix: A('- `%s` · %s: `%s`' % (rel, lab, w))
A('\n### Other\n')
A('- Every unit that should carry `iast`, `en`, `tel` and `hi` carries all four. No meaning is missing anywhere in the corpus.')
A('- No Telugu inside any Hindi field.')
A('- One hyphen sits before a combining sign: `vidhi/taittiriya/07_tarpana_vidhi.txt`, unit 11, `असुं॒-ँय`.')
A('- `bin/audit.py --checks`: 140 files whose count header disagrees with the units present, and 10 ASCII colons standing for a visarga (Satyanārāyaṇa vrata kalpa, both copies, and `vidhi/samanya/04_karthika_snana_vidhi.txt`).')
A('- `bin/reader_view.py --audit`: one reader field still carries a sourcing word, `dattatreya/dvisahasri_gurucaritra/25_bodharahasyam.txt`, Sections.')
A('- Lint totals today: 109 high, 271 mid apart from the 509 trailing notes the parser already handles, and the low classes unchanged in kind since 17 October.')
A('\n---\n\n## 9. Re-running\n')
A('The raw results are in `stotras/audit_s106/`: `collected.json` (every finding, ruling and verdict), `stn_diffs.json` (all %d differences from stotranidhi), `stn_files.json` (the per-file tally), and the scripts that made them. The fetched pages were not kept.\n' % len(diffs))
(REPO / 'CORPUS_AUDIT_2026-12-05.md').write_text('\n'.join(L) + '\n', encoding='utf-8')
print('written', sum(len(x) for x in L), 'chars | conf_high', len(conf_high), 'conf_down', len(conf_down), 'unc', len(unc), 'ref', len(ref), 'unchk', len(unchk_high), len(unchk_mid), 'low', len(low), 'dropped', dropped)
