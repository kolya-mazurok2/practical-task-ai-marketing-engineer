# Answers 2.1 and 2.2: review of the PHP lead endpoint

**Status:** active · **Date:** 2026-12-09 · **Reader:** outside reader

## 2.1 Every problem you see, one per line: what is wrong and why it matters

1. The endpoint reads utm_source and utm_campaign from the query string, but the form posts to /lead.php with no query string and no UTM fields: the UTM values are always empty, so no lead has a traffic source. (Task completion)
2. The UTM values are never saved to the database: we cannot tell which campaign brought a lead. (Task completion)
3. The UTM values are not sent to the CRM: if the CRM is used for attribution, its campaign reports have no data. (Task completion)
4. thanks.php tells the visitor "Check your inbox", but this code sends no email: unless the CRM sends one, the visitor waits for an email that never comes. (Task completion)
5. User input is inserted directly into SQL: through the public form, anyone can read any data the database user can read, and real names with an apostrophe, like O'Brien, fail to save. (Security: SQL injection)
6. The name is printed on thanks.php without HTML escaping: a name with a script runs JavaScript in the browser of every visitor who opens the page while that lead is the newest. (Security: stored XSS)
7. The CRM API key is hardcoded in the source: anyone who can read the code can call the CRM API with our account, and the sk_live_ prefix marks a live key. (Security)
8. The CRM API key is written to the log on every request: anyone who can read the logs gets the key. (Security)
9. The email and the CRM response go into the log without escaping: a newline in the email writes a fake line into the log. (Security)
10. The public endpoint has no spam protection or rate limit in this code: bots can fill the database and the CRM with fake leads. (Security)
11. thanks.php shows the name of the newest lead to anyone who opens it: any visitor sees a stranger's name, and when two leads come in close together, a real visitor sees the other person's name. A generic thank-you needs no database query. (Privacy)
12. The customer's email and the full CRM response are written to the log: personal data is copied to the logs, and anyone who reads the logs sees it. (Privacy)
13. The email format is not validated: invalid addresses go into the database and the CRM, and those leads cannot be contacted. (Data integrity)
14. Input type and length are not checked: a field sent as an array (name[]=x) makes trim() throw a TypeError on PHP 8, and values of any length reach the database and the CRM. (Data integrity)
15. Repeated submissions are not detected: a double click or a second visit stores the same person twice in the database and the CRM. (Data integrity)
16. date() uses the server's time zone, but the column is UTC: on a server outside UTC, every lead time is shifted by the offset. (Data integrity)
17. A failed database insert is not handled: on PHP 8.1 and later the request stops with an uncaught exception and the CRM gets nothing; on older PHP the database has no row, while the CRM gets the contact and the visitor sees the thank-you page. (Reliability)
18. CRM network errors and non-2xx responses are not checked: a failed sync looks the same as a successful one. (Reliability)
19. A failed CRM sync has no stored status and no retry: the lead stays in the database, never reaches the CRM, and nothing shows it. (Reliability)
20. thanks.php does not handle an empty result: with no leads in the table, PHP raises a warning and the page shows "Thanks, !". (Reliability)
21. The CRM request has no timeout: the visitor waits on the form for as long as the CRM takes, and each waiting request holds a PHP worker. (Performance)
22. Missing fields return HTTP 200 with an error body: clients and monitoring read a failed submission as a success. (HTTP correctness)
23. The error response is JSON, but the form is a plain HTML post: a visitor who leaves a field empty sees raw JSON text in the browser. (HTTP correctness)
24. The JSON response has no Content-Type: application/json header: PHP sends it as text/html, so clients that check the type do not parse it as JSON. (HTTP correctness)
25. The 405 response has no Allow header: RFC 9110 requires it, and the client is not told which method to use. (HTTP correctness)
26. The redirect after the POST is a 302, PHP's default: RFC 9110 gives 303 See Other for a redirect after a POST, which tells every client to follow with a GET. (HTTP correctness)

Release decision: block. Fix the vulnerabilities and the broken lead capture first. Rotate the CRM key: it is already in the source and in the logs.
Scope: the backend and the data the form sends. Frontend design, accessibility, automated tests and architecture are out of scope. Database configuration, server protections and the CRM contract are not verified.

## 2.2 The 3 worst problems in order of risk, and the corrected code for the worst one

1. SQL injection. Anyone can use it from the public form, with no account. It reads any data the database user can read, and thanks.php prints the newest lead's name, so the attacker sees the result on the next page. Real names with an apostrophe, like O'Brien, already fail to save.
2. CRM API key exposure. The key is hardcoded in the source and written to the log on every request. The sk_live_ prefix marks a live key, so anyone with the code or the logs can call the CRM API with our account. It must be rotated before release.
3. Stored XSS. The name is printed on thanks.php without HTML escaping, so a name with a script runs JavaScript in the browser of every visitor who opens the page while that lead is the newest.

Corrected code for #1: SQL injection

Before:

```php
$db->query("INSERT INTO leads (name, email, created_at_utc) VALUES ('$name', '$email', '$created')");
```

After:

```php
$stmt = $db->prepare(
    "INSERT INTO leads (name, email, created_at_utc)
     VALUES (?, ?, ?)"
);
$stmt->bind_param("sss", $name, $email, $created);
$stmt->execute();
$stmt->close();
```

<!-- machine
source_code: Part 2 of the work sample brief, received 2026-12-09
source_draft: owner draft of 2.1 and 2.2, pasted in chat, 2026-12-09
test_env: PHP 8.2.30, MySQL 9.5.0, temporary table, 2026-12-09
test_fix_syntax: no syntax errors
test_fix_run: Anna, O'Brien and an injection payload each stored as one row, the payload as plain text
test_original_quote: O'Brien gives an SQL syntax error, the lead is not stored
test_original_injection: an extra row is stored with the database user root@localhost read by a subquery
test_injection_to_thanks: the thanks page query prints "Thanks, root@localhost! Check your inbox."
test_trim_array: trim() on an array throws TypeError
test_multi_statement: mysqli query() rejects a second statement with an SQL syntax error
test_redirect_status: header Location after a POST is sent as 302 Found
test_json_content_type: json_encode output is sent as text/html; charset=UTF-8
-->
