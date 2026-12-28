# Change: Pin the ETF to Tradegate and show the source of each price

## Why
The All-World tile sometimes shows a price in USD. Without a parameter onvista selects the exchange of the
snapshot itself, and the ISIN also trades on exchanges with USD, GBP and CHF prices.

## What Changes
- Request the ETF snapshot with `?idNotation=264715168` (Tradegate BSX, EUR). Price and `cnPerformance`
  then belong to this exchange (checked on 2026-12-28).
- Show an error instead of a quote from another exchange.
- Each tile shows its source; index tiles also show the market that onvista selected.

## Impact
- Affected specs: `market-dashboard`
- Affected code: `app.js`, `style.css`, `tests/`, `README.md`
