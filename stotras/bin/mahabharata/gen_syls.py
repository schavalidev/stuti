"""Step 1 of the syllable dictionary: write every Devanagari syllable of 1-3 consonants (with vowel signs and marks) to stdout, one per line.

Also written (added S117 to clear vol 1's last failures):
  - reph before an independent vowel (निर्ऋति: र्ऋ), with marks;
  - half forms held by ZWJ: word-final (धिङ्‍), and before a last य/र/व/म/न (ष्ट्‍वा);
  - four-consonant clusters that begin with र (र्त्स्य, र्त्त्य) or end in य (स्त्र्य),
    with the Sanskrit vowel signs only.
"""
C=[chr(c) for c in range(0x0915,0x093A)]
V=['']+[chr(c) for c in range(0x093E,0x094D)]+['\u094d','\u0962','\u0963']
M=['','\u0902','\u0903','\u0901']
H='\u094d'; ZWJ='\u200d'; RA='\u0930'
IV=[chr(c) for c in range(0x0904,0x0915)]+['\u0960','\u0961']
V4=['']+[chr(c) for c in (0x093E,0x093F,0x0940,0x0941,0x0942,0x0943,0x0947,0x0948,0x094B,0x094C)]+[H]
out=[]
for a in C:
  for a2 in (a, a+'\u093c'):
    for v in V:
      for m in M: out.append(a2+v+m)
for a in C:
  for b in C:
    for v in V:
      for m in M: out.append(a+H+b+v+m)
for a in C:
  for b in C:
    for c in C:
      for v in V: out.append(a+H+b+H+c+v)
for iv in IV:
  for m in M: out.append(RA+H+iv+m)
for a in C:
  out.append(a+H+ZWJ)
  for b in C:
    out.append(a+H+b+H+ZWJ)
    for v in V: out.append(a+H+ZWJ+b+v)
    for c in ('\u092f', RA, '\u0935', '\u092e', '\u0928'):
      for v in V4: out.append(a+H+b+H+ZWJ+c+v)
for a in C:
  for b in C:
    for c in C:
      for v in V4: out.append(RA+H+a+H+b+H+c+v)
      for v in V4: out.append(a+H+b+H+c+H+'\u092f'+v)
print('\n'.join(out))
