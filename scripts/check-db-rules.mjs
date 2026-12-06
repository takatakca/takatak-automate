#!/usr/bin/env node
// TAKATAK database rule guard (owner rule 2026-12-05, docs/DECISIONS.md):
//   PostgreSQL on Coolify ONLY. No Render-managed database. MongoDB forbidden.
// Fails CI if the repository drifts from that rule. No network, no dependencies.
// — Taktak
import { readFileSync, existsSync } from "node:fs";

const errors = [];
const read = (p) => (existsSync(p) ? readFileSync(p, "utf8") : null);

// 1. Render Blueprint must never provision a database.
const render = read("render.yaml");
if (render === null) {
  errors.push("render.yaml is missing");
} else {
  const lines = render.split("\n").filter((l) => !l.trim().startsWith("#"));
  if (lines.some((l) => /^databases\s*:/.test(l))) errors.push("render.yaml declares a `databases:` block (Render Postgres is forbidden; use Coolify PostgreSQL)");
  if (lines.some((l) => /fromDatabase\s*:/.test(l))) errors.push("render.yaml links DATABASE_URL with `fromDatabase` (must be `sync: false`, filled from Coolify)");
  if (lines.some((l) => /MONGO/i.test(l))) errors.push("render.yaml references MongoDB");
}

// 2. Prisma datasource must be PostgreSQL.
const schema = read("backend/prisma/schema.prisma");
if (schema === null) {
  errors.push("backend/prisma/schema.prisma is missing");
} else {
  const ds = schema.match(/datasource\s+\w+\s*\{[^}]*\}/);
  if (!ds || !/provider\s*=\s*"postgresql"/.test(ds[0])) errors.push("Prisma datasource provider is not \"postgresql\"");
}

// 3. No direct MongoDB client dependency (transitive OpenTelemetry instrumentation is not a client).
for (const p of ["package.json", "backend/package.json"]) {
  const raw = read(p);
  if (raw === null) continue;
  const pkg = JSON.parse(raw);
  const deps = { ...pkg.dependencies, ...pkg.devDependencies, ...pkg.optionalDependencies };
  for (const name of Object.keys(deps)) {
    if (/^(mongodb|mongoose|mongoist|monk|@typegoose\/typegoose)$/.test(name)) errors.push(`${p} depends on MongoDB client "${name}"`);
  }
}

// 4. Example env files must not ask for a Mongo URI.
for (const p of [".env.example", "backend/.env.example"]) {
  const raw = read(p);
  if (raw && /^\s*MONGO[A-Z_]*\s*=/m.test(raw)) errors.push(`${p} defines a MONGO_* variable`);
}

if (errors.length) {
  console.error("Database rule violated (PostgreSQL on Coolify only, MongoDB forbidden):");
  for (const e of errors) console.error(" - " + e);
  process.exit(1);
}
console.log("Database rule OK: no Render database, Prisma on PostgreSQL, no MongoDB client.");
