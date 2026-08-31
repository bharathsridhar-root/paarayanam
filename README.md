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
