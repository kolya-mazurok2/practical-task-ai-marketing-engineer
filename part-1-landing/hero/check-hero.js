const { chromium } = require('/Users/mmazurok/Projects/ai-companion-claude/node_modules/playwright');
const S = __dirname + '/frames';  // screenshots go next to the frames
(async () => {
  const b = await chromium.launch();
  for (const vp of [{n:'mobile',w:390,h:844,dpr:3,m:true},{n:'desktop',w:1440,h:900,dpr:1,m:false}]) {
    const c = await b.newContext({viewport:{width:vp.w,height:vp.h},deviceScaleFactor:vp.dpr,isMobile:vp.m,hasTouch:vp.m});
    const p = await c.newPage();
    const loaded = [];
    p.on('response', r => { if (r.url().includes('/img/')) loaded.push(r.url().split('/').pop() + ' ' + r.status()); });
    await p.goto('http://localhost:8765/', {waitUntil:'networkidle'});
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    const box = await p.evaluate(() => { const r = document.querySelector('.hero-visual').getBoundingClientRect(); return {x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height)}; });
    const lcp = await p.evaluate(() => new Promise(res => { new PerformanceObserver(l => { const e = l.getEntries().pop(); res({el: e.element ? e.element.tagName + (e.element.currentSrc ? ' ' + e.element.currentSrc.split('/').pop() : '') : null, t: Math.round(e.startTime)}); }).observe({type:'largest-contentful-paint', buffered:true}); }));
    console.log(vp.n, 'scrollWidth', sw, 'visual', JSON.stringify(box), 'lcp', JSON.stringify(lcp));
    console.log('  images loaded:', loaded.join(', '));
    await p.screenshot({path:`${S}/page-${vp.n}-t0.png`});
    const opac = async () => p.evaluate(() => [...document.querySelectorAll('.hero-visual img')].map(i => (+getComputedStyle(i).opacity).toFixed(2)).join(' '));
    for (const t of [1000, 3200, 6200]) { await p.waitForTimeout(t === 1000 ? 1000 : t === 3200 ? 2200 : 3000); console.log('  opacity at ~', t, 'ms:', await opac()); }
    await c.close();
  }
  await b.close();
})();
