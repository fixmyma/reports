# FixMyMA Reports

A Node.js / TypeScript backend starter using Fastify.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3001/health` to check the server. Copy `.env.example` to `.env` to configure the port; this is optional.

## Checks

```sh
npm run check
npm test
```

## Report endpoint

`POST /api/reports` accepts JSON with `category` (`stop`, `street`, `waste`, or `other`), `location`, and `description`. Location requires 3–160 characters; description requires 10–2,000 characters. Leading and trailing whitespace is removed before checking minimum lengths.

`src/app.ts` registers routes; `src/server.ts` starts the server; `src/report.ts` handles input validation and receipt. Valid requests return HTTP 200 with `received: true` and the normalized report. Invalid requests return HTTP 400.

Reports are not stored and no emails are sent yet.

Vitest tests use Fastify's `inject()` without opening a network port. Use `npm run test:watch` during development. GitHub Actions runs type checks and tests on PRs and pushes to `main` using Node.js 24.
