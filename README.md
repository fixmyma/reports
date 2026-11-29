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

Only the health endpoint is implemented. Add your `POST /api/reports` route in `src/server.ts` before `app.listen`. Report handling and email delivery are not implemented yet.
