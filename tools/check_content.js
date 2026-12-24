/* Content checks for every ready chapter: node check_content.js <app folder>
   Card ids unique, MCQ answers valid, helper graph complete, balanced bold, in-app links resolve, answer-length bias. */
const fs=require('fs'),path=require('path'),vm=require('vm');const app=process.argv[2]||'.';
const ctx={window:{},console};vm.createContext(ctx);
const load=f=>{vm.runInContext(fs.readFileSync(path.join(app,'data',f),'utf8'),ctx);if(ctx.window.MG)ctx.MG=ctx.window.MG;};
load('modules.js');load('recs.js');ctx.MG.mods.filter(m=>m.ready).forEach(m=>load('ch-'+m.id+'.js'));
const MG=ctx.MG,R=ctx.window.MG_RECS;let bad=0;const err=(...a)=>{bad++;console.log('ERR',...a);};
const link=(w,h)=>{const p=h.replace('#/','').split('/');if(p[0]==='m'){const m=MG.mod(p[1]);if(!m)return err(w,h);if(p[2]==='guide'&&p[3]&&!(MG.data[p[1]].guide.sections.some(s=>s.id===p[3])))err(w,h);if(p[2]==='helper'&&!(MG.data[p[1]]||{}).helper)err(w,h);}
 else if(p[0]==='recs'&&p[1]&&!R.some(r=>r.id===p[1]||r.mod===p[1]))err(w,h);};
MG.mods.filter(m=>m.ready).forEach(m=>{const d=MG.data[m.id],ids=new Set();let n=0,longest=0,cases=0;
 (function walk(o,w){if(typeof o==='string'){if((o.match(/\*\*/g)||[]).length%2)err(w,'bold',o.slice(0,60));if(/[—]/.test(o))err(w,'dash',o.slice(0,60));}else if(o&&typeof o==='object')for(const k in o)walk(o[k],w+'.'+k);})(d,m.id);
 const secs=d.guide.sections.map(s=>s.id);if(new Set(secs).size!==secs.length)err(m.id,'dup section');
 for(const k in d.cards)d.cards[k].forEach(c=>{n++;const key=k+'/'+c.id;if(ids.has(key))err(m.id,'dup',key);ids.add(key);
  if(c.choices){cases++;if(!(c.answer>=0&&c.answer<c.choices.length)||!c.why)err(m.id,key,'answer');const L=c.choices.map(x=>x.length);if(L[c.answer]===Math.max(...L))longest++;}else if(!c.a)err(m.id,key,'no a');});
 if(d.helper){const N=d.helper.nodes,seen=new Set(),q=d.helper.stages.map(s=>s[2]);while(q.length){const id=q.pop();if(seen.has(id))continue;seen.add(id);if(!N[id]){err(m.id,'missing node',id);continue;}(N[id].opts||N[id].next||[]).forEach(o=>q.push(o[1]));(N[id].links||[]).forEach(l=>link(m.id+' '+id,l[1]));if(!N[id].opts&&!N[id].items)err(m.id,'node',id);}
  Object.keys(N).forEach(k=>{if(!seen.has(k))err(m.id,'unreachable',k);});}
 console.log(m.id,secs.length+' sections',n+' cards',cases+' cases, correct is longest in '+longest,d.helper?Object.keys(d.helper.nodes).length+' helper steps':'');});
// emergency cards: every pointer must resolve in the chapter files
if(fs.existsSync(path.join(app,'data/emergency.js'))){load('emergency.js');let n=0;const E=new Set();
 const sec=r=>((MG.data[r[0]]||{}).guide||{sections:[]}).sections.find(s=>s.id===r[1]);
 const ok=p=>{if(Array.isArray(p)){const x=((MG.data[p[0]]||{}).helper||{nodes:{}}).nodes[p[1]];return !!(x&&x.items);}if(p.text)return true;
  if(p.chart)return ctx.window.MG_MASTER.emergencies.some(e=>e.consider.join(' ').includes(p.chart));
  if(p.row){const s=sec(p.row);return !!s&&s.body.some(b=>b.table&&b.table.rows.some(r=>r[0].includes(p.row[2])));}
  const s=sec(p.sec);if(!s)return false;if(p.has)return s.body.some(b=>typeof b==='string'&&b.replace(/\*\*/g,'').includes(p.has));const l=s.body.filter(b=>b.ul)[p.list];return !!l&&(p.item==null||!!l.ul[p.item]);};
 ctx.window.MG_EMERGENCY.forEach(g=>g.cards.forEach(c=>{n++;if(E.has(c.id))err('emergency','dup',c.id);E.add(c.id);if(!sec([c.mod,c.section]))err('emergency',c.id,'section');[c.see].concat(c.parts).forEach(p=>{if(!ok(p))err('emergency',c.id,JSON.stringify(p));});}));
 console.log('emergency',n+' cards');}
// cross-chapter screens (data/tools.js): sections, recommendations and glossary terms must exist. Medicine pointers are checked in the browser (MG_MEDCHECK, qa.py)
if(fs.existsSync(path.join(app,'data/tools.js'))){load('glossary.js');load('tools.js');const W=ctx.window;
 const sec=(w,m,s)=>{if(!(((MG.data[m]||{}).guide||{sections:[]}).sections.some(x=>x.id===s)))err(w,'section',m,s);},rec=(w,id)=>{if(!R.some(r=>r.id===id))err(w,'rec',id);};
 const uniq=(w,a)=>{if(new Set(a).size!==a.length)err(w,'duplicate id');};
 uniq('meds',W.MG_MEDS.map(m=>m.id));uniq('handouts',W.MG_HANDOUTS.map(m=>m.id));
 W.MG_PSYCHOSOCIAL.forEach(g=>g.items.forEach(x=>{if(x.gl?!W.MG_GLOSSARY.some(t=>t.term===x.gl):!x.what)err(x.n,'no definition');x.who.forEach(w=>{if(w[2])rec(x.n,w[2]);else sec(x.n,...w[3].split('/'));if(w[2]){const r=R.find(r=>r.id===w[2]);if(r&&(w[1]==='Offer')!==(r.strength==='Strong')&&!/CAMH3.3/.test(r.id))err(x.n,w[2],w[1],r.strength);}});x.how.forEach(h=>sec(x.n,h[0],h[1]));}));
 W.MG_REFER.forEach(r=>[].concat(r.here,r.ask,r.now).forEach(l=>sec('refer '+l[0],r.mod,l[1])));
 W.MG_FIRSTLINE.forEach(c=>c.cases.forEach(k=>{sec(k.n,...k.sec);k.recs.forEach(id=>rec(k.n,id));}));
 W.MG_HANDOUTS.forEach(h=>sec(h.id,...h.sec));
 (function walk(o,w){if(typeof o==='string'){if((o.match(/\*\*/g)||[]).length%2)err(w,'bold',o);if(/\u2014/.test(o))err(w,'dash',o);}else if(o&&typeof o==='object')for(const k in o)walk(o[k],w+'.'+k);})([W.MG_MEDS,W.MG_PSYCHOSOCIAL,W.MG_REFER,W.MG_FIRSTLINE,W.MG_HANDOUTS],'tools');
 console.log('tools',W.MG_MEDS.length+' medicines',W.MG_FIRSTLINE.reduce((n,c)=>n+c.cases.length,0)+' first-line situations',W.MG_HANDOUTS.length+' handouts');}
console.log(bad?'FAIL '+bad:'PASS');process.exit(bad?1:0);
