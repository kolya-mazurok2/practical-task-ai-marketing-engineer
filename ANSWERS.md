# ANSWERS: work sample items and answers

The state of every item of the brief and the text of every answer, ready to paste into the form. When the owner asks to list the answers or the items, they are read from this file.

**Date of the last change:** 2026-12-09

Marks: `[x]` done and checked · `[~]` draft or done but not checked · `[ ]` not started · **owner** = the owner writes it.

## Items: page requirements (Part 1)

| # | Item | State | Note |
|---|---|---|---|
| 1.R1 | Headline, exactly: Sell in 30 languages by Friday | [x] | Passes on the live URL (T-014) |
| 1.R2 | Three benefit blocks, our own copy | [x] | "Why choose us" blocks pass on the live URL (T-020) |
| 1.R3 | Pricing card: Starter, $19/month | [x] | Passes on the live URL (T-014) |
| 1.R4 | Form: name and email, error next to each field, success without reload | [x] | Passes on the live URL (T-014) |
| 1.R5 | On success, exactly: `window.dataLayer.push({event: "generate_lead", plan: "starter"})` | [x] | Passes on the live URL (T-014) |
| 1.R6 | Title, meta description, og:title, og:description, og:image, canonical | [x] | Passes on the live URL (T-014) |
| 1.R7 | 390 px wide, no sideways scrolling | [x] | Passes on the live URL (T-014) |
| 1.R8 | Mobile PageSpeed 90 or more | [~] | Lighthouse mobile on the live URL: 100 in 3 runs (T-015). pagespeed.web.dev blocks automated runs (T-016, T-017); **owner** runs it in a normal browser |
| 1.R9 | Published free, code in a public repository | [x] | GitHub Pages; the whole project is on GitHub, public, opens without a login |
| 1.R10 | Kept online until they reply | [~] | Online since 2026-12-09 |

## Answers

### 1.1 The address of your live page.

**State:** [x] live, 27 of 27 checks pass on it (T-014)

```
https://kolya-mazurok2.github.io/practical-task-ai-marketing-engineer/
```

### 1.2 The address of your public code repository.

**State:** [x] pushed, public, opens without a login

```
https://github.com/kolya-mazurok2/practical-task-ai-marketing-engineer
```

### 1.3 The 3 prompts that mattered most, pasted as you wrote them.

**State:** [~] draft: the AI's 3 candidates from the prompt log (P-009, P-019, P-017); the owner picks the 3

```
1. what we ha ve is not 100% correct.
read full assemtns. it ahs diffrent parts. first is tranalte shpofy stores fast. it ddifrnre products. we have to split this into buckets in our proejct, each step will invole competiro research of existing problem, etc. firtrs of al documetn and decompose:

[pasted: the work sample brief]

2. also consider hedaline as the main ref points evyething assists this, by the friday-> fast, 30 langues-> a lof diffrent langues. this also should used wehen will be taking faeture from comeptirros and therir copy

3. each step is checklist, headline is easy, can tou generate proper photo or 5 photos dif languea and make video?
```

### 1.4 One thing the AI got wrong, and how you caught it.

**State:** [~] draft from AI mistake M-002; other candidates in the log: M-001, M-003 to M-007

```
The AI drafted the competitor research from screenshots and page text and got 5 facts wrong. It counted 14 platform tiles on Weglot (there are 13 and a "See all" tile), 6 checks in Weglot's final CTA (there are 5), and 6 languages in Transcy's floating greetings (there are 5: やっほ and こんにちは are both Japanese). I caught it because every count and quote in the research is checked against the captured page text and screenshots before the research is used.
```

### 1.5 How you tested the page before sending it.

**State:** [~] draft from the test log (T-001 to T-017); the pagespeed.web.dev score is to be added by the owner

```
I tested with scripts and by eye, first on the local page and then again on the live URL. A Playwright script checks the brief line by line: one h1 with the exact headline, three benefit blocks, Starter at $19/month, the six head tags, an error next to the field for an empty name, an empty email and four invalid emails (test, a@b, a@b.c, name@store), and a valid signup that shows the success message without a reload and pushes exactly one {event: "generate_lead", plan: "starter"} to the dataLayer. It also checks the page at 390 px in all three form states for sideways scrolling, and that every line of the copy file is on the page. 27 of 27 checks pass on the live URL. Lighthouse mobile on the live URL scored 100 in three runs. The five translated hero frames were checked by translating each one back into English, which caught a word the AI had added to the Japanese text. Screenshots at 390 and 1440 px caught a clipped shadow around the hero card.
```

### 2.1 Every problem you see, one per line: what is wrong and why it matters.

**State:** [ ] bucket 2 not started

Not yet known.

### 2.2 The 3 worst problems in order of risk, and the corrected code for the worst one.

**State:** [ ] bucket 2 not started

Not yet known.

### 3.1 Each cause of the mismatch, which number it affects, and how you would fix it. Then: how would you check that your fix worked?

**State:** [~] second version: the owner's draft with the review points applied; the owner reads it before pasting

```
In short
- Two triggers are wrong. Google Ads counts clicks on "Start free trial", so it is at least 68 too high: 120 against 52 accounts in total, and Google Ads should count only the accounts that came from its ads. GA4 counts page views of /thanks, so it misses everyone who never opens /thanks and counts again everyone who reloads it or opens it from the welcome email.
- Declined consent hides about 10 of the 52 sign-ups from GA4 and Google Ads: 40% of visitors are in the EU and about half of them decline, so about 20% of visitors cannot be tracked.
- GA4's 45 is close to 52 because missed sign-ups and duplicate events offset each other. The closeness says nothing about accuracy.
Assumptions: the database number is true; registered users have the same consent split as visitors; visitors outside the EU accept cookies.

Causes, the number each affects, and the fix
1) The Google Ads tag fires on any click on "Start free trial", before an account exists, so visitors who click and then leave the form or fail validation count too. Google Ads: too high. Fix: fire the conversion only after the account is created.
2) Repeated clicks on "Start free trial", by one visitor or on several buttons. Google Ads: too high. Fix: remove the click trigger.
3) The GA4 sign_up event fires on a view of /thanks, and the visit is optional: the welcome page only links to it. GA4: too low. Fix: fire on account creation, with no page view involved.
4) Reloads of /thanks and visits from the welcome email. GA4: too high. Fix: one event per created account.
5) The trigger "Page Path contains /thanks" also matches any other path that contains /thanks. GA4: can be too high. Fix: remove the page-view trigger.
6) Declined consent, about 20% of visitors. GA4 and Google Ads: too low. Fix: keep consent as it is; expect GA4 at about 80% of the database and report that coverage with the numbers.
7) To check: the brief gives a consent condition only for the GA4 Config tag. If the Google Ads tag does not wait for ad_storage, it fires for EU visitors who declined. Google Ads: too high, and a legal risk in the EU. Fix: the Google Ads tag fires only when ad_storage = granted.
8) To check: Google Ads counting and reporting. With counting set to "Every", repeat conversions add up, and the default Conversions column reports a conversion on the date of the ad click, so its week differs from the database week. Google Ads: the week does not match. Fix: counting "One" for sign-ups; compare with the column by conversion time, in the same time zone.
Not a cause: "Cross-domain measurement: not set". conveythis.com and app.conveythis.com are subdomains of one domain, and by default GA4 and the Google Ads conversion linker set their cookies on .conveythis.com, so both subdomains share them. Check once that the cookie domain setting was not changed.

The fix
- When the backend creates the account, the welcome page pushes one event, on its first load only: window.dataLayer.push({event: "sign_up_success", account_id: "<id>"}).
- The GTM container runs on app.conveythis.com.
- The Google Ads conversion and the GA4 sign_up event fire on this event only, each under its own consent requirement. The account ID goes to Google Ads as the transaction ID, so Google Ads drops a repeated conversion for the same account.
- Next step: send the conversion from the backend when the account is created. Store the gclid and the consent with the account, upload the conversion to Google Ads as an offline conversion, and send sign_up to GA4 through the Measurement Protocol. The count then follows the database, and ad blockers no longer change it.

How to check the fix
Before release, in GTM Preview, Tag Assistant and GA4 DebugView, against the database.
Scenario: new account in the database / GA4 sign_up / Google Ads conversion
- Click "Start free trial" and leave: 0 / 0 / 0
- Invalid form: 0 / 0 / 0
- Valid sign-up with consent: 1 / 1 / 1
- Click "Start free trial" twice, then a valid sign-up: 1 / 1 / 1
- Reload the welcome page, open /thanks, open the link in the welcome email: 0 / 0 / 0
- Valid sign-up, cookies declined: 1 / 0 / 0
After release, one full week, the same dates and time zone in all three:
- GA4 sign_up: about 80% of new accounts in the database (about 42 of 52). The rest are visitors who declined.
- Google Ads, by conversion time: at most the database number.
- In GA4, each account_id appears once.

The objective is that each system accurately measures what it is supposed to measure, and every gap between the three numbers has a known reason.
```

### 4.1 One experiment for doctranslator.com: what you saw, hypothesis, what you would build, events to track, hours with AI.

**State:** [~] built from the owner's draft and checked against doctranslator.com on 2026-12-09; the owner reads it before pasting

```
1. What I saw. On doctranslator.com the first screen sells the tool and the functional job. The h1 is "DocTranslator", the text says "Translate PDFs, Word files, spreadsheets and scans into 108 languages", and the main element is an upload box. The legal page has the same hero. The 5 reviews are signed "Customer". There is no video.

2. Why. People are led by emotional and social jobs, and they buy the outcome. So who is the audience? A lawyer. What problem do I have as a lawyer? I want to translate a contract, but the translation is not precise and its quality is low. What hurts most, quality or speed? Quality.

3. How. People follow people: in the Bass diffusion model, imitation of earlier adopters drives more adoption than outside messages do. So to sell to a lawyer, I show another lawyer who fixed this problem. And I show the process with its outcome in place of the tool, as Weglot does in its hero.

4. Hypothesis. If visitors of the legal page see a short video of a lawyer who translates a contract and gets a precise result, in place of the upload box, more of them will sign up and translate a first document.

5. What I would build. An A/B test on the legal page. A: the current hero. B: the video, the lawyer's name and firm with one line about the problem, and the same button.

6. Events. experiment_view, video_progress, cta_click, sign_up (sent after the backend confirms the account), translation_complete and purchase, each with the variant. Main metric: sign_up per experiment_view.

7. Hours with AI. About 8, plus a 30-minute call to record the lawyer.
```

### 5.1 A link to something you built that is live now, and what exactly your part was.

**State:** [x] **owner** wrote it; fluix.io answers 200 on 2026-12-09

```
https://fluix.io/ – Architecture, analytics, conversion flows, and A/B testing. We ran performance marketing campaigns, but none are currently active. I also built high-performance PPC landing pages, achieving Google PageSpeed Insights scores of 90 on mobile and 99 on desktop.
```

### 5.2 The code word from Part 2.

**State:** [x] as written on the last line of the Part 2 code

```
LANTERN
```
