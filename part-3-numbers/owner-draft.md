---
source: draft of answer 3.1, pasted by the owner in chat with "process part 3"
received: 2026-12-09
note: text as given; the tables are tab-separated, as pasted
---

1. Foundation: what to investigate and why
Before comparing the numbers, establish whether all three systems measure the same action, under the same conditions and within the same period.
What to validate	Why
Source of truth	Establish the actual number of successful registrations.
Event definition and trigger	Verify what each system actually counts as a registration.
Event uniqueness	Identify whether one registration can generate multiple conversion events.
Tracking coverage	Identify which successful registrations are not tracked.
Consent configuration	Understand which users can be tracked.
Domain and subdomain configuration	Verify session and attribution continuity.
Attribution and counting settings	Understand how Google Ads assigns and counts conversions.
Reporting period and time zone	Ensure numbers are compared within equivalent time periods.

2. Limitations and assumptions
Limitation	Assumption for analysis
Only the database number is verified.	52 is the actual number of successful registrations.
Consent distribution is provided for visitors, not registered users.	Registered users have the same consent distribution as visitors.
Consent rates outside the EU are unknown.	All non-EU users grant consent.
Individual tag consent settings are not fully specified.	Relevant tags respect consent under basic consent mode.
Cross-subdomain tracking continuity is not verified.	Assume tracking continuity is not established.
/thanks can be visited multiple times and from different sources.	Duplicate events are possible.
Google Ads attribution and counting settings are unknown.	The exact number of false or duplicate conversions cannot be calculated.
Reporting settings are unknown.	Assume equivalent reporting periods for the initial comparison.

3. Calculations
Metric	Calculation	Result
Actual registrations	Database	52
Google Ads discrepancy	120 − 52	+68
GA4 discrepancy	45 − 52	−7
Untrackable audience	40% × 50%	20%
Trackable audience	100% − 20%	80%
Estimated untrackable registrations	52 × 20%	≈10
Estimated trackable registrations	52 × 80%	≈42
GA4 consent-adjusted discrepancy	45 − 42	≈3

Interpretation:
- Google Ads reports 68 more conversions than total actual registrations. However, the exact number of incorrect conversions is unknown because not all registrations necessarily originate from Google Ads.
- GA4 reports approximately three more events than the estimated trackable registrations. Duplicate events may compensate for missing events.
- The exact contribution of each cause cannot be calculated from the available data.
4. Each cause, affected metric and fix
Cause	Affects	Impact	Fix
CTA click instead of successful registration	Ads	Overcounting	Trigger conversion after confirmed account creation.
Repeated CTA clicks	Ads	Potential overcounting	Remove click-based conversion tracking.
Unsuccessful form submissions	Ads	False conversions	Trigger only after successful backend response.
Optional /thanks visit	GA4	Undercounting	Remove dependency on page visits.
Page reloads	GA4	Overcounting	Ensure one event per created account.
Revisiting /thanks from email or other sources	GA4	Overcounting	Remove page-view-based conversion trigger.
Declined consent	GA4, Ads	Undercounting	Respect consent; measure and account for tracking coverage.
Potential cross-subdomain tracking discontinuity	GA4, Ads	Attribution loss	Verify shared cookies, measurement configuration and consent continuity.
Different counting and attribution settings	Ads	Reporting discrepancies	Verify conversion counting, attribution windows and reporting dates.

Cross-subdomain tracking, counting settings and reporting dates are potential rather than confirmed causes. Subdomains can share tracking cookies without explicit cross-domain configuration. 
Analytics Help+2

5. Implementation
Create a single sign_up_success data layer event that fires once after successful account creation is confirmed by the backend.

Configure both Google Ads and GA4 conversion tags to use this event, subject to their respective consent requirements.
6. Validation
Technical validation: use GTM Preview, Google Tag Assistant, GA4 DebugView and database records.
Scenario	New DB account	GA4 event	Ads tag fires
CTA click	0	0	0
Invalid submission	0	0	0
Successful registration with consent	1	1	1
Page reload	0	0	0
Visit from welcome email	0	0	0
Successful registration without any tracking consent	1	0	0

Additionally, verify that user identifiers, session identifiers and acquisition attribution are preserved when navigating between the domain and subdomain.

Production validation: compare the following numbers over an equivalent reporting period.
Source	Expected result under the same assumptions
Database	52
GA4	≈42
Google Ads	Eligible registrations attributable to Google Ads; exact number unknown.

Success criteria: zero false conversions, zero duplicate events, zero missing events among eligible consenting users in controlled tests, and explainable discrepancies in production.

The objective is not to make all three numbers equal, but to ensure that each system accurately measures what it is supposed to measure.
