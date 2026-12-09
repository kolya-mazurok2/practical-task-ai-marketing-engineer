# hero

The source of the hero visual: one product card of a fictional store, rendered in 5 languages and shown on the page as a crossfade.

| File | What it holds |
|---|---|
| product.jpg | The product photo, generated in Canva on 2026-12-09, 1080 × 1080, no text in the image. |
| render-frames.js | Renders the 5 frames from the frame texts in the copy folder and the photo. |
| check-page.js | Checks the local page against the brief and the copy data: exact strings, the form, the dataLayer push, width at 390 px. |
| check-hero.js | Opens the local page at 390 and 1440 px and checks width, the LCP element and the crossfade. |
| make-video.sh | Builds the video from the 5 frames with ffmpeg. |
| video/ | The hero video in MP4 and WebM. |
| frames/ | The 5 rendered frames as PNG, 720 × 1056. The page uses WebP copies of them. |
