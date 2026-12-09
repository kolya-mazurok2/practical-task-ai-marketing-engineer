// Captures competitor home pages: screenshots, rendered text and HTML, head meta, og:image, first-screen images, a short first-screen video.
const { chromium } = require('/Users/mmazurok/Projects/ai-companion-claude/node_modules/playwright');
const fs = require('fs');
const path = require('path');

const OUT = '/Users/mmazurok/Projects/versalo-landing/part-1-landing/research/captures';
const ALL_SITES = [
  { name: 'transcy', url: 'https://transcy.io/' },
  { name: 'weglot', url: 'https://www.weglot.com/' },
  { name: 'langshop', url: 'https://langshop.io/' },
];
const SITES = ALL_SITES.filter(s => !process.env.SITE || s.name === process.env.SITE);
const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900, mobile: false, dpr: 1 },
  { name: 'mobile', width: 390, height: 844, mobile: true, dpr: 2 },
];
const UA_DESKTOP = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const UA_MOBILE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';

async function download(url, file) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA_DESKTOP } });
    if (!res.ok) return { url, status: res.status };
    const buf = Buffer.from(await res.arrayBuffer());
    const type = res.headers.get('content-type') || '';
    const ext = type.includes('png') ? 'png' : type.includes('webp') ? 'webp' : type.includes('avif') ? 'avif'
      : type.includes('svg') ? 'svg' : type.includes('gif') ? 'gif' : type.includes('mp4') ? 'mp4'
      : type.includes('webm') ? 'webm' : 'jpg';
    const full = `${file}.${ext}`;
    fs.writeFileSync(full, buf);
    return { url, status: res.status, content_type: type, bytes: buf.length, file: path.basename(full) };
  } catch (e) {
    return { url, error: String(e) };
  }
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = window.innerHeight / 2;
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 150));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1500);
}

(async () => {
  const browser = await chromium.launch();
  const log = { captured_at: new Date().toISOString(), sites: [] };

  for (const site of SITES) {
    const dir = path.join(OUT, site.name);
    fs.mkdirSync(dir, { recursive: true });
    const siteLog = { name: site.name, url: site.url, viewports: [] };

    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: vp.dpr,
        isMobile: vp.mobile,
        hasTouch: vp.mobile,
        userAgent: vp.mobile ? UA_MOBILE : UA_DESKTOP,
        locale: 'en-US',
        recordVideo: { dir: path.join(dir, '_video_tmp'), size: { width: vp.width, height: vp.height } },
      });
      const page = await context.newPage();
      const vpLog = { viewport: vp.name, width: vp.width };
      try {
        const res = await page.goto(site.url, { waitUntil: process.env.WAIT || 'networkidle', timeout: 60000 });
        vpLog.status = res ? res.status() : null;
        vpLog.final_url = page.url();
        // first screen as loaded, then 8 s more of video for hero animation
        await page.waitForTimeout(2000);
        await page.screenshot({ path: path.join(dir, `${vp.name}-first-screen.png`) });
        await page.waitForTimeout(8000);
        await page.screenshot({ path: path.join(dir, `${vp.name}-first-screen-after-10s.png`) });

        // images, videos and canvases on the first screen
        const firstScreen = await page.evaluate(() => {
          const vh = window.innerHeight;
          const out = [];
          const visible = el => {
            const r = el.getBoundingClientRect();
            const cs = getComputedStyle(el);
            return r.width > 0 && r.height > 0 && r.top < vh && r.bottom > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0';
          };
          const box = el => { const r = el.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; };
          document.querySelectorAll('img').forEach(el => {
            if (!visible(el)) return;
            out.push({ kind: 'img', src: el.currentSrc || el.src, alt: el.getAttribute('alt'), natural: [el.naturalWidth, el.naturalHeight], box: box(el), loading: el.getAttribute('loading'), fetchpriority: el.getAttribute('fetchpriority') });
          });
          document.querySelectorAll('video').forEach(el => {
            if (!visible(el)) return;
            out.push({ kind: 'video', src: el.currentSrc || el.src, poster: el.poster, autoplay: el.autoplay, muted: el.muted, loop: el.loop, box: box(el) });
          });
          document.querySelectorAll('canvas, lottie-player, dotlottie-player, [data-animation-type="lottie"]').forEach(el => {
            if (!visible(el)) return;
            out.push({ kind: el.tagName.toLowerCase(), src: el.getAttribute('src') || el.getAttribute('data-src') || null, box: box(el) });
          });
          document.querySelectorAll('svg').forEach(el => {
            if (!visible(el)) return;
            const b = box(el);
            if (b.w >= 200 && b.h >= 150) out.push({ kind: 'inline-svg', box: b });
          });
          document.querySelectorAll('body *').forEach(el => {
            if (!visible(el)) return;
            const bg = getComputedStyle(el).backgroundImage;
            if (bg && bg.startsWith('url(')) {
              const b = box(el);
              if (b.w >= 200 && b.h >= 150) out.push({ kind: 'background-image', src: bg.slice(4, -1).replace(/["']/g, ''), box: b });
            }
          });
          return out;
        });
        vpLog.first_screen_media = firstScreen;

        await scrollThrough(page);
        await page.screenshot({ path: path.join(dir, `${vp.name}-full.jpg`), fullPage: true, type: 'jpeg', quality: 70 });
        fs.writeFileSync(path.join(dir, `${vp.name}-text.txt`), await page.evaluate(() => document.body.innerText));
        vpLog.page_height = await page.evaluate(() => document.body.scrollHeight);
        vpLog.horizontal_overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);

        if (vp.name === 'desktop') {
          fs.writeFileSync(path.join(dir, 'rendered.html'), await page.content());
          const meta = await page.evaluate(() => {
            const m = { title: document.title, lang: document.documentElement.lang, tags: [] };
            document.querySelectorAll('head meta, head link[rel="canonical"], head link[rel="alternate"][hreflang]').forEach(el => {
              const a = {};
              for (const at of el.attributes) a[at.name] = at.value;
              m.tags.push({ tag: el.tagName.toLowerCase(), ...a });
            });
            return m;
          });
          fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(meta, null, 2));
          const og = meta.tags.find(t => t.property === 'og:image');
          if (og) siteLog.og_image = await download(new URL(og.content, site.url).href, path.join(dir, 'og-image'));
        }
      } catch (e) {
        vpLog.error = String(e);
      }
      const video = page.video();
      await context.close();
      if (video) {
        const tmp = await video.path();
        const dest = path.join(dir, `${vp.name}-first-10s.webm`);
        fs.renameSync(tmp, dest);
      }
      fs.rmSync(path.join(dir, '_video_tmp'), { recursive: true, force: true });
      siteLog.viewports.push(vpLog);
    }

    // download the first-screen images (desktop and mobile, unique sources)
    const seen = new Set();
    let i = 0;
    siteLog.first_screen_downloads = [];
    for (const vp of siteLog.viewports) {
      for (const m of vp.first_screen_media || []) {
        for (const src of [m.src, m.poster]) {
          if (!src || src.startsWith('data:') || seen.has(src)) continue;
          seen.add(src);
          i += 1;
          const d = await download(new URL(src, site.url).href, path.join(dir, `first-screen-${String(i).padStart(2, '0')}`));
          siteLog.first_screen_downloads.push({ viewport: vp.viewport, kind: m.kind, alt: m.alt ?? null, ...d });
        }
      }
    }
    fs.writeFileSync(path.join(dir, 'capture.json'), JSON.stringify(siteLog, null, 2));
    log.sites.push({ name: site.name, url: site.url });
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT, process.env.SITE ? 'capture-run-' + process.env.SITE + '.json' : 'capture-run.json'), JSON.stringify(log, null, 2));
  console.log('done');
})();
