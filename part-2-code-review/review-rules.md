# Rules for reviewing the PHP lead endpoint

**Status:** active · **Date:** 2026-12-09 · **Reader:** team member

The review checks the code against 7 rules. Each rule has a reference, and every problem in answer 2.1 is tagged with one of these rules.

| Rule | Rationale | Reference |
|---|---|---|
| Task completion | Verify lead storage, UTM tracking and CRM synchronization. | Google Code Review |
| Security | Prevent injection, credential exposure and abuse. | OWASP |
| Privacy | Prevent unauthorized disclosure of customer data. | OWASP Logging |
| Data integrity | Validate input and ensure accurate records. | OWASP Input Validation |
| Reliability | Handle database and CRM failures correctly. | PHP cURL |
| Performance | Bound external request duration and avoid unnecessary queries. | PHP cURL options |
| HTTP correctness | Return appropriate response codes and headers. | RFC 9110 |

<!-- machine
source: owner, pasted in chat, 2026-12-09
-->
