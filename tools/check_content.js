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
console.log(bad?'FAIL '+bad:'PASS');process.exit(bad?1:0);
