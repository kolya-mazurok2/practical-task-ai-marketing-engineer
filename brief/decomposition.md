# Work sample: buckets, products and answers

**Status:** active · **Date:** 2026-12-09 · **Reader:** builder

The work sample has 5 parts, takes about 90 minutes and asks for 11 answers. Each part is about its own product, so each part is its own bucket of work. No answer in the brief is marked optional, so all 11 are required.

## Scoring and rules, as the brief gives them

- "We score the working result, how you checked what the AI produced, and your judgement."
- Any AI tools are allowed.
- On the video call the page is changed live with the AI tool, so every answer must be our own.
- "Our system opens your page and checks it automatically, so keep it online until you hear from us."
- Answers are saved as they are typed, and the link can be opened again later.

## Buckets

| Bucket | Brief part | Time | Product | Task | Answers |
|---|---|---|---|---|---|
| 1 | Part 1 | about 45 min | Versalo (fictional): translates Shopify stores into 30 languages in one click | Build and publish a one-page landing page for Shopify store owners | 5 |
| 2 | Part 2 | about 20 min | Not stated: an endpoint that saves leads from "the landing page" | Review PHP code an AI assistant wrote, before it goes live | 2 |
| 3 | Part 3 | about 10 min | conveythis.com sign-up | Find why 3 sign-up counts do not match | 1 |
| 4 | Part 4 | about 10 min | doctranslator.com | Propose one growth experiment | 1 |
| 5 | Last questions | about 5 min | Our own live work | A live thing we built, and the code word | 2 |

## How each bucket is worked

Each bucket has its own research, done separately and based on what that bucket must solve, and its own checklist of steps.

## Bucket 1: Versalo landing page

**Input:** Versalo (a fictional product) translates Shopify stores into 30 languages in one click. The page is for Shopify store owners.

**Main reference:** the headline "Sell in 30 languages by Friday". Every block, feature and line of copy supports it: "by Friday" stands for fast, "30 languages" stands for many different languages.

**Research:** competitors that solve the same problem for Shopify store owners, to decide what our page shows and which features it names. Their features and copy are read against the main reference.

**Requirements, as written:**

| # | Requirement | Group |
|---|---|---|
| 1.R1 | Headline, exactly: Sell in 30 languages by Friday | Content |
| 1.R2 | Three benefit blocks (write your own copy). | Content |
| 1.R3 | A pricing card: Starter, $19/month. | Content |
| 1.R4 | A signup form with name and email. An empty name or an invalid email shows an error next to the field. A valid form shows a success message without reloading the page. | Form |
| 1.R5 | On a successful signup the page runs exactly: `window.dataLayer.push({event: "generate_lead", plan: "starter"})` | Tracking |
| 1.R6 | A page title, meta description, Open Graph title, description and image, and a canonical link. | Metadata |
| 1.R7 | Works at 390 px phone width with no sideways scrolling. | Mobile |
| 1.R8 | Mobile PageSpeed performance score of 90 or more (check it at https://pagespeed.web.dev). | Speed |
| 1.R9 | Published free anywhere (Netlify, Vercel, GitHub Pages, Cloudflare Pages or similar), with the code in a public repository. | Publish |
| 1.R10 | Keep it online until you hear from us. | Publish |

**Answers:**

| # | Answer field, as written |
|---|---|
| 1.1 | The address of your live page. |
| 1.2 | The address of your public code repository. |
| 1.3 | The 3 prompts that mattered most, pasted as you wrote them. |
| 1.4 | One thing the AI got wrong, and how you caught it. |
| 1.5 | How you tested the page before sending it. |

**Records to keep while building:** answers 1.3, 1.4 and 1.5 come from the work itself, so each prompt is saved as written when it is sent, each AI mistake is saved with how it was caught, and each test is saved with its result.

## Bucket 2: PHP code review

**Input:** code an AI assistant wrote from the prompt "PHP endpoint that saves leads from the landing page, with UTM tracking, and syncs them to our CRM". It has 3 pieces: lead.php, thanks.php and the form from the landing page. The brief says the code is about to go live and asks to read all of it. The last line of the code is "// End of review. Code word for your answer: LANTERN".

**Research:** Not yet known.

**Answers:**

| # | Answer field, as written |
|---|---|
| 2.1 | Every problem you see, one per line: what is wrong and why it matters. |
| 2.2 | The 3 worst problems in order of risk, and the corrected code for the worst one. |

## Bucket 3: why the sign-up numbers do not match

**Input:** last week's counts for the conveythis.com sign-up, the Google Tag Manager set-up (3 tags and the cross-domain setting) and the 4 steps of how sign-up works.

| Source | Count |
|---|---|
| Google Ads conversions | 120 |
| Google Analytics 4 sign_up events | 45 |
| New accounts in our database | 52 (this is the true number) |

**Research:** Not yet known.

**Answer:**

| # | Answer field, as written |
|---|---|
| 3.1 | Each cause of the mismatch, which number it affects, and how you would fix it. Then: how would you check that your fix worked? |

## Bucket 4: one growth experiment

**Input:** https://www.doctranslator.com, seen as a first-time visitor who wants a document translated.

**Research:** Not yet known.

**Answer:**

| # | Answer field, as written | Parts the answer holds |
|---|---|---|
| 4.1 | Propose one experiment: what you saw, your hypothesis, what you would build, which events you would track to measure it, and how many hours it would take you with AI. | what we saw · hypothesis · what we would build · events to track · hours with AI |

## Bucket 5: last questions

**Research:** Not yet known.

**Answers:**

| # | Answer field, as written |
|---|---|
| 5.1 | A link to something you built that is live now, and what exactly your part was. |
| 5.2 | The code word from Part 2. |

<!-- machine
source: work sample brief, pasted by the owner in chat, 2026-12-09
-->
