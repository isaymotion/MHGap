import os
SRC=os.environ.get('SRC_DIR','./src'); APP=os.environ.get('APP_DIR','.')
import re,json
P=open(SRC+'/mhgap.txt',encoding='utf-8').read().split('\f')
abbr=[]
for pg in P[8:10]:
    for l in pg.split('\n'):
        m=re.match(r'^(\S+)\s{2,}(\S.*?)\s*$',l)
        if m: abbr.append((m[1],m[2]))
blocks=[]
for n,pg in enumerate(P[10:17],11):
    cur=[]
    for l in pg.split('\n')+['']:
        s=l.strip()
        if s.startswith(('Note: Some','1 The current')): s=''  # footnotes
        if re.match(r'^(profiles, which|Mental Health Gap|Glossar ?y?$|Glossar y)',s) or re.fullmatch(r'[ivx]+',s) or s=='Glossary': s=''
        if not s:
            if cur: blocks.append((n,cur)); cur=[]
            continue
        m=re.match(r'^(\S.*?)\s{2,}(\S.*)$',l)
        if m: cur.append((m[1].strip(),m[2].strip()))
        elif l[0].isspace(): cur.append(('',s))
        else: raise SystemExit('unsplit p%d: %r'%(n,l))
def join(parts):
    out=''
    for p in parts:
        if not p: continue
        if out and out.endswith(('-','/')): 
            print('LINEBREAK:',out[-25:],'|',p[:20]); out+=p
        else: out+=(' ' if out else '')+p
    return re.sub(r'\s+',' ',out)
special={
"Activities of daily living (ADLs)":("Activities of daily living",["ADLs"]),
"Cognitive behavioural therapy (CBT)":("Cognitive behavioural therapy",["CBT"]),
"Comorbid, comorbidity":("Comorbid",["comorbidity"]),
"Confusion, confusional state":("Confusion",["confusional state"]),
"Convulsion, convulsive movement":("Convulsion",["convulsive movement"]),
"Disinhibited behaviour, disinhibition":("Disinhibited behaviour",["disinhibition"]),
"Disorganized/disordered thinking":("Disorganized thinking",["disordered thinking"]),
"Extrapyramidal side-effects/symptoms (EPS)":("Extrapyramidal side-effects",["extrapyramidal symptoms","EPS"]),
"Interpersonal therapy (IPT)":("Interpersonal therapy",["IPT","interpersonal psychotherapy"]),
"Irritability, irritable mood":("Irritability",["irritable mood"]),
"Neuroleptic malignant syndrome (NMS)":("Neuroleptic malignant syndrome",["NMS"]),
"Suicidal thoughts/ideation":("Suicidal thoughts",["suicidal ideation"]),
"Valproic acid (sodium valproate)":("Valproic acid",["sodium valproate"]),
}
G=[]
for n,b in blocks:
    raw=join([a for a,_ in b]); d=join([c for _,c in b])
    if not raw or not d: raise SystemExit('bad block p%d %r'%(n,b))
    d=d.replace('(EML).1 ','(EML). ')
    d=d.replace('“','"').replace('”','"').replace('’',"'")
    t,aka=special.get(raw,(raw,[]))
    G.append((raw,t.replace('’',"'"),aka,d))
j=lambda x:json.dumps(x,ensure_ascii=False)
out="/* Glossary and abbreviations. Source: WHO mhGAP guideline (2023), CC BY-NC-SA 3.0 IGO. Lightly edited for the app. */\nwindow.MG_GLOSSARY = [\n"
out+=",\n".join('  { term: %s, aka: %s, def: %s }'%(j(t),j(a),j(d)) for _,t,a,d in G)
out+="\n];\nwindow.MG_ABBR = [\n"+",\n".join('  { abbr: %s, full: %s }'%(j(a),j(f)) for a,f in abbr)+"\n];\n"
open(APP+'/data/glossary.js','w',encoding='utf-8').write(out)
for r,t,a,d in G: print(r,'=>',t,a,'|',d[:30],'...',d[-30:])
left=[a for _,b in blocks for a,_ in b if a]
print(len(G),len(abbr)); print(left)
