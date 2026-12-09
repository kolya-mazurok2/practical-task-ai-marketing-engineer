// Checks the local page against the brief and the copy data. Run with the site served on localhost:8765.
const { chromium } = require('/Users/mmazurok/Projects/ai-companion-claude/node_modules/playwright');
const fs = require('fs');
const path = require('path');
const copy = JSON.parse(fs.readFileSync(path.join(__dirname, '../copy/versalo.json'), 'utf8'));
const OUT = process.env.SHOTS || __dirname;
const BASE = process.env.BASE || 'http://localhost:8765/';
const results = [];
const check = (name, ok, detail) => results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  (' + detail + ')' : ''}`);

(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const p = await c.newPage();
  await p.goto(BASE, { waitUntil: 'networkidle' });
  const sw = async () => p.evaluate(() => document.documentElement.scrollWidth);

  // brief strings
  const h1 = await p.$$eval('h1', els => els.map(e => e.textContent.trim()));
  check('one h1, exact headline', h1.length === 1 && h1[0] === 'Sell in 30 languages by Friday', JSON.stringify(h1));
  const benefits = await p.$$eval('.benefits > article', els => els.length);
  check('three benefit blocks', benefits === 3, String(benefits));
  const price = await p.$eval('.price', e => e.textContent.replace(/\s+/g, ' '));
  check('pricing card: Starter, $19/month', price.includes('Starter') && price.includes('$19/month'));
  const head = await p.evaluate(() => ({
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content,
    ogTitle: document.querySelector('meta[property="og:title"]')?.content,
    ogDesc: document.querySelector('meta[property="og:description"]')?.content,
    ogImage: document.querySelector('meta[property="og:image"]')?.content,
    canonical: document.querySelector('link[rel="canonical"]')?.href,
  }));
  for (const [k, v] of Object.entries(head)) check(`head: ${k}`, !!v, v);
  check('head text matches copy data', head.title === copy.meta.title.text && head.description === copy.meta.description.text && head.ogTitle === copy.meta['og:title'].text && head.ogDesc === copy.meta['og:description'].text);

  // every visible copy line from the copy data is on the page
  const pageText = (await p.evaluate(() => document.body.innerText + '\n' + [...document.querySelectorAll('details')].map(e => e.textContent).join('\n') + '\n' + [...document.querySelectorAll('[placeholder],[aria-label]')].map(e => (e.placeholder || '') + ' ' + (e.getAttribute('aria-label') || '')).join('\n'))).replace(/\s+/g, ' ');
  const lines = [];
  const SKIP = new Set(['supports_values', 'fields', 'pattern_from', 'new_fact', 'note', 'block_order', 'meta', 'visual_frames']);  // frame labels are inside the images
  (function walk(o, key) {
    if (Array.isArray(o)) return o.forEach(v => walk(v, key));
    if (o && typeof o === 'object') return Object.entries(o).forEach(([k, v]) => { if (!SKIP.has(k)) walk(v, k); });
    if (typeof o === 'string' && ['text', 'number', 'label', 'day', 'logo'].includes(key)) lines.push(o);
  })(copy.blocks);
  const formOnly = /^(Enter |Thank you, )/;
  const missing = lines.filter(l => !formOnly.test(l) && !pageText.includes(l.replace(/\s+/g, ' ')));
  check(`copy data lines on the page (${lines.length - lines.filter(l => formOnly.test(l)).length})`, missing.length === 0, missing.join(' | '));

  // form: empty submit
  check('390 px, initial state', (await sw()) <= 390, String(await sw()));
  await p.click('button[type=submit]');
  const e1 = await p.evaluate(() => [document.getElementById('name-error').textContent, document.getElementById('email-error').textContent]);
  check('empty submit: name error next to the field', e1[0] === 'Enter your name.', e1[0]);
  check('empty submit: email error next to the field', e1[1] === 'Enter your email.', e1[1]);
  check('390 px, errors shown', (await sw()) <= 390, String(await sw()));
  await p.screenshot({ path: path.join(OUT, 'page-390-errors.png') });
  for (const bad of ['test', 'a@b', 'a@b.c', 'name@store']) {
    await p.fill('#name', 'Anna'); await p.fill('#email', bad); await p.click('button[type=submit]');
    const err = await p.$eval('#email-error', e => e.textContent);
    check(`invalid email "${bad}" shows an error`, err === 'Enter a valid email, for example you@store.com.', err);
  }
  await p.fill('#name', ''); await p.fill('#email', 'anna@store.com'); await p.click('button[type=submit]');
  check('empty name with a valid email: name error', (await p.$eval('#name-error', e => e.textContent)) === 'Enter your name.');
  const dl0 = await p.evaluate(() => (window.dataLayer || []).filter(x => x.event === 'generate_lead').length);
  check('no generate_lead before a valid submit', dl0 === 0, String(dl0));

  // valid submit
  await p.evaluate(() => { window.__marker = 'same page'; });
  const url0 = p.url();
  await p.fill('#name', 'Anna <b>Test</b>'); await p.fill('#email', 'anna@store.com'); await p.click('button[type=submit]');
  const after = await p.evaluate(() => ({
    marker: window.__marker,
    leads: (window.dataLayer || []).filter(x => x.event === 'generate_lead'),
    success: document.getElementById('signup-success').textContent,
    successVisible: !document.getElementById('signup-success').hidden,
    successHtml: document.getElementById('signup-success').innerHTML,
  }));
  check('valid submit: no reload', after.marker === 'same page' && p.url() === url0, p.url());
  check('valid submit: success message shown', after.successVisible && after.success === 'Thank you, Anna <b>Test</b>. You are signed up for Versalo Starter.', after.success);
  check('valid submit: name inserted as text, not HTML', !after.successHtml.includes('<b>'), after.successHtml);
  check('valid submit: exactly one generate_lead with plan starter', after.leads.length === 1 && JSON.stringify(after.leads[0]) === '{"event":"generate_lead","plan":"starter"}', JSON.stringify(after.leads));
  check('390 px, success shown', (await sw()) <= 390, String(await sw()));
  await p.screenshot({ path: path.join(OUT, 'page-390-success.png') });

  // full-page screenshots
  await p.goto(BASE, { waitUntil: 'networkidle' });
  await p.screenshot({ path: path.join(OUT, 'page-390-full.png'), fullPage: true });
  const d = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const dp = await d.newPage();
  await dp.goto(BASE, { waitUntil: 'networkidle' });
  check('1440 px, no sideways scrolling', (await dp.evaluate(() => document.documentElement.scrollWidth)) <= 1440);
  await dp.screenshot({ path: path.join(OUT, 'page-1440-full.png'), fullPage: true });
  await b.close();
  console.log(results.join('\n'));
  console.log(`\n${results.filter(r => r.startsWith('PASS')).length} pass, ${results.filter(r => r.startsWith('FAIL')).length} fail`);
})();
