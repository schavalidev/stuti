import re,json,glob
ref={};manual=[]
for fn in sorted(glob.glob('out-0*.txt')):
    for blk in re.split(r'\n(?=id:)',open(fn,encoding='utf8').read()):
        m=re.match(r'id:\s*(\S+)',blk)
        if not m: continue
        i=m.group(1); d=re.search(r'^drik[^:]*:(.*)$',blk,re.M); v=re.search(r'^verdict[^:]*:(.*)$',blk,re.M)
        line=d.group(1) if d else ''
        ds=re.findall(r'20\d\d-\d\d-\d\d',line)
        byy={}
        for x in ds: byy.setdefault(x[:4],x)
        # a date belongs to the festival-year column; Māgha items may fall next Jan, so keep order
        if len(ds)==3 and len(set(ds))==3: cols=ds
        else: cols=None
        ref[i]={"drik":line.strip()[:300],"cols":cols,"verdict":(v.group(1).strip()[:200] if v else '')}
        if cols is None: manual.append(i)
json.dump(ref,open('reference.json','w'),ensure_ascii=False,indent=1)
print(len(ref),"entries;",len(ref)-len(manual),"auto;",len(manual),"manual")
print(" ".join(manual))
