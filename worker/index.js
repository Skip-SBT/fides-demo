// Serves the visit counter (Umami) from this site's own address, so the
// tracking script and its data requests are first-party:
//   GET  /m/lib.js    -> Umami's tracker script
//   POST /m/api/send  -> Umami's collection endpoint
// Everything else is answered from the static files in dist/.

const SCRIPT_URL = 'https://cloud.umami.is/script.js';
const SEND_URL = 'https://gateway.umami.is/api/send';
const MAX_BODY_BYTES = 16 * 1024;

export default {
    async fetch(request, env) {
        const {pathname} = new URL(request.url);

        if (pathname === '/m/lib.js' && request.method === 'GET') {
            const upstream = await fetch(SCRIPT_URL);
            return new Response(upstream.body, {
                status: upstream.status,
                headers: {
                    'Content-Type': 'application/javascript; charset=utf-8',
                    'Cache-Control': 'public, max-age=3600',
                },
            });
        }

        if (pathname === '/m/api/send' && request.method === 'POST') {
            const body = await request.text();
            if (body.length > MAX_BODY_BYTES) {
                return new Response('Payload too large', {status: 413});
            }
            // Umami tells visits apart by IP address and browser, so both are passed on.
            const upstream = await fetch(SEND_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'User-Agent': request.headers.get('User-Agent') ?? '',
                    'X-Forwarded-For': request.headers.get('CF-Connecting-IP') ?? '',
                },
                body,
            });
            return new Response(upstream.body, {
                status: upstream.status,
                headers: {'Content-Type': upstream.headers.get('Content-Type') ?? 'application/json'},
            });
        }

        if (pathname.startsWith('/m/')) {
            return new Response('Not found', {status: 404});
        }

        return env.ASSETS.fetch(request);
    },
};
