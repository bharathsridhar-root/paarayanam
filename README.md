# Paaraayanam — Interactive Shloka Site

An interactive React app for browsing and chanting a curated collection of
classical Sanskrit shlokas, presented in traditional paarayanam order.

Source material: `PaaraayanamShlokas(SKT)2023Aug_FINAL.pdf` (Devanagari) and
`PaaraayanamShlokas(ENG)(2023Aug)FINAL.pdf` (Roman transliteration).

## Features (v1)

- Source-order browsing with search and category filters
- Per-shloka detail pages: transliteration, meaning, and context/significance
  (curated for ~12 major sections; the very long name-list stotras —
  Vishnu Sahasranamam, Lakshmi Ashtottara Shatanamam — are included with
  summaries; their verse text needs a cleaner source extraction, noted on
  the page, and is a good next step)
- Chant Mode: distraction-free, large-text teleprompter view with
  auto-scroll and adjustable font size
- Daily progress tracking and streaks (stored locally in your browser)
- Light/dark theme

## Development

```bash
cd app
npm install
npm run dev
```

## Build

```bash
cd app
npm run build
```

## Deploying on AWS Amplify Hosting

This repo includes a root-level `amplify.yml` that points Amplify at the
`app/` subfolder, so you can connect the repo as-is:

1. In the Amplify console: **New app → Host web app** → connect this GitHub
   repo and pick the `claude/shloka-visualization-site-evki94` branch (or
   `main` once merged).
2. Amplify will auto-detect `amplify.yml` at the repo root — no manual
   build settings needed. It runs `npm ci` / `npm run build` inside `app/`
   and publishes `app/dist`.
3. **Important — client-side routing rewrite:** this is a single-page React
   Router app, so direct links like `/shloka/ganesha` need to fall back to
   `index.html`. After the first deploy, go to **App settings → Rewrites
   and redirects** in the Amplify console and add:
   | Source address | Target address | Type |
   |---|---|---|
   | `</^[^.]+$|\.(?!(css\|gif\|ico\|jpg\|js\|png\|svg\|txt\|webp\|woff2?)$)([^.]+$)/>` | `/index.html` | 200 (Rewrite) |

   (This is Amplify's standard SPA fallback rule — it rewrites any path
   without a file extension to `index.html` while leaving real static
   assets alone.)
4. Every push to the connected branch triggers an automatic rebuild and
   deploy.
