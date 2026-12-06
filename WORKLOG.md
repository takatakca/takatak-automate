# Work log

- 2026-12-06 | Taktak | taktak/db-rule-guard → PR #3 | PR #3 | ~16:15 EST: main still 04679c61, #3/#4 open + clean, not merged (Matt's approval pending). Added docs/OWNER_ACTIONS.md: exact Coolify PostgreSQL steps for B1 (DATABASE_URL in backend + 3 workers, migrate, seed, /ready check), inventory of what the Render Blueprint would create for B4 (5 paid services, no DB), B2 order (merge #3/#4 then archive), B5 housekeeping | Matt: B1, B4 decision, merge #3/#4, then B2 — signé : Taktak
- 2026-12-06 | Taktak | taktak/db-rule-guard → PR #3 | PR #3 | Re-check vs main 04679c61 (~14:30 EST): both branches 0 ahead, 0 PRs/issues, CI + Production deploy green, 0 secrets → nothing to PR from old branches. New: CI job 'Database rule' (scripts/check-db-rules.mjs) enforcing PostgreSQL-on-Coolify-only / no MongoDB; docs/BLOCKERS.md exact state B1–B5 | Matt: review/merge PR; B1–B5 owner decisions — signé : Taktak
- 2026-12-06 | Taktak | main → no PR (nothing to open) | done | github_taktak re-check ~14:05 EST: head main 8889ee27 (list_commits); both existing branches 0 ahead of main (taktak/postgres-coolify-only behind 2, claude/dreamy-hopper-owd13q behind 6) so no PR possible; 0 open PRs; WORKLOG/PROJECT_STATUS/BLOCKERS/DECISIONS/render.yaml re-read on ref=main, raw text, identical to local; 0 secrets in diff 0719329..8889ee27; CI 8889ee27 green; Production deployment 8889ee27 success; takataksite.vercel.app 200. No new code | Matt: docs/BLOCKERS.md B1–B5 — signé : Taktak
- 2026-12-06 | Taktak | main → docs only | done / blocked: owner decisions | Finalisation check, verified live 2026-12-06 ~13:09 EST: main 40d16aa6 (PR #2 merged), 0 open PRs/issues, CI green (frontend build, backend Prisma/TS), GitHub Production deployment 40d16aa6 success; https://takataksite.vercel.app 200 serving this repo; takatak.ca 200 but served by another (Next.js) codebase, not this repo; https://takatak-frontend.onrender.com/healthz 503 twice (free instance stuck waking). Merged branches taktak/postgres-coolify-only and claude/dreamy-hopper-owd13q are 0 ahead of main; deletion refused in this session (left for Matt). Notes: docs/PROJECT_STATUS.md + docs/BLOCKERS.md | Matt: B1–B5 in docs/BLOCKERS.md (Coolify DATABASE_URL, archive yes/no, WordPress copy, paid Render services, branch cleanup/Render free service) — signé : Taktak
- 2026-12-05 | Taktak | taktak/postgres-coolify-only → PR #2 | done (merged 40d16aa6, 2026-12-06 13:15 UTC) | render.yaml no longer provisions a paid Render Postgres; DATABASE_URL from Coolify PostgreSQL only (owner rule); docs aligned; docs/BLOCKERS.md (Coolify DB, archive, WordPress copy, paid Render services) | Matt: review/merge PR; provide Coolify DATABASE_URL or confirm archive — signé : Taktak
- 2026-12-05 | Taktak | main → documentation only | verified / archive-ready | Read-only state audit: HEAD 86fe6bd7509e00eeef580d3b7517c6662246ac7a (2026-12-04 23:53:58 UTC), PR #1 merged, 0 open PRs, 0 open issues; GitHub Actions TAKATAK CI completed success and Vercel status success. Drive registry identifies maintenance as merged and repository as slated for archive (TK-042 referenced in prior registry context, but no separate TK-042 Drive record was found). Historical handoff/status documents from 2026-10-14/16 still record backend/PostgreSQL, production integrations and public endpoint verification as incomplete; current CI does not prove production readiness. No code, deployment, service, credential, Stripe key, DNS or external communication changed. Next: owner/archive process only; no engineering work. — signé : Taktak

Newest first, one line per piece of work. Rule: `AGENTS.md` › Work log rule.
Format: `YYYY-MM-DD | agent | branch → PR | status | what | next step`

- 2026-12-01 | Claude (cloud session dreamy-hopper) | claude/dreamy-hopper-owd13q → PR #1 | PR #1 | Homepage: fewer repeated sections, new TAKATAK ecosystem block (Workspace, QMAPS, FLEXS, Social, Ads, AI; AHM Verdun as live network site), colour and motion layer recoloured to BRAND.md blues/cyan (no green/magenta brand colour), main merged in; build passes; TAKATAK skills batch 1 in docs/taktak-skills | owner: open a PR or not (repo slated for archive per TK-042); site-wide primary now brand blue (green kept for status only)

- 2026-10-16 | GPT-6 | main → direct commit | documented | Updated mandatory handoff/status/queue/deployment evidence for Render live prior SHA, new security commits and pending latest CI | Verify CI on main and Render latest SHA; close remaining backend integration gaps

- 2026-10-16 | GPT-6 | main → direct commit | done | Restrict mediator-only freelancer messages server-side; remove risky duplicate admin project assignment and demo route aliases | Harden freelancer transition states and add CI regression tests

- 2026-10-14 | GPT-6 | main → direct commit | documented | Confirmed successful CI Node SSR and backend for 098cc176 (run 38624516272); identified Render deploy stuck after successful build with no public server | Restore real Render deploy/instance and validate public /healthz + homepage before DNS/backend rollout

- 2026-10-14 | GPT-6 | main → direct commit | done | Fix actual Node SSR HTTP 500 caused by removed TanStack Start .inputValidator API (migrated 4 functions to .validator); remove remaining legacy backend calls | Rerun CI homepage smoke, inspect Render publication, fix any new runtime errors

- 2026-10-14 | GPT-6 | main → direct commit | done | Extend CI from mere build artifacts to live Node /healthz and SSR homepage requests | Fix actual runtime failure if smoke job red; confirm Render has a live deployment

- 2026-10-14 | GPT-6 | main → direct commit | done | Use CI-proven deterministic backend npm ci --include=dev for Render API/workers, document database safeguards | Verify latest CI, provision secure production DB only with owner-backed configuration

- 2026-10-14 | GPT-6 | main → direct commit | done | Reserve Upmind idempotency before side effects; protect refunded orders from replayed paid sessions | Verify GitHub CI and add webhook transaction tests

- 2026-10-14 | GPT-6 | main → direct commit | done | Make webhook redelivery retryable after processing failure, avoid marking unknown orders handled, reject stale payment downgrades | Add webhook atomic transaction and replay tests before real payment volume

- 2026-10-14 | GPT-6 | main → direct commit | done | Close portal launch URL entitlement bypass and stop falsely reporting unpersisted domain/hosting requests as received | Verify CI, backend readiness and proper translated UX messaging

- 2026-10-14 | GPT-6 | main → direct commit | done | Fail closed when frontend API endpoint is absent; never send TAKATAK bearer credentials to legacy Render backend | Set RENDER_API_BASE_URL only after new backend is deployed and verified

- 2026-10-14 | GPT-6 | main → direct commit | done | Add CI, adapt Node SSR to Nitro .output, require active portal entitlement, protect admin delivery/revision/dispute/grace states | Inspect CI and Render runtime; fix any further build/start issue

- 2026-10-14 | GPT-6 | main → direct commit | done | Render frontend created; corrected production npm install omitting build plugins; added five mandatory handoff docs | Check Render auto-deploy result, fix next build/runtime failure, provision secure backend only with production credentials

- 2026-10-14 | GPT-6 | main → direct commit | done | Correct Vite 7 vs TanStack Start Vite 8 peer dependency reported by actual Render build | Validate next Render build and address remaining runtime failures

- 2026-10-14 | GPT-6 | main → direct commit | done | Stop synthetic payouts from being marked released without processor confirmation | Implement provider-confirmed transfer and audit trail before live payouts
- 2026-10-14 | GPT-6 | main → direct commit | done | Guard client delivery approval and disputes, match AI intake to owned service, reject fake upload URLs | Implement real object storage and production flow validation
- 2026-10-14 | GPT-6 | main → direct commit | done | Worker-safe optional portal signing, Stripe config guard and checkout metadata, frontend liveness, documented deployment requirements | Confirm production Render linkage and health readiness
- 2026-10-14 | GPT-6 | main → direct commit | done | Backend catalog price authority, signed-only webhooks, payment settlement verification, safe env flags/static serving, explicit Render auto-deploy | Confirm Render workspace/service bindings and execute production smoke checks before real payments
- 2026-10-08 | claude (owner setup) | default branch | done | Added the work log rule, this log and the stop reminder | every agent follows AGENTS.md › Work log rule
