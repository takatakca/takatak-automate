# TAKATAK — Blockers (owner decisions needed)

Updated 2026-12-06 20:55 by Taktak (exact state below). Read with `docs/TASK_QUEUE.md` and `docs/DECISIONS.md`. Step-by-step owner actions: `docs/OWNER_ACTIONS.md`.

| # | Blocker | Why it blocks | What unblocks it |
|---|---|---|---|
| B1 | No verified Coolify PostgreSQL resource or `DATABASE_URL` for this backend | Backend, migrations, `/ready`, workers cannot run; Render Postgres is no longer allowed | Matt (or an agent with Coolify access) creates/points to the Coolify PostgreSQL database and enters `DATABASE_URL` in the backend + 3 workers. No connection string is ever committed. |
| B2 | Repository slated for archive (Drive registry, TK-042 referenced) | No new feature work is planned here | Matt confirms archive, or reopens the repo for engineering |
| B3 | Site copy sells WordPress hosting / WordPress sites (`src/lib/pricing.ts`, `servicePages.ts`, `serviceIntent.ts`, `searchCatalog.ts`, `marketplacePackages.ts`, `translations/fr.ts`) | Owner rule "aucun WordPress" — unclear whether it covers only TAKATAK's own build stack (current reading, respected: nothing here runs on WordPress) or also the hosting products offered to clients | Matt decides: keep the WordPress hosting offer in the copy, or have it removed (catalogue/marketing change, not done without his yes) |
| B5 | Housekeeping: merged branches `taktak/postgres-coolify-only` and `claude/dreamy-hopper-owd13q` (0 commits ahead of `main`) still exist; Render `takatak-frontend` (free) answers 503 on `/healthz` | Branch deletion was refused in the agent session; the Render service duplicates the live Vercel frontend | Matt: delete the two branches in GitHub; decide whether to keep or suspend the Render free frontend (Vercel `takataksite.vercel.app` is the live one) |
| B4 | Render services (frontend live per 2026-10-16; backend/workers not created) | Applying the Blueprint creates paid services | Matt's explicit yes before any Render Blueprint apply (rule: no purchase) |

## Exact state — 2026-12-06 ~19:25 EST (Taktak)

| # | Agent-side work done | Still waiting on the owner |
|---|---|---|
| B1 | `render.yaml` has no Render database (PR #2, merged). CI has a **Database rule** job since PR #3 (merged f44c650b) (`scripts/check-db-rules.mjs`) that fails if a `databases:` block, a `fromDatabase` link, a MongoDB client dependency, a `MONGO_*` example variable or a non-PostgreSQL Prisma provider comes back. | Coolify PostgreSQL resource + `DATABASE_URL` entered in backend and the 3 workers. No Coolify access in this session; nothing deployed. |
| B2 | No open PR left (PR #4 merged a52e623c). Nothing blocks archiving on the agent side. Vercel keeps serving the last production build (a52e623c). | Archive the repo: GitHub → Settings → Archive this repository. |
| B3 | DONE: PR #4 merged (a52e623c). Verified live 2026-12-06 ~19:25 EST: `/hosting` and homepage on takataksite.vercel.app no longer mention WordPress. | — |
| B4 | Blueprint is ready without any paid database; no Render service created. | Explicit yes before any Render Blueprint apply (paid services). |
| B5 | Merged branches 0 commits ahead of `main`: `taktak/postgres-coolify-only`, `claude/dreamy-hopper-owd13q`, `taktak/db-rule-guard`, `taktak/no-wordpress-copy`. Deletion retried on owner order 2026-12-06 ~20:55 EST after re-checking each branch is 0 commits ahead: refused by the session's GitHub proxy (HTTP 403 on the REST ref delete and on `git push --delete`). Agent sessions here cannot delete branches. | Delete the four merged branches in GitHub (or grant the agent permission); keep or suspend the Render free frontend (503 on `/healthz` at 13:09). |

Not blocked and already verified 2026-12-05: CI on `main` green (frontend build, backend Prisma/TypeScript), Vercel status success, 0 open issues/PRs before this change. — Taktak
