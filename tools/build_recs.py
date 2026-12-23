import os
SRC=os.environ.get('SRC_DIR','./src'); APP=os.environ.get('APP_DIR','.')
import re,json
raw=json.load(open(SRC+'/recs_raw.json'))
HEAD=re.compile(r'^(Anxiety \(ANX\)|Child and adolescent mental disorders \(CAMH\)|Conditions related to stress \(STR\)|Dementia \(DEM\)|Depression \(DEP\)|Drug use disorders \(DRU\)|Epilepsy and seizures \(EPI\)|Overarching areas \(OVE\)|Psychosis and bipolar disorder \(PSY\)|Self-harm and suicide \(SUI\))$')
merged={}
order=[]
for r in raw:
    ls=[re.sub(r'^\(continued\)\s*','',l) for l in r['lines'] if not HEAD.match(l)]
    if r['id'] not in merged: merged[r['id']]={'status':r['status'],'lines':[]}; order.append(r['id'])
    merged[r['id']]['lines']+=ls
out=[]
def emit(id,status,lines):
    # pull trailing grade line(s)
    txt=[];grade=''
    joined='\n'.join(lines)
    m=re.search(r'\n((?:Strong|Conditional)[^\n]*(?:\n[^\n]*)?certainty[^\n]*of evidence\.)\s*$',joined) or re.search(r'\n((?:Strong|Conditional) [^\n]*recommendation\. [^\n]*evidence\.)\s*$',joined)
    if m: grade=re.sub(r'\s+',' ',m.group(1)); joined=joined[:m.start()]
    # paragraphs/bullets
    blocks=[];cur=''
    for l in joined.split('\n'):
        if l.startswith('y '):
            if cur: blocks.append(cur); cur=''
            blocks.append('• '+l[2:])
        elif blocks and blocks[-1].startswith('• ') and not cur and not re.match(r'^[A-Z]',l):
            blocks[-1]+=' '+l
        elif blocks and blocks[-1].startswith('• ') and not cur and not blocks[-1].rstrip().endswith((';','.')):
            blocks[-1]+=' '+l
        else:
            cur=(cur+' '+l).strip()
            if cur.endswith(('.',':')) : blocks.append(cur); cur=''
    if cur: blocks.append(cur)
    # merge consecutive plain sentences into paragraphs only when previous doesn't end sentence
    text='\n'.join(blocks).replace('- based','-based').replace('post- traumatic','post-traumatic').replace('side- effects','side-effects').replace('family- based','family-based')
    strength='';cert=''
    if grade:
        sm=re.match(r'(Strong|Conditional)',grade); strength=sm.group(1) if sm else ''
        cm=re.search(r'(Very low|Low|Moderate|High) certainty',grade,re.I); cert=cm.group(1).capitalize() if cm else ''
    out.append({'id':id,'mod':re.match(r'[A-Z]+',id).group(0),'status':status,'text':text,'strength':strength,'certainty':cert,'grade':grade})
for id in order:
    r=merged[id]; lines=r['lines']
    # special trailing items DEM2 / SUI2 embedded
    joined='\n'.join(lines)
    extra=None
    for sp in ('DEM2 ','SUI2 '):
        k=joined.find('\n'+sp)
        if k>=0: extra=(sp.strip(),joined[k+1+len(sp):]); joined=joined[:k]
    parts=re.split(r'(?m)^(\d+\.\d+) ',joined)
    if len(parts)>1:
        pre=parts[0].strip()
        for i in range(1,len(parts),2):
            emit(id+'.'+parts[i].split('.')[1],r['status'],parts[i+1].strip().split('\n'))
    else: emit(id,r['status'],joined.split('\n'))
    if extra:
        if extra[0]=='DEM2':
            b=extra[1].split('\n'); note=' '.join(b[:2]); emit('DEM2','retained',b[2:]); out[-1]['note']=note
        else:
            out.append({'id':'SUI2','mod':'SUI','status':'none','text':re.sub(r'\s+',' ',extra[1]),'strength':'','certainty':'','grade':'No recommendation (insufficient evidence).'})
json.dump(out,open(SRC+'/recs.json','w'),indent=1,ensure_ascii=False)
for o in out: print(o['id'],'|',o['status'],'|',o['strength'],'|',o['certainty'],'|',len(o['text']))
print(len(out))
