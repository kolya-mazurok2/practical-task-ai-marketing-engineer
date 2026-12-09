# CHECKLIST: Part 3, why the sign-up numbers do not match

**Goal (set by the owner: "process part 3"):** answer 3.1 is written and checked.
**Done when:** every box is checked.
**Time in the brief:** about 10 minutes.

Marks: `[x]` done and checked · `[ ]` open · **owner** = the owner does it.

## 1. Research

- [x] Research question: do Google Ads, GA4 and the database measure the same action, under the same conditions and within the same period? Source: the owner's draft, section 1.

## 2. Answer 3.1

- [x] The owner's draft checked against the brief. Changes made in answer 3.1:
  1. Removed "Analytics Help+2", a source label copied with the text.
  2. Cause "Unsuccessful form submissions": the brief puts the "Start free trial" click before the form and does not name the label of the submit button. Reworded: visitors who click, then leave the form or fail validation, still count.
  3. Implementation: the event fires on the first load of app.conveythis.com/welcome only, with the account ID; the GTM container runs on app.conveythis.com; the account ID goes to Google Ads as the transaction ID. Source: Google Ads Help, "Use a transaction ID to minimize duplicate conversions".
  4. Validation: "Page reload" became "Reload of the welcome page or /thanks", because the new event fires on the welcome page.
  5. Production check: GA4 is expected at about 80% of the database number, so the check holds for any week.
  6. "Potential rather than confirmed" and the last line rewritten without the contrast clause; the tables became lines, so the text pastes into the form.
- [x] Second version, from my review points ("apply what you want"):
  1. The conclusion comes first: the two wrong triggers, the consent gap and the meaning of GA4's 45.
  2. Cross-domain is stated as not a cause: GA4 and the Google Ads conversion linker set their cookies on .conveythis.com by default.
  3. GA4's 45 is explained as misses and duplicates that offset each other; the "≈ +3" line is removed.
  4. A backend conversion (stored gclid, Google Ads offline conversion, GA4 Measurement Protocol) is added as the next step.
  5. Added as checks: consent of the Google Ads tag, and Google Ads counting and the date of the ad click.
  6. Added as a cause: the trigger "Page Path contains /thanks".
  7. Method and assumptions cut to one line; the tests now include a double click before a valid sign-up.
- [x] Each cause of the mismatch, one per line.
- [x] For each cause, the number it affects: Google Ads 120, GA4 45 or database 52.
- [x] For each cause, the fix.
- [x] How we would check that the fixes worked.
- [x] **owner** Answer 3.1 read and approved: "approved", 2026-12-09.
- [ ] **owner** Answer 3.1 pasted into the work sample form.
