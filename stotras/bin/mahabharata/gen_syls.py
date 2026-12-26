"""Step 1 of the syllable dictionary: write every Devanagari syllable of 1-3 consonants (with vowel signs and marks) to stdout, one per line."""
C=[chr(c) for c in range(0x0915,0x093A)]
V=['']+[chr(c) for c in range(0x093E,0x094D)]+['\u094d','\u0962','\u0963']
M=['','\u0902','\u0903','\u0901']
out=[]
for a in C:
  for a2 in (a, a+'\u093c'):
    for v in V:
      for m in M: out.append(a2+v+m)
for a in C:
  for b in C:
    for v in V:
      for m in M: out.append(a+'\u094d'+b+v+m)
for a in C:
  for b in C:
    for c in C:
      for v in V: out.append(a+'\u094d'+b+'\u094d'+c+v)
print('\n'.join(out))
