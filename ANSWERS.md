# ANSWERS: work sample items and answers

The state of every item of the brief and the text of every answer, ready to paste into the form. When the owner asks to list the answers or the items, they are read from this file.

**Date of the last change:** 2026-12-09

Marks: `[x]` done and checked · `[~]` draft or done but not checked · `[ ]` not started · **owner** = the owner writes it.

## Items: page requirements (Part 1)

| # | Item | State | Note |
|---|---|---|---|
| 1.R1 | Headline, exactly: Sell in 30 languages by Friday | [x] | Passes on the live URL (T-014) |
| 1.R2 | Three benefit blocks, our own copy | [~] | New "Why choose us" blocks pass locally (T-018); the live URL has the earlier blocks until the next push |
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

**State:** [ ] the prompt log is not filled yet

Not yet known.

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

**State:** [~] built from the owner's draft and checked against the brief; the owner reads it before pasting

```
1. What to check first, and why
Before comparing the numbers, establish whether all three systems measure the same action, under the same conditions and within the same period.
- Source of truth: establish the actual number of successful registrations.
- Event definition and trigger: verify what each system actually counts as a registration.
- Event uniqueness: identify whether one registration can generate multiple conversion events.
- Tracking coverage: identify which successful registrations are not tracked.
- Consent configuration: understand which users can be tracked.
- Domain and subdomain configuration: verify session and attribution continuity.
- Attribution and counting settings: understand how Google Ads assigns and counts conversions.
- Reporting period and time zone: ensure the numbers are compared within equivalent time periods.

2. Limitations and assumptions
- Only the database number is verified. Assumption: 52 is the actual number of successful registrations.
- Consent distribution is given for visitors only. Assumption: registered users have the same consent distribution as visitors.
- Consent rates outside the EU are unknown. Assumption: all non-EU users grant consent.
- Consent settings of each tag are not fully specified. Assumption: the relevant tags respect consent under basic consent mode.
- Cross-subdomain tracking continuity is not verified. Assumption: tracking continuity is not established.
- /thanks can be visited multiple times and from different sources. Assumption: duplicate events happen.
- Google Ads attribution and counting settings are unknown, so the exact number of false or duplicate conversions cannot be calculated.
- Reporting settings are unknown. Assumption: equivalent reporting periods for the first comparison.

3. Calculations
- Actual registrations (database): 52
- Google Ads discrepancy: 120 − 52 = +68
- GA4 discrepancy: 45 − 52 = −7
- Untrackable audience: 40% in the EU × 50% decline = 20%
- Trackable audience: 100% − 20% = 80%
- Estimated untrackable registrations: 52 × 20% ≈ 10
- Estimated trackable registrations: 52 × 80% ≈ 42
- GA4 consent-adjusted discrepancy: 45 − 42 ≈ +3

- Google Ads reports 68 more conversions than all actual registrations. The exact number of incorrect conversions is unknown, because not all registrations come from Google Ads.
- GA4 reports about 3 more events than the estimated trackable registrations. Duplicate events may compensate for missing events.
- The exact contribution of each cause cannot be calculated from the available data.

4. Each cause, the number it affects, and the fix
1) The Ads conversion fires on a click on "Start free trial", before any account exists. Google Ads: overcount. Fix: trigger the conversion after confirmed account creation.
2) Repeated clicks on "Start free trial". Google Ads: possible overcount. Fix: remove click-based conversion tracking.
3) Visitors who click, then leave the form or fail validation, still count. Google Ads: false conversions. Fix: trigger only after a successful backend response.
4) The visit to /thanks is optional: the welcome page only links to it. GA4: undercount. Fix: remove the dependency on page visits.
5) Reloads of /thanks. GA4: overcount. Fix: one event per created account.
6) Visits to /thanks from the welcome email or other sources. GA4: overcount. Fix: remove the page-view conversion trigger.
7) Declined consent, about 20% of visitors. GA4 and Google Ads: undercount. Fix: respect consent; measure the tracking coverage and account for it.
8) Possible break in tracking between conveythis.com and app.conveythis.com. GA4 and Google Ads: lost attribution. Fix: verify shared cookies, the measurement configuration and consent continuity.
9) Different counting and attribution settings. Google Ads: reporting discrepancies. Fix: verify the conversion counting, the attribution windows and the reporting dates.
Causes 8 and 9 are possible causes, to be confirmed. Subdomains can share tracking cookies without cross-domain configuration.

5. Implementation
- After the backend confirms the account is created, push one sign_up_success event to the data layer, with the account ID, on the first load of app.conveythis.com/welcome only.
- Make sure the GTM container runs on app.conveythis.com.
- Fire the Google Ads conversion and the GA4 sign_up event on this event only, each under its own consent requirement.
- Send the account ID as the Google Ads transaction ID, so Google Ads drops a repeated conversion for the same account.

6. Validation
Technical: GTM Preview, Google Tag Assistant, GA4 DebugView and the database records.
Scenario: new DB account / GA4 event / Ads tag fires
- Click on "Start free trial": 0 / 0 / 0
- Invalid submission: 0 / 0 / 0
- Successful registration with consent: 1 / 1 / 1
- Reload of the welcome page or /thanks: 0 / 0 / 0
- Visit from the welcome email: 0 / 0 / 0
- Successful registration without any tracking consent: 1 / 0 / 0
Also verify that user IDs, session IDs and acquisition attribution carry over between conveythis.com and app.conveythis.com.

Production: compare the numbers over an equivalent reporting period.
- Database: the true number (52 last week).
- GA4: about 80% of the database number (about 42 of 52), under the same assumptions.
- Google Ads: the eligible registrations from Google Ads; the exact number is unknown.

Success criteria: zero false conversions, zero duplicate events and zero missing events among eligible consenting users in controlled tests, and explainable discrepancies in production.

The objective is that each system accurately measures what it is supposed to measure, and every gap between the three numbers has a known reason.
```

### 4.1 One experiment for doctranslator.com: what you saw, hypothesis, what you would build, events to track, hours with AI.

**State:** [ ] bucket 4 not started

Not yet known.

### 5.1 A link to something you built that is live now, and what exactly your part was.

**State:** [ ] **owner**

Not yet known.

### 5.2 The code word from Part 2.

**State:** [x] as written on the last line of the Part 2 code

```
LANTERN
```
