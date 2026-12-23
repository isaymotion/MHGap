"""Step 1 of recs: parse Table 1 of the 2023 guideline text into SRC_DIR/recs_raw.json.
Then run build_recs.py (-> SRC_DIR/recs.json). data/recs.js = that JSON plus a `type` list per entry
(med | psych | exercise | service), which was assigned by hand; keep the published file as the master."""
import re,json,os
SRC=os.environ.get('SRC_DIR','./src')
t=open(SRC+'/mhgap.txt').read().split('\f')
lines=[]
for i in range(19,33):
    for l in t[i].split('\n'):
        s=l.strip()
        if not s: continue
        if re.match(r'^(Mental Health Gap Ac|E xecutive summar|TABLE 1|Module and|recommendation$|number$|Strength of the recommendation and|x{1,3}[ivx]*$|xx[ivx]*$|[ivx]+$)',s): continue
        lines.append(l)
txt='\n'.join(lines); txt=txt[txt.index('ALC1 (update)'):]
pat=re.compile(r'^\s*((?:ALC|ANX|CAMH|STR|DEM|DEP|DRU|EPI|OVE|PSY|SUI)\d+)\s*\((update|new)\)',re.M)
ms=list(pat.finditer(txt)); recs=[]
for k,m in enumerate(ms):
    body=txt[m.end():ms[k+1].start() if k+1<len(ms) else len(txt)]
    bl=[re.sub(r'\s+',' ',x).strip() for x in body.split('\n')]
    recs.append({'id':m.group(1),'status':m.group(2),'lines':[x for x in bl if x]})
json.dump(recs,open(SRC+'/recs_raw.json','w'),indent=1)
print(len(recs))
