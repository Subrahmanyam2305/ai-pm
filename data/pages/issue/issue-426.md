---
title: >-
  doctor: pgvector + jsonb_integrity emit false-positive warnings on PGLite
  installs
type: issue
slug: issue-426
createdAt: '2026-04-25T18:54:26Z'
number: 426
state: closed
labels: []
author: madiABPx3
assignees: []
comments: 1
created_at: '2026-04-25T18:54:26Z'
closed_at: '2026-04-25T19:11:55Z'
url: 'https://github.com/garrytan/gbrain/issues/426'
---
# doctor: pgvector + jsonb_integrity emit false-positive warnings on PGLite installs

**State**: closed | **Labels**: none
**Author**: madiABPx3 | **Comments**: 1

## Summary

On PGLite-backed installs (single-process, no separate Postgres server), `gbrain doctor --json` emits `warn` status for `pgvector` and `jsonb_integrity` checks even when both are healthy. Direct PGLite probes confirm: pgvector extension is registered (`SELECT extname FROM pg_extension WHERE extname = 'vector'` returns the row), and zero JSONB columns are double-encoded.

The wrapper documented in our internal Zo deployment ([`gbrain_health_truth.py`](https://example.local/zo/abp/projects/gbrain/scripts/gbrain_health_truth.py)) re-checks both via a direct PGLite probe (`gbrain_direct_probe.ts`) and reclassifies the doctor warnings as `doctor_false_positive_pglite_singleton`. Live state on our install: `actionable_warnings: []` once the wrapper adjudicates.

## Repro

Install on PGLite (`gbrain init` against the embedded engine, no `database_url` pointing at Postgres). Then:

```bash
gbrain --version    # 0.20.4 in our case
gbrain doctor --json | jq '.checks[] | select(.name == "pgvector" or .name == "jsonb_integrity")'
```

Expected: both ok.
Actual: both warn with the same not-found / double-encoded narratives, while a direct PGLite probe shows them clean.

A minimal direct probe (TypeScript) that proves they're clean:

```typescript
// gbrain_direct_probe.ts (excerpt)
import { PGlite } from '@electric-sql/pglite';
const db = new PGlite('/root/.gbrain/brain.pglite');
const ext = await db.query<{ extname: string }>(
  \"SELECT extname FROM pg_extension WHERE extname = 'vector'\"
);
console.log('pgvector_visible =', ext.rows.length > 0);

for (const [table, col] of [
  ['pages', 'frontmatter_json'],
  ['chunks', 'metadata_json'],
  // ...
]) {
  const r = await db.query<{ n: number }>(
    \`SELECT count(*)::int AS n FROM \${table} WHERE jsonb_typeof(\${col}) = 'string'\`
  );
  console.log(table, col, 'double_encoded =', r.rows[0].n);
}
```

## Hypothesis

Looking at `src/commands/doctor.ts` (v0.20.4):

- The pgvector check at lines 300-312 calls `db.getConnection()` then runs a tagged-template query. On PGLite, this routes through a Postgres-shaped abstraction that doesn't see PGLite's extension table the same way the direct PGLite client does.
- The jsonb_integrity check at lines 572-610 has the same shape — `getConnection()` then a tagged-template.

Suggested fix path: gate both checks on `engine.kind === 'pglite'` (the doctor already does this at lines 370, 672, 761 for other PGLite-specific paths) and fall through to a direct PGLite query for the extension lookup and the JSONB scan.

Concretely, something like:

```typescript
const engine = await getEngine();
if (engine.kind === 'pglite') {
  // Direct PGLite probe path
  const pglite = await getPGLiteInstance();
  const ext = await pglite.query(
    \"SELECT extname FROM pg_extension WHERE extname = 'vector'\"
  );
  // ...
} else {
  // Existing Postgres path
}
```

## Why I'm filing this as an issue rather than a PR

The fix is small in spirit but I want to be careful about:
- The exact engine-kind detection pattern that fits gbrain's existing conventions (you already have one for PGLite branches at lines 370/672/761).
- Whether the right primitive is a new helper in `core/db.ts` or an inline branch in the doctor.
- Test coverage — `test/doctor.test.ts` and `test/doctor-fix.test.ts` will need PGLite-specific assertions.

If a contributor takes this on, I'm happy to test against our live install (gbrain 0.20.4 on a real Zo workspace with ~190 pages), provide direct-probe reference code, and validate the fix passes our adjudication wrapper while remaining green on Postgres. Pairs naturally with #381 (recently merged) since the engine abstraction is the relevant axis.

## Workaround

Until this lands, PGLite users can run the direct-probe wrapper pattern. We've documented ours at `ABP/projects/workspace-mgmt/adr/ADR-030-doctor-adjudication-contract.md` (in our internal monorepo) — happy to share the reference implementation if it's useful as a starting point.

Authored as part of WGOV-161 finishing-plan ADR-030 (doctor adjudication contract). Live-tested on Zo Computer with gbrain 0.20.4.
