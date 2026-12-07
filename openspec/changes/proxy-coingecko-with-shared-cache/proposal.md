# Change: Load CoinGecko data through a cached Netlify Function

## Why
The Bitcoin, gold and silver tiles show "Nicht verfügbar (nicht erreichbar oder Limit erreicht)" again.
The CoinGecko public API allows only a few requests per minute per IP, and each browser sends 4 requests
per page load. The `localStorage` cache (fix-coingecko-rate-limit) helps only for reloads in the same
browser: a second browser, a deploy preview or a few devices behind the same IP still reach the limit
(checked on 2026-12-07: HTTP 429, `retry-after: 43`).

## What Changes
- New Netlify Function `netlify/functions/coingecko.mjs` at `/api/coingecko/:coin/:currency`. It requests
  `market_chart` (365 days, daily) from CoinGecko and caches the response in the Netlify CDN for
  4 minutes (`durable`, stale for up to 1 hour while it refreshes). Errors are not cached.
- Only `bitcoin`, `pax-gold`, `kinesis-silver` and `usd`, `eur` are allowed, so it is not an open proxy.
- `app.js` calls the proxy instead of CoinGecko. A same-origin HTTP 429 shows the same readable error.
- **Changed constraint**: the page is no longer free of server-side code. The function is stateless and
  needs no secrets.

## Impact
- Affected specs: `market-dashboard`
- Affected code: `app.js`, `netlify/functions/coingecko.mjs`, `tests/fixtures.js`
