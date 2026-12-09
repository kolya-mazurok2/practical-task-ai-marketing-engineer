# How we build the Versalo landing page

**Status:** active · **Date:** 2026-12-09 · **Reader:** builder

The page scores 99–100 for Performance in Google PageSpeed Insights, on mobile and on desktop. PageSpeed Insights is the only acceptance testing tool.

## 1. Performance targets

| Metric | Target |
|---|---|
| Performance score | 99–100 |
| First Contentful Paint (FCP) | ≤ 0.9 s |
| Largest Contentful Paint (LCP) | ≤ 1.2 s |
| Total Blocking Time (TBT) | ≤ 50 ms |
| Cumulative Layout Shift (CLS) | ≤ 0.01 |
| Speed Index (SI) | ≤ 1.5 s |
| Time to First Byte (TTFB) | ≤ 200 ms |
| Interaction to Next Paint (INP) | ≤ 200 ms |

The targets in this table and the budget in section 3 are our own engineering targets. Google does not set them as requirements. PageSpeed Insights calculates the Performance score with Lighthouse. INP and TTFB are diagnostic metrics, and the Performance score does not use them as inputs.

## 2. Development rules

| Area | Rule |
|---|---|
| Architecture | Prefer static HTML or static site generation (SSG). Avoid unnecessary client-side rendering. |
| First screen | The initial HTML holds the headline, the value proposition, the primary CTA and a relevant product visual. |
| Rendering | First-screen content renders without waiting for JavaScript or API requests. |
| Hero image | Use `fetchpriority="high"`. Never lazy-load the LCP image. |
| Other images | Use `loading="lazy"` for images below the first screen. |
| Image format | AVIF or WebP for photos. SVG for icons and illustrations where it fits. |
| Image resolution | Use `srcset` and `sizes` to serve a resolution that fits the device. |
| Image dimensions | Always set `width` and `height`, or reserve the space with an aspect ratio. |
| CSS | Minify, remove unused styles and put critical CSS first. |
| JavaScript | Minify, tree-shake, code-split and defer non-critical scripts. |
| Fonts | Prefer system fonts. Otherwise use WOFF2, font subsets and `font-display: swap` or `optional`. |
| Preloading | Preload only critical resources that the browser would otherwise discover late. |
| Animations | Prefer CSS `transform` and `opacity`. Avoid heavy animation libraries. |
| Videos | No autoplay video on the first screen. Load video on demand. |
| Third-party scripts | Load non-critical analytics, tracking pixels and widgets asynchronously, and keep attribution working. |
| Layout stability | Reserve space for images, embeds, banners and dynamic content. |
| Hosting | Use a CDN, preferably with edge caching for static pages. |
| Compression | Enable Brotli or Gzip for text resources. |
| Caching | Cache versioned static assets for long periods. |
| Redirects | Avoid unnecessary redirects and network requests. |

## 3. Performance budget

Sizes are transferred, compressed bytes.

| Resource | Maximum |
|---|---|
| Initial HTML | 30 KB |
| Initial CSS | 30 KB |
| Initial JavaScript | 50 KB |
| Mobile hero image | 100 KB |
| Desktop hero image | 200 KB |
| Fonts | 50 KB |
| First-screen total transfer | 300 KB |
| Individual JavaScript task | 50 ms |

## 4. Definition of Done

Testing tool: Google PageSpeed Insights.

1. Mobile Performance score ≥ 99.
2. Desktop Performance score ≥ 99.
3. Median score ≥ 99 across 5 tests per device.
4. No unnecessary render-blocking resources.
5. No unnecessary unused CSS or JavaScript.
6. No visible layout shifts.
7. Responsive and optimized images.
8. The first screen renders without JavaScript dependencies.
9. Core Web Vitals assessment passed, when field data is available.
10. The production URL is tested with all required analytics and third-party integrations enabled.

<!-- machine
source: owner, chat, 2026-12-09
source_refs: Google for Developers; web.dev
source_refs_links: Not yet known
-->
