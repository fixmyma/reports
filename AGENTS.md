# Agent instructions

These instructions apply to this repository. Explicit instructions for the current task take precedence. Read this file and affected files before editing.

## Project

- FixMyMA Reports receives damage reports from the web frontend. Use Node.js 24, TypeScript, Fastify, Nodemailer, and npm.
- `GET /health` checks availability. `POST /api/reports` validates category, location, and description and acknowledges receipt. Reports are not currently stored or emailed.
- Keep the API contract aligned with `fixmyma/web`. Do not claim storage, queuing, or delivery when only acknowledging receipt.
- Use English for code comments, documentation, commits, and PRs. Keep documentation short and accurate.

## Git and review

- Check `git status` and the current branch before each task. Preserve unrelated local changes.
- **Create a task branch before editing any file**, including documentation and configuration. Run `git fetch origin`, then `git switch --no-track -c <branch> origin/main`.
- Use descriptive names with `feat/`, `fix/`, `test/`, `docs/`, `refactor/`, or `chore/`. Keep related follow-ups on the same task branch; do not reuse merged branches.
- Never edit, commit, or push directly on `main`. Do not force-push, reset destructively, or bypass rules without an explicit request.
- **Present changes for review and commit only after explicit approval.** Use small, coherent Conventional Commits with English imperative descriptions, such as `feat: validate report submissions` or `docs: add backend instructions`.
- Stage only approved changes. Keep dependencies and their lockfile together.
- Commit approval does not authorize pushes, PRs, or merges. Merge only when explicitly requested and relevant checks pass. Retain branches unless deletion is requested.
- Set tracking on the first push with `git push -u origin <branch>`.
- Verify that author and committer use the contributor's intended identity. Never adopt another person's identity or publish personal account settings.

## Implementation

- `src/server.ts` configures Fastify, registers routes, and starts the server. `src/report.ts` holds report types, validation, and the handler.
- Use TypeScript and the existing NodeNext module configuration. Relative imports use `.js` extensions for the emitted JavaScript.
- Treat request data as untrusted. Validate it at runtime; TypeScript types alone do not validate HTTP requests.
- Add storage, SMTP delivery, or dependencies only within the requested scope. Never send real test emails without explicit authorization.
- Keep SMTP credentials and recipient configuration on the server. Never let callers choose arbitrary recipients.
- Ignore `node_modules`, local environment files, and generated output. Use placeholders in `.env.example`; never commit credentials or private data.
- Update the README when commands, endpoints, or behavior change.

## Checks and handoff

- Before code commits, run `npm run check`, `git diff --check`, and focused HTTP checks for changed behavior and relevant failures. Include the health endpoint when changing server setup.
- For documentation-only commits, review the diff and run `git diff --check`; do not rerun unchanged checks unnecessarily.
- There is currently no automated test suite; the generated `npm test` script is a placeholder. Do not report it as passing or add tests merely to increase coverage.
- When adding tests, use TypeScript and only necessary cases. Every `test` or `it` description must begin with `should`. Avoid tests that repeat implementation, trivial calculations, or their own mocks.
- Keep PR descriptions brief: goal, main changes, and actual validation. Mention relevant gaps without long file lists or test logs.
- At handoff, state the branch, changes, checks, and any commit or PR links. Distinguish local changes, commits, pushes, and merges.
