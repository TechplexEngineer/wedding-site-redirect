# Wedding site redirect

A Cloudflare Worker that redirects every request to
https://www.zola.com/wedding/doyleyoutakeblake with a temporary HTTP 307 response.
Incoming paths are appended to the wedding URL and query strings are preserved.
For example, `/rsvp` redirects to
`https://www.zola.com/wedding/doyleyoutakeblake/rsvp`, and
`/rsvp?guest=123` keeps the `?guest=123` query string.

Requires npm and a Node.js version supported by the Cloudflare CLI:
22.23+, 24.22+, or 26.12+ within those major versions.

## Local development

```sh
npm install
npm run dev
```

Open the local address printed by the development server, or inspect the redirect
without following it:

```sh
curl -I http://localhost:5173/
```

## Checks

```sh
npm run typecheck
npm run build
```

## Deploy

Sign in to your Cloudflare account, then deploy:

```sh
npx cf auth login
npm run deploy
```

Cloudflare prints the deployed Worker URL. To use your own domain, add a Custom
Domain to this Worker under **Settings → Domains & Routes** in the Cloudflare
dashboard.

The destination is set in `src/index.ts`. The 307 status preserves the request
method when redirecting.
