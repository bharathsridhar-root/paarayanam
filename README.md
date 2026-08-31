# Paaraayanam, an interactive shloka site

An interactive React app for browsing and chanting a curated collection of
classical Sanskrit shlokas, presented in traditional paarayanam order, with
Sanskrit, Tamil and spoken English scripts, word by word meanings, and a
chant mode for daily practice.

## Features

- Source-order browsing with search and category filters, deity icons per shloka
- A language selector to switch the chanting script between Sanskrit, Tamil and spoken English
- Per-shloka detail pages: verses, line by line and word by word meaning, and spiritual and philosophical context, including the full Sri Vishnu Sahasranamam (1008 names) and Sri Lakshmi Ashtottara Shatanamavali (108 names)
- Chant mode: a large text view with continuous auto scroll and highlight synced to an adjustable speed
- Daily progress tracking and streaks, stored locally in your browser
- Light and dark theme, terracotta and rangoli inspired design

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

This repo includes a root level `amplify.yml` that points Amplify at the
`app/` subfolder, so you can connect the repo as is.

1. In the Amplify console: New app, Host web app, connect this GitHub
   repo and pick the branch to deploy.
2. Amplify auto detects `amplify.yml` at the repo root, no manual build
   settings needed. It runs `npm ci` and `npm run build` inside `app/`
   and publishes `app/dist`.
3. Client side routing rewrite: this is a single page React Router app,
   so direct links like `/shloka/ganesha` need to fall back to
   `index.html`. After the first deploy, go to App settings, Rewrites
   and redirects in the Amplify console and add this rule.

   | Source address | Target address | Type |
   |---|---|---|
   | `</^[^.]+$|\.(?!(css\|gif\|ico\|jpg\|js\|png\|svg\|txt\|webp\|woff2?)$)([^.]+$)/>` | `/index.html` | 200 (Rewrite) |

   This is Amplify's standard single page app fallback rule. It rewrites
   any path without a file extension to `index.html` while leaving real
   static assets alone.
4. Every push to the connected branch triggers an automatic rebuild and
   deploy.
