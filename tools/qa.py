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
            await go('#/recs','recs'); await pg.select_option('select[name=strength]','Strong'); await pg.select_option('select[name=certainty]','High'); print(' recs',await pg.locator('.rec-count').inner_text())
            await go('#/recs/EPI4.1'); print(' rec target',await pg.locator('.rec.is-target .rec__id').inner_text())
            await go('#/m/psy','soon'); await go('#/chart','chart'); await pg.fill('#chart-q','pupils'); print(' chart',await pg.locator('.chartc').count())
            await pg.click('input[name=chartTab][value=emergency]',force=True); print(' em',await pg.locator('.chartc').count()); await pg.screenshot(path=f'{Q}/{name}-em.png')
            await go('#/glossary','gloss'); await go('#/grade','grade'); await go('#/sources','sources'); await go('#/review','review'); await go('#/search/valproate','search')
            print(' search results',await pg.locator('.result').count())
            await go('#/'); print(' home mini',(await pg.locator('.mini').first.inner_text()).replace('\n',' | ')); print(' resume',(await pg.locator('.resume').inner_text()).replace('\n',' | '))
            # export/import roundtrip keys
            print(' keys',await pg.evaluate("Object.keys(localStorage).filter(k=>k.indexOf('mgs:v1:')==0).join(',')"))
            await ctx.close()
        # dark phone
        ctx=await br.new_context(viewport={'width':390,'height':844},color_scheme='dark',service_workers='block'); pg=await ctx.new_page()
        for h,s in [('#/m/mc/guide/emergency','dark-guide'),('#/recs/PSY','dark-recs'),('#/','dark-home')]:
            await pg.goto(B+h); await pg.wait_for_timeout(300); await pg.screenshot(path=f'{Q}/{s}.png')
        await br.close(); print('ERRS',errs)
asyncio.run(main())
