# TAKATAK — Owner actions (Matt), ready to execute

Prepared 2026-12-06 by Taktak. Each item below needs Matt (access, money or a decision). Everything an agent can prepare is already done; see `docs/BLOCKERS.md` for the state.

## B1 — Coolify PostgreSQL and `DATABASE_URL`

Rule: PostgreSQL on Coolify only. No Render database, no MongoDB (enforced in CI since PR #3, merged).

1. In Coolify: **+ New → Database → PostgreSQL 16** (or reuse an existing TAKATAK PostgreSQL). Name it e.g. `takatak-automate-db`. Database `takatak`, a dedicated user, a generated password.
2. Turn on **scheduled backups** for that database (needed for rollback, see `backend/DEPLOYMENT.md`).
3. Copy the connection string. Use the **public** URL (with SSL) if the backend runs outside Coolify (Render), the **internal** URL only if the backend also runs inside Coolify. Format: `postgresql://USER:PASSWORD@HOST:PORT/takatak?sslmode=require`.
4. Paste it as `DATABASE_URL` in: backend web service, payout worker, notification worker, AI-intake worker. Never in Git, never in a chat or note.
5. First deploy runs `npx prisma migrate deploy` (in the backend build command). Then, once: `npm run prisma:seed` from the backend shell.
6. Check: `GET https://<backend-host>/ready` must answer `{"ok":true,"db":"ok"}` (HTTP 200). `GET /health` must answer 200.
7. Tell Taktak the backend URL (not the password): Taktak verifies `/health` and `/ready` live and records the result. The frontend then needs `RENDER_API_BASE_URL` set to that backend URL in Vercel (the API proxy fails closed until it is set).

## B4 — Render paid services: what the Blueprint would create

Applying the root `render.yaml` (Render → New → Blueprint) creates these services. No database is created (PR #2).

| Service | Type | Plan in `render.yaml` |
|---|---|---|
| `takatak-frontend` | web | `starter` (paid) |
| `takatak-backend` | web | `starter` (paid) |
| `takatak-payout-worker` | worker | not set → Render default worker plan (workers are paid) |
| `takatak-notification-worker` | worker | not set → Render default worker plan |
| `takatak-ai-intake-worker` | worker | not set → Render default worker plan |

Check the monthly total that Render shows on the Blueprint screen before confirming. The frontend is already live on Vercel (`takataksite.vercel.app`), so `takatak-frontend` on Render is optional: it can be removed from the Blueprint to avoid paying twice. Decision needed: **yes / no / yes without the Render frontend**. Alternative that stays within the database rule: run backend and workers on Coolify instead of Render (decision for Matt; would need a Coolify app setup, not prepared here).

## B2 — Archive (TK-042)

PRs #2, #3 and #4 are merged and no PR is open, so archiving can happen now: GitHub → Settings → **Archive this repository**. Vercel keeps serving the last production build.

## B5 — Housekeeping

- Delete merged branches `taktak/postgres-coolify-only`, `claude/dreamy-hopper-owd13q`, `taktak/db-rule-guard`, `taktak/no-wordpress-copy` (0 commits ahead of `main`): GitHub → Branches → delete.
- Render free `takatak-frontend` answers 503 on `/healthz`: keep or suspend.

— Taktak
