# CHECKLIST: Versalo landing page

**Goal (proposed, waits for the owner's confirmation):** the Versalo landing page is online at a public URL, its code is in a public repository, and every requirement of the brief passes on the live URL.
**Done when:** every box in sections 7 and 11 is checked and the live URL and the repository link are sent.

**Main reference:** the headline "Sell in 30 languages by Friday". Every block, feature and line of copy supports it: "by Friday" stands for fast, "30 languages" stands for many different languages. Features and copy taken from competitors are read against it.

**State on 2026-12-09:** the site folder holds index.html, og-image.png (1200 × 630), vercel.json and README.md. It is not a git repository. Nothing is deployed. The URL https://versalo-landing.vercel.app/ is someone else's app; README, the canonical link and the og:* tags point to it.

Marks: `[x]` done and checked · `[ ]` open · **ask first** = external effect, waits for the owner's "yes".

## 1. Decisions (owner)

- [x] Host: GitHub Pages, from part-1-landing/site with a GitHub Actions workflow. The Vercel, Netlify and Cloudflare CLIs are not installed; the GitHub CLI is signed in.
- [x] Public URL: https://kolya-mazurok2.github.io/practical-task-ai-marketing-engineer/ It sets the canonical link, og:url and og:image.
- [x] Repository: https://github.com/kolya-mazurok2/practical-task-ai-marketing-engineer (owner, 2026-12-09). On 2026-12-09 it answers without a login and has no branches. It holds the whole project (owner, 2026-12-09); the page deploys from part-1-landing/site.
- [ ] How the result goes to the reviewers: Not yet known.

## 2. Style and build rules

- [x] Build rules written: build-rules.md (performance targets, development rules, budget, Definition of Done).
- [ ] Bring index.html in line with build-rules.md: development rules and performance budget.

- [ ] Write the style-rules doc for this project from the Black Hornet design system: tokens in 3 layers, rem/em units, one 40em breakpoint, margin-top only (mt-*), t-* text classes, no hex and no px in own CSS, no inline styles, no default margins on headings, paragraphs and lists. Take the rules, not Black Hornet's brand values.
- [ ] Bring the CSS in index.html in line with that doc. Today it has hex colors outside the token block (#fff, #d1d5db, #a5b4fc, #c7d2fe, #a7f3d0, #fef2f2), px values (64px, 44px, 32px, 280px, 340px and others), margin-bottom (.icon, .field, label) and one inline style on the pricing card hint.

## 3. Page content and behavior

All items exist in index.html. A box is checked after a read of the code against the exact words of the brief.

- [x] One h1, text exactly: Sell in 30 languages by Friday (local, T-011)
- [x] Three benefit blocks with our own copy, under "Why choose us": "Translations that sound like you", "Found on Google in every language", "New products translated automatically" (local, T-018)
- [x] Pricing card: plan "Starter", price "$19/month". (local, T-011)
- [x] Signup form with a name field and an email field, each with a label. (local, T-011)
- [x] Empty name: an error shows next to the name field. (local, T-011)
- [x] Empty or invalid email: an error shows next to the email field. (local, T-011)
- [x] Valid form: a success message shows and the page does not reload. (local, T-011)
- [x] On a successful signup the page runs exactly `window.dataLayer.push({event: "generate_lead", plan: "starter"})`, once per signup. (local, T-011)
- [x] Copy pass with the written register: no dashes as connectors, no exclamation marks, no idioms. (local, T-011)

## 4. Title and sharing metadata

- [x] `<title>` (local, T-011)
- [x] Meta description (local, T-011)
- [x] og:title, og:description, og:image (absolute URL) (local, T-011)
- [x] Canonical link (local, T-011)
- [x] Canonical, og:url and og:image point to the public URL from section 1 (live, T-014).

## 5. Local checks

- [x] 390 px width: `document.documentElement.scrollWidth` is 390 or less in each state: empty form, errors shown, success shown. Done 2026-12-09 (T-011, T-012: 100).
- [x] Form in a browser: empty submit, invalid emails ("test", "a@b"), valid submit. After the valid submit `window.dataLayer` holds one `generate_lead` entry and the URL has not changed. Done 2026-12-09 (T-011, T-012: 100).
- [x] Lighthouse mobile run on the local page. The score that counts is the one from pagespeed.web.dev on the live URL (section 7). Done 2026-12-09 (T-011, T-012: 100).

## 6. Publish

- [x] **ask first** `git init`, first commit. Done 2026-12-09 on the owner's "go do all steps".
- [x] **ask first** Create the public repository and push. Pushed to main; the repository was created by the owner.
- [x] **ask first** Connect the host to the repository and deploy. GitHub Pages set to the Actions workflow; first run deployed in 14 s.
- [x] **ask first** Update the URLs from section 4 and the "Live" line in README.md, push again. The URLs were set before the first push.

## 7. Acceptance on the live URL

- [x] The page opens over HTTPS with status 200 (T-013).
- [x] Every item of sections 3 and 4 passes on the live page (T-014).
- [x] The og:image URL returns status 200 (T-013).
- [x] 390 px width with no sideways scrolling on the live page (T-014).
- [ ] pagespeed.web.dev, mobile, performance 90 or more. Score: Not yet known; automated runs are blocked (T-016, T-017). Lighthouse on the live URL: 100 in 3 runs (T-015). **owner**: run it in a normal browser.
- [ ] Definition of Done in build-rules.md: all 10 items pass. Mobile median of 5 runs: Not yet known. Desktop median of 5 runs: Not yet known.
- [x] The repository is public and opens without a login (status 200 without a login, 2026-12-09).
- [ ] **ask first** Send the live URL and the repository link to the reviewers.

## 8. Keep online

- [ ] The deployment and the repository stay online and unchanged until the reviewers reply.

## 9. Research

Competitors: Transcy (transcy.io), Weglot (weglot.com), LangShop (langshop.io).

- [x] Capture each home page: full-page screenshots at 390 px and desktop width, the text after scripts run, the `<head>` meta, the og:image and the hero images. Done 2026-12-09, all 6 loads returned status 200. LangShop has no og:image.
- [x] Copy and Open Graph meta of each page in JSON, word for word. Done 2026-12-09; a script check confirms the blocks hold every line of the captured text once, in page order.
- [x] Blocks of each page from top to bottom, the CTA, the trust elements and the hero images, with how each component helps sell. Each feature and line of copy is read against the main reference. Done 2026-12-09, status draft until the owner confirms.
- [x] Our blocks and copy in JSON: hero, benefits, pricing card, signup form. Each line supports "fast" or "many languages". Done 2026-12-09, status draft. Revised the same day on the owner's instruction: competitor patterns that work, fictional proof allowed.

## 10. Hero visual

Languages: EN, ES, FR, DE, JA.

- [x] Product photo generated in Canva, with no text in the image. A serum bottle, 1080 × 1080.
- [x] Mock Shopify product page in HTML, the same product in the 5 languages, one WebP screenshot per language. 720 and 480 px wide, 17 to 35 KB each.
- [x] Each translation checked by a translation back into English. Result in TEST-LOG.md (T-001), errors in AI-MISTAKES-LOG.md (M-006).
- [x] The 5 frames change with a CSS crossfade in the hero. 15 s loop, off with reduced motion (T-007).
- [ ] With the hero in place, the mobile PageSpeed score stays at 90 or more. Local Lighthouse mobile: 100 (T-009); PageSpeed on the live URL waits for publishing.
- [x] Video: MP4 and WebM from the 5 frames, not autoplayed on the first screen. 18.6 s, MP4 641 KB, WebM 510 KB; not on the page (T-010).

## 11. Answers

- [x] Prompts from this session and the 3 earlier sessions copied into PROMPT-LOG.md, word for word. 35 prompts, P-001 to P-035.
- [x] 1.1 The address of the live page: https://kolya-mazurok2.github.io/practical-task-ai-marketing-engineer/
- [x] 1.2 The address of the public repository: https://github.com/kolya-mazurok2/practical-task-ai-marketing-engineer
- [ ] 1.3 The 3 prompts that mattered most, pasted as written, from PROMPT-LOG.md.
- [ ] 1.4 One thing the AI got wrong and how we caught it, from AI-MISTAKES-LOG.md.
- [ ] 1.5 How we tested the page before sending it, from TEST-LOG.md.
- [ ] **owner** Answers 1.1 to 1.5 pasted into the work sample form.

## Next

(parked items, named once when the goal is done)
