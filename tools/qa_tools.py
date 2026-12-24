"""Browser checks for the 1.7.0 screens (exam, mistakes, bookmarks, medicines, library, refer, first line, changes, handouts)
and a backup export and import round trip. Serve the app on 8765 first. Expect: ERRS []"""
import asyncio,os,json
Q=os.environ.get('QA_DIR','./qa'); os.makedirs(Q,exist_ok=True)
from playwright.async_api import async_playwright
B=os.environ.get('APP_URL','http://localhost:8765/')
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(); errs=[]
        for name,(w,h) in {'phone':(390,844),'ipad':(1024,1366),'desk':(1440,900)}.items():
            ctx=await br.new_context(viewport={'width':w,'height':h},service_workers='block',accept_downloads=True); pg=await ctx.new_page()
            pg.on('pageerror',lambda e,n=name:errs.append((n,str(e)))); pg.on('console',lambda m,n=name: errs.append((n,m.text)) if m.type=='error' else None)
            async def over(t):
                ov=await pg.evaluate('document.documentElement.scrollWidth-document.documentElement.clientWidth')
                if ov>1: errs.append((name,t,'overflow',ov))
            async def go(u,shot=None):
                await pg.goto(B+u); await pg.wait_for_timeout(200); await over(u)
                if shot: await pg.screenshot(path=f'{Q}/{name}-t-{shot}.png')
            def need(c,*m):
                if not c: errs.append((name,)+m)
            await go('#/','home')
            # exam: 10 questions, untimed, 1 chapter filter, leave and return, reload, finish
            await go('#/exam','exam'); await pg.click('input[name=exN][value="10"]',force=True)
            print(name,await pg.inner_text('#ex-sum'))
            await pg.click('[data-exam-start]'); await pg.wait_for_selector('[data-xpick]'); need(await pg.locator('#ex-clock').count()==1,'clock')
            await pg.click('[data-xpick] >> nth=0'); await pg.click('[data-xflag]'); await pg.screenshot(path=f'{Q}/{name}-t-run.png'); await pg.click('.xnav [data-xgo="1"]')
            await go('#/'); await pg.wait_for_timeout(100); need('In progress' in await pg.inner_text('.hubs'),'home exam meta')
            await go('#/exam'); await pg.click('a[href="#/exam/run"]'); await pg.reload(); await pg.wait_for_timeout(200)
            need('Question 2 of 10' in await pg.inner_text('#exam'),'resume'); need(await pg.locator('.xq.is-flag').count()==1,'flag kept')
            for i in range(1,9):
                await pg.keyboard.press('b'); await pg.click(f'.xnav [data-xgo="{i+1}"]')
            await pg.click('.xnav [data-xend]'); need('1 question has no answer' in await pg.inner_text('#exam'),'unanswered'); await pg.screenshot(path=f'{Q}/{name}-t-end.png')
            await pg.click('[data-xyes]'); await pg.wait_for_selector('.done-card'); r=await pg.inner_text('.done-card h1'); print(' exam',r); await pg.go_back(); await pg.wait_for_timeout(200); need(not await pg.locator('text=No exam in progress').count(),'back after finish'); await go('#/exam/result'); await over('result'); await pg.screenshot(path=f'{Q}/{name}-t-result.png')
            right=int(r.split()[0]); need(await pg.locator('.xrev.is-wrong').count()==10-right,'review count')
            await go('#/mistakes','mistakes'); n=await pg.locator('[data-unmiss]').count(); need(n==10-right,'mistakes',n,right)
            await pg.locator('.check summary').first.click(); await pg.locator('[data-unmiss]').first.click(); need(await pg.locator('[data-unmiss]').count()==n-1,'unmiss')
            await go('#/mistakes/practice','practice'); need(await pg.locator('[data-pick]').count()>1,'practice')
            # the clock runs out
            await pg.evaluate("localStorage.setItem('mgs:v1:examRun',JSON.stringify({k:['dep/cases/'+MG.data.dep.cards.cases[0].id],o:[[0,1,2,3]],p:[null],f:[0],i:0,timed:true,start:Date.now()-88000,end:Date.now()+1500}))")
            await go('#/exam/run'); await pg.wait_for_selector('.done-card',timeout=6000); need('TIME IS UP' in (await pg.inner_text('.done-card')).upper(),'time up')
            # bookmarks
            for u,sel in [('#/m/dep/guide/assess','#s-assess .mark'),('#/recs/DEP3','#rec-DEP3 .mark'),('#/m/dep/cards/core','.face .mark'),('#/medicines/lithium','#med-lithium .mark'),('#/emergency/status','#em-status .mark'),('#/first/dep/0','.mark'),('#/handouts/delirium','.mark'),('#/psychosocial/emdr','#lib-emdr .mark'),('#/grade','.gsec .mark')]:
                await go(u); await pg.locator(sel).first.click(); need(await pg.locator(sel).first.get_attribute('aria-pressed')=='true','mark',u)
            await go('#/saved','saved'); hrefs=await pg.eval_on_selector_all('.saved a','a=>a.map(x=>x.getAttribute("href"))'); need(len(hrefs)==9,'saved',len(hrefs))
            for u in hrefs:
                await go(u); need(await pg.locator('.mark[aria-pressed=true]').count()>=1,'mark lands',u)
            # medicines
            await go('#/medicines','meds'); bad=await pg.evaluate('MG_MEDCHECK()'); need(not bad,'med pointers',bad)
            ids=await pg.evaluate('MG_MEDS.map(m=>m.id)')
            await pg.evaluate("document.querySelectorAll('.med').forEach(d=>d.open=true)"); await pg.wait_for_timeout(300); await over('meds open'); empty=await pg.evaluate("[...document.querySelectorAll('.med .emcard__b')].filter(b=>b.textContent.length<60).map(b=>b.parentNode.id)"); need(not empty,'empty med',empty)
            if name=='phone': open(f'{Q}/medicines.txt','w').write(await pg.evaluate("[...document.querySelectorAll('.med')].map(d=>d.innerText).join('\\n\\n=====\\n')"))
            await pg.fill('#med-q','mania'); print(' meds mania',await pg.locator('.med').count(),'of',len(ids)); await go('#/medicines/valproate','med-open')
            # library, refer, first line, changes
            for v,c in (('psychosocial','.lib'),('refer','.refc'),('changes','.chg')):
                await go('#/'+v,v); print(' ',v,await pg.locator(c).count()); await pg.evaluate("document.querySelectorAll('.emcard').forEach(d=>d.open=true)"); await over(v+' open'); await pg.screenshot(path=f'{Q}/{name}-t-{v}-open.png')
            await go('#/first','first')
            for c in await pg.evaluate('MG_FIRSTLINE.map(c=>[c.id,c.cases.length])'):
                await go('#/first/'+c[0])
                for i in range(c[1]): await go(f'#/first/{c[0]}/{i}'); need(await pg.locator('.hnode h3').count()>=1,'first',c,i)
            await go('#/first/dep/0','first-open'); await go('#/handouts','handouts'); await go('#/handouts/suicide-risk','handout')
            # Back keeps the open cards and the place
            for v,sel in (('refer','.refc:nth-of-type(5)'),('medicines','#med-phenytoin'),('changes','#chg-epi'),('psychosocial','#lib-emdr'),('emergency','#em-overdose')):
                await go('#/'+v); await pg.locator(sel+' summary').first.click(); await pg.wait_for_timeout(250)
                await pg.locator(sel+' a[href*="/guide/"]').last.scroll_into_view_if_needed(); await pg.wait_for_timeout(250); y=await pg.evaluate('scrollY')
                await pg.locator(sel+' a[href*="/guide/"]').last.evaluate('a=>a.click()'); await pg.wait_for_timeout(300); await pg.go_back(); await pg.wait_for_timeout(400)
                y2=await pg.evaluate('scrollY'); need(await pg.locator(sel+'[open]').count()==1 and abs(y-y2)<40,'back place',v,y,y2)
            await go('#/'); await go('#/refer'); need(await pg.locator('.refc[open]').count()==0,'fresh visit closed')
            # damaged stored values must not break a screen; a removed question only shortens the exam
            keep=await pg.evaluate("JSON.stringify(localStorage)")
            for k,v,u in (('examRun','{"k":["dep/cases/c01"]}','exam/run'),('exams','{}','exam'),('exams','[null,3]','exam'),('examLast','{}','exam/result'),('marks','{"#/x":null,"javascript:alert(1)":{"t":"x","k":"y","d":1}}','saved'),('mistakes','[1]','mistakes')):
                await pg.evaluate('([k,v])=>localStorage.setItem("mgs:v1:"+k,v)',[k,v]); await go('#/'+u); need(await pg.locator('#main h1,#main h2').count()>0,'bad store',k,v); need(await pg.locator('a[href^=javascript]').count()==0,'js link')
            await pg.evaluate("localStorage.setItem('mgs:v1:examRun',JSON.stringify({k:['zz/cases/c1','dep/cases/'+MG.data.dep.cards.cases[0].id],o:[[0,1,2,3],[0,1,2,3]],p:[1,2],f:[0,0],i:1,timed:false,start:Date.now(),end:0}))"); await go('#/exam/run'); need('Question 1 of 1' in await pg.inner_text('#exam'),'shortened exam')
            await pg.evaluate("s=>{localStorage.clear();Object.entries(JSON.parse(s)).forEach(([k,v])=>localStorage.setItem(k,v))}",keep)
            for q in ('bookmarks','mistakes','nurse handouts','psychosocial library','exam'):
                await go('#/search/'+q.replace(' ','%20')); need('SCREEN' in (await pg.locator('.result').first.inner_text()).upper(),'search',q)
            # backup round trip
            await go('#/about'); before=await pg.evaluate("JSON.stringify(Object.keys(localStorage).filter(k=>k.startsWith('mgs:v1:')&&!k.endsWith('lastBackup')).sort().map(k=>[k,localStorage[k]]))")
            async with pg.expect_download() as d: await pg.click('#bk-export')
            f=await (await d.value).path(); keys=list(json.load(open(f))['data']); need(all(k in keys for k in('marks','mistakes','exams')),'backup keys',keys)
            await pg.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('mgs:v1:')).forEach(k=>localStorage.removeItem(k));localStorage.setItem('mgs:v1:marks','{}');localStorage.setItem('other:app','keep')")
            await pg.reload(); pg.on('dialog',lambda x: asyncio.ensure_future(x.accept())); await pg.set_input_files('#bk-file',f); await pg.wait_for_timeout(1600)
            after=await pg.evaluate("JSON.stringify(Object.keys(localStorage).filter(k=>k.startsWith('mgs:v1:')&&!k.endsWith('lastBackup')).sort().map(k=>[k,localStorage[k]]))"); need(before==after,'backup round trip',before[:300],after[:300]); need(await pg.evaluate("localStorage['other:app']")=='keep','other app keys')
            await pg.click('#bk-undo'); await pg.wait_for_timeout(1600); need(await pg.evaluate("localStorage['mgs:v1:marks']")=='{}','undo')
            print(' backup ok'); await ctx.close()
        # handouts print on one page, A4 and Letter, even at the largest text size
        ctx=await br.new_context(viewport={'width':390,'height':844},color_scheme='dark',service_workers='block'); pg=await ctx.new_page(); await pg.goto(B); await pg.evaluate("localStorage.setItem('mgs:v1:textSize','\"125\"')")
        for i in await pg.evaluate('MG_HANDOUTS.map(x=>x.id)'):
            await pg.goto(B+'#/handouts/'+i); await pg.reload(); await pg.wait_for_timeout(200)
            for f in ('A4','Letter'):
                b=await pg.pdf(format=f,prefer_css_page_size=False,path=f'{Q}/handout-{i}-{f}.pdf'); n=b.count(b'/Type /Page\n')or b.count(b'/Type /Page')-b.count(b'/Type /Pages')
                if n!=1: errs.append(('print',i,f,n,'pages'))
        for u,s in (('#/exam','exam'),('#/medicines/lithium','med'),('#/refer/sub','refer'),('#/first/epi/2','first'),('#/handouts/overdose','handout')):
            await pg.goto(B+u); await pg.wait_for_timeout(250); await pg.screenshot(path=f'{Q}/dark-t-{s}.png')
        # offline copy: every file in the list loads, app opens with the network off
        ctx=await br.new_context(viewport={'width':390,'height':844}); pg=await ctx.new_page(); await pg.goto(B); await pg.wait_for_timeout(2500); await pg.reload(); await pg.wait_for_timeout(1500); await ctx.set_offline(True)
        await pg.goto(B+'#/medicines'); await pg.reload(); await pg.wait_for_timeout(500)
        if await pg.locator('.med').count()<40: errs.append(('offline','medicines'))
        await br.close(); print('ERRS',errs)
asyncio.run(main())
