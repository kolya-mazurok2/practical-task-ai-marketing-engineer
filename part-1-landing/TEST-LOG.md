# Test log: Versalo landing page

Source for answer 1.5: "How you tested the page before sending it."

Each test run goes here with its result. A failed run stays in the log, followed by the run after the fix.

## Entry format

| # | Date | Where (local or live URL) | What was tested | How (tool, steps, width) | Result |
|---|---|---|---|---|---|
| T-000 | YYYY-MM-DD | | | | pass / fail: <what showed> |

## Entries

| # | Date | Where (local or live URL) | What was tested | How (tool, steps, width) | Result |
|---|---|---|---|---|---|
| T-001 | 2026-12-09 | local copy of the page | The 5 hero translations | Each frame text translated back into English by the AI and compared with the English source | pass: ES, FR, DE same meaning; JA title has no word for "face" (美容液 is the usual word for a face serum) |
| T-002 | 2026-12-09 | local copy of the page | The 5 hero frames have the same size, for the crossfade | Frame heights read after rendering | fail: 482 to 528 px, because titles wrap differently |
| T-003 | 2026-12-09 | local copy of the page | The same, after a fixed card height | Frame heights read after rendering | pass: all 5 are 720 × 1056 |
| T-004 | 2026-12-09 | local copy of the page | The hero visual on the page | Desktop screenshot at 1440 × 900 | fail: a light box shows around the card, because the shadow is cut off at the image edge |
| T-005 | 2026-12-09 | local copy of the page | The same, after the shadow moved to page CSS | Desktop screenshot at 1440 × 900 | pass: no box |
| T-006 | 2026-12-09 | local copy of the page | No sideways scrolling with the hero visual | Headless Chromium, 390 × 844, `document.documentElement.scrollWidth` | pass: 390 |
| T-007 | 2026-12-09 | local copy of the page | The crossfade runs and loops | Opacity of the 5 frames read at about 1 s, 3.2 s and 6.2 s | pass: frame 1, then 2, then 3 at opacity 1, the others at 0 |
| T-008 | 2026-12-09 | local copy of the page | The largest contentful paint element | PerformanceObserver in headless Chromium, 390 px and 1440 px | pass: the first frame (English), 720 px on mobile, 480 px on desktop |
| T-009 | 2026-12-09 | local copy of the page | Mobile performance with the hero visual | Lighthouse 12.8.2, mobile, performance only | pass: 100 (FCP 0.8 s, LCP 1.8 s, TBT 10 ms, CLS 0, SI 0.8 s, 174 KiB). The score that counts is PageSpeed on the live URL |
| T-010 | 2026-12-09 | the video files | Order and crossfade of the 5 languages in the video | 6 frames taken from the MP4 at 1.5 s, 3.3 s, 6 s, 9 s, 12 s and 15 s | pass: English, a fade from English to Spanish, Spanish, French, German, Japanese |
| T-011 | 2026-12-09 | local copy of the page | The page with the new copy, against the brief and the copy data: exact headline, 3 benefit blocks, Starter $19/month, 6 head tags, every copy line on the page, empty and invalid form input (test, a@b, a@b.c, name@store), empty name, valid submit without reload, one generate_lead with plan starter, the name inserted as text, 390 px in 3 states, 1440 px | Headless Chromium, script check-page.js | pass: 27 of 27. The first run had 1 fail from 2 gaps in the check (closed FAQ answers, labels inside images), and it showed the frame labels in the copy data did not match the frames |
| T-012 | 2026-12-09 | local copy of the page | Mobile performance with the new copy | Lighthouse 12.8.2, mobile, performance only | pass: 100 (FCP 0.9 s, LCP 1.8 s, TBT 50 ms, CLS 0, SI 0.9 s, 183 KiB; HTML 23,923 bytes) |
| T-013 | 2026-12-09 | https://kolya-mazurok2.github.io/practical-task-ai-marketing-engineer/ | The live page and its files | curl: the page, og-image.png and 2 hero frames | pass: all 200 over HTTPS; HTML 24,029 bytes, 7,649 gzipped |
| T-014 | 2026-12-09 | https://kolya-mazurok2.github.io/practical-task-ai-marketing-engineer/ | The same 27 checks as T-011, on the live URL | Headless Chromium, script check-page.js with BASE set to the live URL | pass: 27 of 27, canonical and og:image on the live URL |
| T-015 | 2026-12-09 | https://kolya-mazurok2.github.io/practical-task-ai-marketing-engineer/ | Mobile performance on the live URL | Lighthouse 12.8.2, mobile, performance only, 3 runs | pass: 100, 100, 100 (LCP 1.8 s, 1.3 s, 1.7 s; CLS 0; 168 KiB) |
| T-016 | 2026-12-09 | https://kolya-mazurok2.github.io/practical-task-ai-marketing-engineer/ | PageSpeed Insights, mobile | PageSpeed Insights API without a key, 3 calls | not run: 429, the daily quota of the keyless API is used up |
| T-017 | 2026-12-09 | https://kolya-mazurok2.github.io/practical-task-ai-marketing-engineer/ | PageSpeed Insights, mobile | pagespeed.web.dev in headless Chromium, 2 tries | not run: the site shows "Unable to resolve"; its network log shows a 429 "Sorry…" block page for automated traffic. The score has to come from a normal browser |
| T-018 | 2026-12-09 | local copy of the page | The page after changes C-15 to C-21, the same 27 checks as T-011 | Headless Chromium, script check-page.js | pass: 27 of 27; 31 copy lines from the copy data on the page |
| T-019 | 2026-12-09 | local copy of the page | Mobile performance after C-15 to C-21 | Lighthouse 12.8.2, mobile, performance only | pass: 100 (FCP 0.8 s, LCP 1.8 s, TBT 0 ms, CLS 0); HTML 15,547 bytes |
| T-020 | 2026-12-09 | https://kolya-mazurok2.github.io/practical-task-ai-marketing-engineer/ | The live page after C-15 to C-21 | check-page.js with BASE set to the live URL, after the deploy of commit 539d039 | pass: 27 of 27 |
| T-021 | 2026-12-09 | local copy of the page | The page after C-22 to C-24: the 27 earlier checks, plus smooth scroll, 5 inline validation checks, 4 sticky CTA checks at 390 px and no sticky CTA on desktop | Headless Chromium, script check-page.js | pass: 38 of 38 |
| T-022 | 2026-12-09 | local copy of the page | Mobile performance after C-22 to C-24 | Lighthouse 12.8.2, mobile, performance only | pass: 100 (FCP 0.8 s, LCP 1.8 s, TBT 0 ms, CLS 0); HTML 18,105 bytes |
