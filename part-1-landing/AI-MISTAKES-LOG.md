# AI mistakes log: Versalo landing page

Source for answer 1.4: "One thing the AI got wrong, and how you caught it."

Each mistake goes here when it is found, with the check that caught it.

## Entry format

### M-000 · YYYY-MM-DD · <AI tool>

**What the AI produced:** <as it was>
**What was wrong:** <the fact that shows it was wrong>
**How we caught it:** <the check, the tool and what it showed>
**Fix:** <what changed>
**Prompt:** <P-id from the prompt log, or Not yet known>

## Entries

### M-001 · 2026-12-09 · Claude Code

**What the AI produced:** a capture script that lists every image "on the first screen" of each competitor page. On Transcy mobile it listed 36 images.
**What was wrong:** most of the 36 are icons of the closed mobile menu, placed to the right of the 390 px screen (x from 742 to 1034). The check tested only the top and bottom edges of each image, not the left and right edges.
**How we caught it:** a read of the image positions in the capture file of Transcy against the 390 px width of the screen.
**Fix:** the hero images are chosen from the screenshots, and the index of each capture folder says the list includes header and menu icons.
**Prompt:** Not yet known.

### M-002 · 2026-12-09 · Claude Code

**What the AI produced:** the first draft of the competitor research, with counts and quotes taken from screenshots and page text.
**What was wrong:** 5 facts. It said Weglot shows 14 platform tiles (13, plus a "See all" tile) and 6 checks in its final CTA (5). It counted Transcy's 6 floating greetings as 6 languages (5: やっほ and こんにちは are both Japanese). It said LangShop's mobile first screen shows the headline only (it also shows the "Built for Shopify" badge). And it joined 2 separate lines of Weglot copy into one quote with a colon.
**How we caught it:** each count and quote in the draft was checked against the captured page text and the screenshots, before the file was reported as done.
**Fix:** the 5 facts were corrected in the research file.
**Prompt:** Not yet known.

### M-003 · 2026-12-09 · Canva image generation

**What the AI produced:** a product photo of a serum dropper bottle. The request asked for a handmade ceramic mug.
**What was wrong:** the subject did not match the request.
**How we caught it:** a look at the generated image before using it.
**Fix:** the hero product became a face serum, and the 5 frame texts were written for a serum.
**Prompt:** Not yet known.

### M-004 · 2026-12-09 · Claude Code

**What the AI produced:** 5 hero frames rendered from one card template.
**What was wrong:** the frames had 5 different heights, from 482 to 528 px, because the titles wrap differently in each language. A crossfade needs frames of one size.
**How we caught it:** the render script printed the height of each frame (test T-002).
**Fix:** a fixed card height, with the button pinned to the bottom (test T-003).
**Prompt:** Not yet known.

### M-005 · 2026-12-09 · Claude Code

**What the AI produced:** hero frames with the card shadow drawn inside the image.
**What was wrong:** the shadow was wider than the image padding, so it was cut off and showed as a light box around the card on the page.
**How we caught it:** a desktop screenshot of the page (test T-004).
**Fix:** the shadow moved from the image to the page CSS (test T-005).
**Prompt:** Not yet known.

### M-006 · 2026-12-09 · Claude Code

**What the AI produced:** a Japanese product description with ていねいに (carefully), a word that is not in the English source.
**What was wrong:** the translation added a claim to the product text.
**How we caught it:** a translation back into English, compared with the source (test T-001).
**Fix:** the word was removed.
**Prompt:** Not yet known.

### M-007 · 2026-12-09 · Claude Code

**What the AI produced:** the frame labels in the page copy data: "English · $", "Español · €" and so on.
**What was wrong:** the rendered frames show "English · USD", "Español · EUR" and so on. Two files described the same frames differently.
**How we caught it:** the page check compares every line of the copy data with the page; the labels did not match (test T-011).
**Fix:** the copy data now holds the labels as they are in the frames.
**Prompt:** Not yet known.

### M-008 · 2026-12-09 · Claude Code

**What the AI produced:** a diagnosis of why pagespeed.web.dev showed "Unable to resolve" for the live URL: Google's DNS did not see the new github.io host yet.
**What was wrong:** Google's DNS (8.8.8.8) resolved the host, and the second try failed the same way. The network log showed the real cause: pagespeed.web.dev answered the headless browser with a 429 block page for automated traffic.
**How we caught it:** a DNS lookup against 8.8.8.8, then a log of every response the PageSpeed page received (test T-017).
**Fix:** the official score is to be taken in a normal browser; Lighthouse on the live URL stands in until then (test T-015).
**Prompt:** Not yet known.

### M-009 · 2026-12-09 · Claude Code

**What the AI produced:** an edit to the page check script so it could run against the live URL: `const BASE = process.env.BASE || BASE;`
**What was wrong:** a find-and-replace also changed the default value, so the script crashed whenever BASE was not set. The live run worked only because BASE was set.
**How we caught it:** the next local run stopped with "Cannot access 'BASE' before initialization".
**Fix:** the default is back to the local address.
**Prompt:** Not yet known.
