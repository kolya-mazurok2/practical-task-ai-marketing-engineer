// Renders the 5 hero frames (one product card per language) from copy/hero-frames.json to PNG.
// Run: node render-frames.js  (needs product.jpg next to this file)
const { chromium } = require('/Users/mmazurok/Projects/ai-companion-claude/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const HERE = __dirname;
const copy = JSON.parse(fs.readFileSync(path.join(HERE, '../copy/hero-frames.json'), 'utf8'));
const photo = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(HERE, 'product.jpg')).toString('base64');
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const page = f => `<!doctype html><html lang="${f.lang}"><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
html,body{background:transparent}
body{font-family:system-ui,-apple-system,"Hiragino Sans","Segoe UI",Roboto,Arial,sans-serif;color:#0c0b37}
.card{width:360px;height:528px;display:flex;flex-direction:column;background:#fff;border:1px solid #e6e6ef;border-radius:16px;padding:16px}
.bar{display:flex;align-items:center;justify-content:space-between;height:32px}
.dots{display:flex;gap:6px}.dots i{width:9px;height:9px;border-radius:50%;background:#e2e2ea;display:block}
.switch{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:600;border:1.5px solid #ff5f00;color:#cc4302;background:#fff0e7;border-radius:999px;padding:4px 10px}
.switch svg{width:10px;height:10px}
.photo{display:block;width:100%;height:250px;object-fit:cover;border-radius:12px;margin-top:10px}
h1{font-size:21px;line-height:1.25;margin-top:14px}
.price{font-size:18px;font-weight:700;margin-top:6px}
p{font-size:14px;line-height:1.45;color:#525252;margin-top:6px}
.btn{margin-top:auto;background:#0c0b37;color:#fff;font-weight:700;font-size:15px;text-align:center;border-radius:10px;padding:12px}
</style></head><body><div class="card">
<div class="bar"><div class="dots"><i></i><i></i><i></i></div>
<div class="switch">${esc(f.switcher)}<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 3.5l3 3 3-3"/></svg></div></div>
<img class="photo" src="${photo}" alt="">
<h1>${esc(f.title)}</h1>
<div class="price">${esc(f.price)}</div>
<p>${esc(f.description)}</p>
<div class="btn">${esc(f.button)}</div>
</div></body></html>`;

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 360, height: 600 }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  const sizes = [];
  for (const f of copy.frames) {
    await p.setContent(page(f), { waitUntil: 'load' });
    const card = await p.$('body');
    const box = await p.evaluate(() => { const r = document.body.getBoundingClientRect(); return { w: Math.ceil(r.width), h: Math.ceil(document.body.scrollHeight) }; });
    await p.setViewportSize({ width: 360, height: box.h });
    const out = path.join(HERE, 'frames', `hero-${f.lang}.png`);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await p.screenshot({ path: out, omitBackground: true, clip: { x: 0, y: 0, width: 360, height: box.h } });
    sizes.push({ lang: f.lang, css_height: box.h });
  }
  await browser.close();
  console.log(JSON.stringify(sizes));
})();
