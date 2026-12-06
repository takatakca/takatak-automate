# TAKATAK — Blockers (owner decisions needed)

Updated 2026-12-06 by Taktak (B1–B5 open; exact state below). Read with `docs/TASK_QUEUE.md` and `docs/DECISIONS.md`. Step-by-step owner actions: `docs/OWNER_ACTIONS.md`.

| # | Blocker | Why it blocks | What unblocks it |
|---|---|---|---|
| B1 | No verified Coolify PostgreSQL resource or `DATABASE_URL` for this backend | Backend, migrations, `/ready`, workers cannot run; Render Postgres is no longer allowed | Matt (or an agent with Coolify access) creates/points to the Coolify PostgreSQL database and enters `DATABASE_URL` in the backend + 3 workers. No connection string is ever committed. |
| B2 | Repository slated for archive (Drive registry, TK-042 referenced) | No new feature work is planned here | Matt confirms archive, or reopens the repo for engineering |
| B3 | Site copy sells WordPress hosting / WordPress sites (`src/lib/pricing.ts`, `servicePages.ts`, `serviceIntent.ts`, `searchCatalog.ts`, `marketplacePackages.ts`, `translations/fr.ts`) | Owner rule "aucun WordPress" — unclear whether it covers only TAKATAK's own build stack (current reading, respected: nothing here runs on WordPress) or also the hosting products offered to clients | Matt decides: keep the WordPress hosting offer in the copy, or have it removed (catalogue/marketing change, not done without his yes) |
| B5 | Housekeeping: merged branches `taktak/postgres-coolify-only` and `claude/dreamy-hopper-owd13q` (0 commits ahead of `main`) still exist; Render `takatak-frontend` (free) answers 503 on `/healthz` | Branch deletion was refused in the agent session; the Render service duplicates the live Vercel frontend | Matt: delete the two branches in GitHub; decide whether to keep or suspend the Render free frontend (Vercel `takataksite.vercel.app` is the live one) |
| B4 | Render services (frontend live per 2026-10-16; backend/workers not created) | Applying the Blueprint creates paid services | Matt's explicit yes before any Render Blueprint apply (rule: no purchase) |

## Exact state — 2026-12-06 ~14:35 EST (Taktak)

| # | Agent-side work done | Still waiting on the owner |
|---|---|---|
| B1 | `render.yaml` has no Render database (PR #2, merged). CI now has a **Database rule** job (`scripts/check-db-rules.mjs`) that fails if a `databases:` block, a `fromDatabase` link, a MongoDB client dependency, a `MONGO_*` example variable or a non-PostgreSQL Prisma provider comes back. | Coolify PostgreSQL resource + `DATABASE_URL` entered in backend and the 3 workers. No Coolify access in this session; nothing deployed. |
| B2 | Nothing more an agent can do. | Archive yes/no (TK-042). |
| B3 | Inventory of WordPress mentions kept above; no copy changed. | Keep or remove the WordPress hosting offer in the site copy. |
| B4 | Blueprint is ready without any paid database; no Render service created. | Explicit yes before any Render Blueprint apply (paid services). |
| B5 | Re-verified: both merged branches are 0 commits ahead of `main` (`taktak/postgres-coolify-only` behind 3, `claude/dreamy-hopper-owd13q` behind 7). Deletion was refused in the agent session on 2026-12-06 and was not retried. | Delete the two branches in GitHub (or grant the agent permission); keep or suspend the Render free frontend (503 on `/healthz` at 13:09). |

Not blocked and already verified 2026-12-05: CI on `main` green (frontend build, backend Prisma/TypeScript), Vercel status success, 0 open issues/PRs before this change. — Taktak
