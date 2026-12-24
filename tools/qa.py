import asyncio,sys,os
Q=os.environ.get('QA_DIR','./qa'); os.makedirs(Q,exist_ok=True)
from playwright.async_api import async_playwright
B=os.environ.get('APP_URL','http://localhost:8765/')
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch()
        errs=[]
        for name,(w,h) in {'phone':(390,844),'ipad':(1024,1366),'desk':(1440,900)}.items():
            ctx=await br.new_context(viewport={'width':w,'height':h},service_workers='block'); pg=await ctx.new_page()
            pg.on('pageerror',lambda e,n=name:errs.append((n,str(e)))); pg.on('console',lambda m,n=name: errs.append((n,m.text)) if m.type=='error' else None)
            async def go(h,shot=None):
                await pg.goto(B+h); await pg.wait_for_timeout(250)
                ov=await pg.evaluate('document.documentElement.scrollWidth-document.documentElement.clientWidth')
                if ov>1: errs.append((name,h,'overflow',ov))
                if shot: await pg.screenshot(path=f'{Q}/{name}-{shot}.png')
            await go('#/','home'); await go('#/modules','modules'); await go('#/m/ecp','guide')
            side=await pg.evaluate("getComputedStyle(document.querySelector('.jumpnav--side')).display"); bar=await pg.evaluate("getComputedStyle(document.querySelector('.jump')).display")
            print(name,'side',side,'bar',bar)
            # jump
            if bar!='none':
                await pg.click('.jump summary'); await pg.click('.jump [data-jump="management"]')
            else: await pg.click('.jumpnav--side [data-jump="management"]')
            await pg.wait_for_timeout(300)
            top=await pg.evaluate("document.getElementById('s-management').getBoundingClientRect().top"); print(' jump top',round(top), await pg.evaluate("document.getElementById('jump-pos').textContent"))
            await pg.screenshot(path=f'{Q}/{name}-jump.png')
            n=await pg.locator('.gl').count(); print(' gloss links',n)
            if n: 
                await pg.locator('.gl').first.scroll_into_view_if_needed(); await pg.locator('.gl').first.click(); print(' pop',await pg.locator('.gl-pop strong').first.inner_text()); await pg.screenshot(path=f'{Q}/{name}-gloss.png'); await pg.keyboard.press('Escape')
            await go('#/m/ecp/hy','hy'); await pg.click('input[name=hyHide][value="1"]',force=True); await pg.wait_for_timeout(150); await pg.screenshot(path=f'{Q}/{name}-hyhide.png')
            await go('#/m/ecp/cards','decks'); await go('#/m/ecp/cards/core')
            await pg.click('[data-show]'); await pg.screenshot(path=f'{Q}/{name}-card.png'); await pg.click('[data-rate="3"]')
            print(' card2',(await pg.locator('.tally span').first.inner_text()))
            await go('#/m/mc/cards/cases'); await pg.locator('[data-pick]').first.click(); await pg.screenshot(path=f'{Q}/{name}-mcq.png'); await pg.click('[data-rate="1"]')
            await go('#/m/ecp/quiz/pre')
            for i in range(8):
                await pg.locator('[data-qpick]').first.click(); await pg.click('[data-qnext]')
            print(' quiz',await pg.locator('.done-card h2').inner_text()); await pg.screenshot(path=f'{Q}/{name}-quizdone.png')
            await go('#/m/ecp/guide'); print(' testcard',(await pg.locator('.testcard p').first.inner_text())[:60])
            # clinical chapters: guide, beyond panels, step helper, decks, quiz
            for cid,path in (('dep',['Yes','Yes','Yes','No','No','No']),('psy',['No','No','No','No','Yes']),('oth',['No','No','Yes','Yes']),('epi',['Yes','Yes','No','No','Yes','No','No']),('cmh',['No','Yes','Yes, all','No']),('dem',['Yes','Yes','Yes','No','None','No','No','No','No','Yes']),('sub',['Yes','Yes','Yes','No']),('sui',['No','Yes'])):
                await go(f'#/m/{cid}',f'{cid}-guide'); await go(f'#/m/{cid}/guide/beyond'); await pg.wait_for_timeout(200)
                if not await pg.locator('.beyond').count(): errs.append((name,cid,'no beyond'))
                await pg.screenshot(path=f'{Q}/{name}-{cid}-beyond.png')
                await go(f'#/m/{cid}/helper/assess'); await pg.screenshot(path=f'{Q}/{name}-{cid}-helper0.png')
                for ans in path: await pg.locator('[data-hopt]',has_text=ans).first.click()
                print(' helper',cid,await pg.locator('.hnode h2').inner_text(),'| trail',await pg.locator('.htrail li').count())
                ov=await pg.evaluate('document.documentElement.scrollWidth-document.documentElement.clientWidth')
                if ov>1: errs.append((name,cid,'helper overflow',ov))
                await pg.screenshot(path=f'{Q}/{name}-{cid}-helper.png')
                t=await pg.locator('.hnode').bounding_box()
                if not t or t['y']>pg.viewport_size['height']: errs.append((name,cid,'helper card off screen'))
                await pg.locator('.card-nav [data-hback]').click(); n=await pg.locator('.htrail li').count()
                if n!=len(path)-1: errs.append((name,cid,'back',n))
                await pg.click('[data-hreset]')
                if await pg.locator('.htrail li').count(): errs.append((name,cid,'reset'))
                await pg.click('input[name=hStage][value=follow]',force=True); print(' stage',await pg.locator('.hnode h2').inner_text())
                await go(f'#/m/{cid}/cards',f'{cid}-decks'); print(' decks',cid,await pg.locator('.deck').count())
                for d in ('core','recs','dx','pharm','cases'): await go(f'#/m/{cid}/cards/{d}')
                await go(f'#/m/{cid}/hy'); await go(f'#/m/{cid}/recs'); await go(f'#/m/{cid}/quiz/practice')
                await go(f'#/m/{cid}/guide/'+{'oth':'anx-med'}.get(cid,'medicines')); await pg.wait_for_timeout(200); await pg.screenshot(path=f'{Q}/{name}-{cid}-med.png')
            await go('#/recs','recs'); await pg.select_option('select[name=strength]','Strong'); await pg.select_option('select[name=certainty]','High'); print(' recs',await pg.locator('.rec-count').inner_text())
            await go('#/recs/EPI4.1'); print(' rec target',await pg.locator('.rec.is-target .rec__id').inner_text())
            await go('#/m/imp','imp'); await go('#/m/imp/hy'); await go('#/m/imp/cards','imp-decks'); print(' imp decks',await pg.locator('.deck').count()); await go('#/m/imp/recs'); await go('#/m/imp/quiz/practice'); await go('#/m/imp/cards/cases')
            await go('#/emergency','emcards'); print(' emergency cards',await pg.locator('.emcard').count(),'broken',await pg.evaluate("MG_EMERGENCY.reduce((a,g)=>a.concat(g.cards),[]).reduce((n,c)=>n+[c.see].concat(c.parts).filter(p=>!MG_EMPICK(p)).length,0)"))
            await pg.locator('.emcard summary').first.click(); await pg.wait_for_timeout(100); await pg.screenshot(path=f'{Q}/{name}-emopen.png')
            await go('#/emergency/overdose','emdeep'); t=await pg.evaluate("(e=>[e.open,Math.round(e.getBoundingClientRect().top)])(document.getElementById('em-overdose'))"); print(' em deep',t)
            await pg.evaluate("document.querySelectorAll('.emcard').forEach(d=>d.open=true)"); ov=await pg.evaluate('document.documentElement.scrollWidth-document.documentElement.clientWidth')
            if ov>1: errs.append((name,'emergency overflow',ov))
            await pg.screenshot(path=f'{Q}/{name}-emall.png',full_page=True)
            await go('#/chart','chart'); await pg.fill('#chart-q','pupils'); print(' chart',await pg.locator('.chartc').count())
            await pg.click('input[name=chartTab][value=emergency]',force=True); print(' em',await pg.locator('.chartc').count()); await pg.screenshot(path=f'{Q}/{name}-em.png')
            await go('#/glossary','gloss'); await go('#/grade','grade'); await go('#/sources','sources'); await go('#/review','review'); await go('#/search/valproate','search')
            print(' search results',await pg.locator('.result').count())
            await go('#/'); print(' home mini',(await pg.locator('.mini').first.inner_text()).replace('\n',' | ')); print(' resume',(await pg.locator('.resume').inner_text()).replace('\n',' | '))
            # export/import roundtrip keys
            print(' keys',await pg.evaluate("Object.keys(localStorage).filter(k=>k.indexOf('mgs:v1:')==0).join(',')"))
            await ctx.close()
        # dark phone
        ctx=await br.new_context(viewport={'width':390,'height':844},color_scheme='dark',service_workers='block'); pg=await ctx.new_page()
        for h,s in [('#/m/mc/guide/emergency','dark-guide'),('#/recs/PSY','dark-recs'),('#/','dark-home'),('#/m/dep/guide/beyond','dark-beyond'),('#/m/dep/helper','dark-helper'),('#/m/sub/guide/medicines','dark-sub-med'),('#/m/sub/helper','dark-sub-helper'),('#/m/sui/helper','dark-sui-helper'),('#/emergency/status','dark-em')]:
            await pg.goto(B+h); await pg.wait_for_timeout(300); await pg.screenshot(path=f'{Q}/{s}.png')
        await br.close(); print('ERRS',errs)
asyncio.run(main())
