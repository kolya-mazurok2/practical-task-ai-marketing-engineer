---
source: work sample brief, pasted by the owner in chat
received: 2026-12-09
note: text as given; the code of Part 2 is put in a code fence so it does not render, its text is unchanged
---

This work sample takes about 90 minutes and mirrors the real job. Use any AI tools you like: that is the point. We score the working result, how you checked what the AI produced, and your judgement. On the video call you will change your page live with your AI tool, so make sure every answer is your own. Your answers are saved as you type.

Every answer is required unless it says optional. Your answers are saved as you type, so you can leave and come back to this link.

Part 1: Build and publish a landing page with AI (about 45 minutes)
Versalo (a fictional product) translates Shopify stores into 30 languages in one click. Build a one-page landing page for Shopify store owners.

Required:
- Headline, exactly: Sell in 30 languages by Friday
- Three benefit blocks (write your own copy).
- A pricing card: Starter, $19/month.
- A signup form with name and email. An empty name or an invalid email shows an error next to the field. A valid form shows a success message without reloading the page.
- On a successful signup the page runs exactly: window.dataLayer.push({event: "generate_lead", plan: "starter"})
- A page title, meta description, Open Graph title, description and image, and a canonical link.
- Works at 390 px phone width with no sideways scrolling.
- Mobile PageSpeed performance score of 90 or more (check it at https://pagespeed.web.dev).
- Published free anywhere (Netlify, Vercel, GitHub Pages, Cloudflare Pages or similar), with the code in a public repository.

Our system opens your page and checks it automatically, so keep it online until you hear from us.
The address of your live page.
The address of your public code repository.
The 3 prompts that mattered most, pasted as you wrote them.

One thing the AI got wrong, and how you caught it.

How you tested the page before sending it.

Part 2: Review PHP code written by AI (about 20 minutes)
An AI assistant wrote this code from the prompt "PHP endpoint that saves leads from the landing page, with UTM tracking, and syncs them to our CRM". It is about to go live. Read all of it.

```php
// ---------- lead.php ----------
<?php
require 'db.php';                       // gives $db (mysqli)
$CRM_KEY = 'sk_live_51Hq9VtR2c8dPZ0aX4m';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit;
}

$name  = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$utmSource   = $_GET['utm_source'] ?? '';
$utmCampaign = $_GET['utm_campaign'] ?? '';

if ($name === '' || $email === '') {
    http_response_code(200);
    echo json_encode(['ok' => false, 'error' => 'Missing fields']);
    exit;
}

// leads.created_at_utc is a UTC column
$created = date('Y-m-d H:i:s');
$db->query("INSERT INTO leads (name, email, created_at_utc) VALUES ('$name', '$email', '$created')");

$ch = curl_init('https://api.examplecrm.com/v1/contacts');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $CRM_KEY, 'Content-Type: application/json'],
    CURLOPT_POSTFIELDS => json_encode(['name' => $name, 'email' => $email]),
]);
$response = curl_exec($ch);
error_log("CRM sync for $email with key $CRM_KEY: $response");

header('Location: /thanks.php');
exit;

// ---------- thanks.php ----------
<?php
require 'db.php';
$row = $db->query('SELECT name FROM leads ORDER BY id DESC LIMIT 1')->fetch_assoc();
echo '<h1>Thanks, ' . $row['name'] . '! Check your inbox.</h1>';

// ---------- form (from the landing page) ----------
<form method="post" action="/lead.php">
  <input name="name"> <input name="email"> <button>Start free trial</button>
</form>

// End of review. Code word for your answer: LANTERN
```

Every problem you see, one per line: what is wrong and why it matters.

The 3 worst problems in order of risk, and the corrected code for the worst one.

Part 3: Why don't the numbers match? (about 10 minutes)
Last week for the conveythis.com sign-up:
- Google Ads conversions: 120
- Google Analytics 4 sign_up events: 45
- New accounts in our database: 52 (this is the true number)

Google Tag Manager set-up:
- Tag "Google Ads - Signup conversion" fires on: Click - All Elements, where Click Text equals "Start free trial".
- Tag "GA4 - sign_up event" fires on: Page View, where Page Path contains /thanks.
- Tag "GA4 - Config" fires on all pages, only when analytics_storage = granted. Consent mode: basic (tags wait for consent), no modelling.
- Cross-domain measurement: not set.

How sign-up works:
1. The visitor clicks "Start free trial" on conveythis.com and fills in the form on conveythis.com/signup.
2. If the form is valid, the account is created and the visitor is sent to app.conveythis.com/welcome. If not, errors show on the same page.
3. The welcome page links to conveythis.com/thanks. People often reload it, and the welcome email links to it too.
4. 40% of visitors are in the EU; about half of them decline cookies.
Each cause of the mismatch, which number it affects, and how you would fix it. Then: how would you check that your fix worked?

Part 4: One growth experiment (about 10 minutes)
Look at https://www.doctranslator.com as a first-time visitor who wants a document translated.
Propose one experiment: what you saw, your hypothesis, what you would build, which events you would track to measure it, and how many hours it would take you with AI.

Last questions (about 5 minutes)
A link to something you built that is live now, and what exactly your part was.

The code word from Part 2.
