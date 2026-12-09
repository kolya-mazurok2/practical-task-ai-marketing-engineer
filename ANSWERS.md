# ANSWERS: work sample items and answers

The state of every item of the brief and the text of every answer, ready to paste into the form. When the owner asks to list the answers or the items, they are read from this file.

**Date of the last change:** 2026-12-09

Marks: `[x]` done and checked · `[~]` draft or done but not checked · `[ ]` not started · **owner** = the owner writes it.

## Items: page requirements (Part 1)

| # | Item | State | Note |
|---|---|---|---|
| 1.R1 | Headline, exactly: Sell in 30 languages by Friday | [x] | Passes on the live URL (T-014) |
| 1.R2 | Three benefit blocks, our own copy | [x] | Passes on the live URL (T-014) |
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

**State:** [ ] bucket 3 not started

Not yet known.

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
