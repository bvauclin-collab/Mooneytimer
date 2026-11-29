/* Aviation WX relay — Cloudflare Worker
 *
 * aviationweather.gov does not send CORS headers, so a web app on another
 * site (GitHub Pages, your phone's home screen) cannot read its data directly.
 * This Worker forwards ONLY requests for https://aviationweather.gov/api/data/*
 * and adds the CORS header the browser needs. Nothing else is proxied.
 *
 * Deploy: dash.cloudflare.com → Workers & Pages → Create → Worker →
 *         "Hello World" → Edit code → replace everything with this file → Deploy.
 * Then paste the worker URL (https://<name>.<you>.workers.dev) into the app's
 * Settings → Relay URL.
 */

const UPSTREAM = 'https://aviationweather.gov';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
};

export default {
  async fetch(request) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS });
    }
    if (request.method !== 'GET') {
      return new Response('Method not allowed', { status: 405, headers: CORS });
    }

    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/data/')) {
      return new Response('Aviation WX relay: only /api/data/* is forwarded.', {
        status: 404,
        headers: { ...CORS, 'Content-Type': 'text/plain' },
      });
    }

    const upstream = await fetch(UPSTREAM + url.pathname + url.search, {
      headers: { 'User-Agent': 'aviation-wx-relay', Accept: 'application/json' },
      // Let Cloudflare's edge hold each answer for a minute (METARs update slowly).
      cf: { cacheTtl: 60, cacheEverything: true },
    });

    const res = new Response(upstream.body, upstream);
    for (const [k, v] of Object.entries(CORS)) res.headers.set(k, v);
    res.headers.delete('Set-Cookie');
    return res;
  },
};
