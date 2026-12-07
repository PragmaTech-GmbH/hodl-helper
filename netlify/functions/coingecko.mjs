// Proxy for the CoinGecko market_chart requests of the dashboard.
//
// The CoinGecko public API allows only a few requests per minute per IP. When every browser calls it
// directly, a few reloads give HTTP 429 (without a CORS header). This function answers from the
// Netlify CDN cache, so all visitors share one upstream request per coin and currency every few
// minutes.
//
// Only the coins and currencies the dashboard shows are allowed, so this is not an open proxy.
//
// Netlify shares its outgoing IPs with other sites, so CoinGecko can also limit this function. An
// optional free CoinGecko Demo API key in the Netlify environment variable COINGECKO_DEMO_API_KEY moves
// the limit from the IP to the key. Without it the function calls the public API.

const ALLOWED_COINS = new Set(['bitcoin', 'pax-gold', 'kinesis-silver']);
const ALLOWED_CURRENCIES = new Set(['usd', 'eur']);
const UPSTREAM = 'https://api.coingecko.com/api/v3/coins';

export default async (_request, context) => {
  const { coin, currency } = context.params;
  if (!ALLOWED_COINS.has(coin) || !ALLOWED_CURRENCIES.has(currency)) {
    return Response.json({ error: 'unknown coin or currency' }, { status: 404 });
  }

  const upstreamUrl = `${UPSTREAM}/${coin}/market_chart?vs_currency=${currency}&days=365&interval=daily`;
  let upstreamResponse;
  try {
    const demoApiKey = process.env.COINGECKO_DEMO_API_KEY;
    upstreamResponse = await fetch(upstreamUrl, {
      headers: { accept: 'application/json', ...(demoApiKey && { 'x-cg-demo-api-key': demoApiKey }) },
    });
  } catch {
    return Response.json({ error: 'upstream not reachable' }, { status: 502, headers: { 'cache-control': 'no-store' } });
  }

  if (!upstreamResponse.ok) {
    // Errors are not cached, so the next request tries CoinGecko again.
    return Response.json(
      { error: `upstream HTTP ${upstreamResponse.status}` },
      { status: upstreamResponse.status, headers: { 'cache-control': 'no-store' } },
    );
  }

  return new Response(await upstreamResponse.text(), {
    headers: {
      'content-type': 'application/json',
      // Browsers keep their own 4-minute copy in localStorage (app.js).
      'cache-control': 'public, max-age=0, must-revalidate',
      // Shared CDN cache for all visitors: fresh for 4 minutes, after that served stale for up to
      // 1 hour while one background request refreshes it.
      'netlify-cdn-cache-control': 'public, durable, s-maxage=240, stale-while-revalidate=3600',
    },
  });
};

export const config = {
  path: '/api/coingecko/:coin/:currency',
};
