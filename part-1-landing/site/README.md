# Versalo landing page

One-page landing page for Versalo, a fictional product that translates Shopify stores into 30 languages.

**Live:** https://kolya-mazurok2.github.io/practical-task-ai-marketing-engineer/

## Stack

Plain HTML, inline CSS and a small vanilla JavaScript form handler. No framework, no build step, no web fonts and no third-party requests. The hero shows 5 WebP frames of one product page in English, Spanish, French, German and Japanese, crossfading with CSS.

## What's on the page

- Headline: "Sell in 30 languages by Friday"
- Three benefit blocks
- Starter pricing card: $19/month
- Signup form (name and email) with an error next to each field and a success message shown without reloading the page
- On a successful signup: `window.dataLayer.push({event: "generate_lead", plan: "starter"})`
- Title, meta description, Open Graph title, description and image, and a canonical link
- No sideways scrolling at 390 px

## Run locally

```bash
python3 -m http.server 8765
```

## Deploy

GitHub Pages publishes this folder on every push to `main`, with the workflow in `.github/workflows/pages.yml` at the repository root.
