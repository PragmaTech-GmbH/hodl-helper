# Change: Load the ETF quote from the onvista instruments path

## Why
The All-World ETF tile always shows "Nicht verfügbar (HTTP 429)". onvista answers every request to
`/api/v1/funds/...` with HTTP 429 ("Too many requests", errorCode 1500), also the first request from a
fresh browser, with the ISIN and with the numeric instrument id. The `indices` requests from the same
page load return 200, so this is a block on the `funds` path and not a real rate limit. A cache or retry
does not help.

The generic path `/api/v1/instruments/FUND/ISIN:IE00BK5BQT80/snapshot` returns 200 with the same
`quote` and `cnPerformance` fields (checked on 2026-12-07).

## What Changes
- Request the ETF snapshot from `instruments/FUND/ISIN:IE00BK5BQT80` instead of `funds/ISIN:IE00BK5BQT80`.

## Impact
- Affected specs: `market-dashboard`
- Affected code: `app.js`, `tests/fixtures.js`
