import re,sys,difflib,unicodedata
S=sys.argv[1]
ACC='॒॑᳚᳛'  # udatta, anudatta, dirgha svarita marks
def norm(t):
    t=unicodedata.normalize('NFC',t)
    t=re.sub(r'\[[^\]]*\]','',t)
    t=re.sub(r'[​-‍]','',t)
    t=t.replace(':','ः').replace('ँ','ं').replace('ॐ','ओं')
    t=re.sub(r'[0-9०-९]','',t)
    # parasavarna -> anusvara
    for n,cls in [('ङ','कखगघ'),('ञ','चछजझ'),('ण','टठडढ'),('न','तथदध'),('म','पफबभ')]:
        t=re.sub(n+'्(?=['+cls+'])','ं',t)
    t=re.sub(r'म्(?=\s|-|$)','ं',t)  # final m before pause in one source
    t=re.sub(r'[\s\-।॥_,()]','',t)
    t=t.replace('ऽ','')
    t=re.sub(r'([॒॑᳚᳛]?)([शसष])्',r'ः',t)
    t=re.sub(r'ः([॒॑᳚᳛]?)ः',r'ः',t)
    t=t.replace('द्ध्','ध्').replace('थ्स','त्स').replace('न्त्स','ंत्स')
    t=re.sub(r'म्(?=[क-ह])','ं',t)
    t=re.sub(r'ं(?=[॒॑᳚᳛]?[यवल])','',t)
    t=re.sub(r'(?<=[॒॑᳚᳛])ं','',t) if False else t
    # order: accent after anusvara/visarga
    t=re.sub('(['+ACC+']+)([ंः])',r'\2\1',t)
    return t
def aks(t): return re.findall(r'.[ऀ-ःऺ-ॏ॑-ॗॢॣ᳐-᳿]*(?:्.[ऺ-ॏ॒॑᳐-᳿]*)*',t)
def body(sto,a,b):
    L=open(sto).read().split('\n')
    return '\n'.join(L[a:b])
def vbody(v):
    L=open(v).read().split('\n')
    i=[k for k,l in enumerate(L) if 'हरिः' in l.replace('॒','') or 'ह॒रिः॒' in l][0]
    keep=[l for l in L[i+1:] if '॒' in l and not l.strip().startswith('(')]
    return '\n'.join(keep)
mode=sys.argv[2]
if mode=='nam':
    st=body(S+'/nam.txt',2,230); vi=vbody(S+'/v4.5-namaste-rudra-manyava.txt')
else:
    st=open(S+'/cha.txt').read(); st=st[:st.find('॥ ११ ॥')+6] if '॥ ११ ॥' in st else st; vi=vbody(S+'/v4.7-agnavishnoo-sajoshasemaa-vardhantu.txt')
st=re.sub(r'॥[^॥\n]*अनुवाक[^॥\n]*॥','',st)
a=aks(norm(st)); b=aks(norm(vi))
print(len(a),len(b))
sm=difflib.SequenceMatcher(None,a,b,autojunk=False)
n=0
for tag,i1,i2,j1,j2 in sm.get_opcodes():
    if tag=='equal':continue
    n+=1
    print(f'{tag:7} STO:{"".join(a[max(0,i1-4):i2+4])}  |  VIG:{"".join(b[max(0,j1-4):j2+4])}   [{"".join(a[i1:i2])}→{"".join(b[j1:j2])}]')
print('diffs',n)
