## 1. Implementation
- [x] 1.1 Netlify Function with allowlist and CDN cache headers
- [x] 1.2 `app.js` uses `/api/coingecko/:coin/:currency`; HTTP 429 gives the readable error
- [x] 1.3 Test stubs route the proxy path
- [x] 1.4 Browser falls back to CoinGecko directly; optional `COINGECKO_DEMO_API_KEY` in the function

## 2. Verification
- [x] 2.1 Playwright tests pass
- [ ] 2.2 Deploy preview: all 4 CoinGecko tiles load, repeated requests are served from the CDN cache
