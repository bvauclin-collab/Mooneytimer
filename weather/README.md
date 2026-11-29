# Aviation WX

A standalone phone web app for current and forecast aviation weather. It runs separately from the M20C Fuel Timer, with its own home-screen icon, offline cache and settings.

**Open:** `https://<your-github-pages-site>/Mooneytimer/weather/`, then Share → **Add to Home Screen**.

## What it shows
- **Airports**: your saved airports at a glance: flight category, wind, visibility, ceiling, temp/dew, altimeter, report age.
- **Airport detail**:
  - decoded METAR with density altitude, temp/dew spread warning and frequencies
  - head/crosswind for each runway, with the best runway highlighted
  - METARs from the last 3 hours
  - TAF with a color-coded category timeline and decoded periods (falls back to the nearest TAF if the field has none)
  - G-AIRMETs and SIGMETs covering the field
  - PIREPs within 100 nm from the last 3 hours
- **Nearby**: every report within about 60 nm of your location.
- Works offline with the last data it fetched, and shows how old that data is.

## Relay (one-time setup)
aviationweather.gov doesn't let web pages on other sites read its data (no CORS), so the app fetches through a tiny relay.
Deploy `relay-worker.js` as a free Cloudflare Worker, then paste its URL into **Settings → Relay URL**. The Settings screen has step-by-step instructions.
Until you do, the app uses the public corsproxy.io as a backup.

Data: NOAA Aviation Weather Center. Not an official briefing.
