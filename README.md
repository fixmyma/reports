# FixMyMA Reports

A Node.js / TypeScript backend starter using Fastify.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3001/health` to check the server. Copy `.env.example` to `.env` to configure the port; this is optional.

## Type check

```sh
npm run check
```

## Report endpoint

`POST /api/reports` accepts JSON with `category` (`stop`, `street`, `waste`, or `other`), `location`, and `description`. Location requires 3–160 characters; description requires 10–2,000 characters. Leading and trailing whitespace is removed before checking minimum lengths.

`src/server.ts` registers the route; `src/report.ts` contains its input type, schema, and handler. Valid requests return HTTP 200 with `received: true` and the normalized report. Invalid requests return HTTP 400.

Reports are not stored and no emails are sent yet.
