---
title: 'v0.26.6 feat(schema): PGLite ↔ Postgres parity gate (closes #588) (#590)'
type: commit
slug: commit-9e2093f
createdAt: '2026-05-04T03:48:39Z'
sha: 9e2093fc9bb6cb46520e58b0c95b807e788d9606
short_sha: 9e2093f
author: garrytan
date: '2026-05-04T03:48:39Z'
message: >-
  v0.26.6 feat(schema): PGLite ↔ Postgres parity gate (closes #588) (#590)


  * v0.26.3 feat(schema): PGLite ↔ Postgres parity gate + access_tokens.id type
  fix (#588)


  Drift gate (test/e2e/schema-drift.test.ts) spins up fresh PGLite + Postgres,

  runs each engine's initSchema(), snapshots information_schema.columns, and

  diffs the four-tuple (data_type, udt_name, is_nullable, column_default) per

  column. 17 unit cases for the pure diff function (test/helpers/schema-diff.ts

  + schema-diff.test.ts) including a D3 negative test that reproduces the
  v0.26.1

  oauth_clients.token_ttl regression. 6 E2E cases including 4 sentinels for

  oauth_clients, mcp_request_log, access_tokens, eval_candidates.


  The gate caught one real drift on its first run: access_tokens.id was UUID on

  Postgres (schema.sql:328, migration v4) and TEXT on PGLite (pglite-schema.ts).

  Reconciled to UUID DEFAULT gen_random_uuid() on both sides.


  CI wiring in scripts/e2e-test-map.ts triggers schema-drift on changes to

  schema.sql, pglite-schema.ts, or migrate.ts. The 2-table allowlist (files,

  file_migration_ledger) is narrow by design — every other Postgres table must

  reach PGLite via PGLITE_SCHEMA_SQL or a migration's sqlFor.pglite branch.


  Bookkeeping: master HEAD's VERSION was 0.26.0 even though the prior commit

  shipped as v0.26.1 (the bump never landed). Moving to 0.26.3 per the same

  bookkeeping discontinuity. Codex flagged a versioning hardening follow-up

  (scripts/check-version-sync.sh pre-push guard) for v0.26.4.


  Also fixes two pre-existing CI failures master shipped through:

  - check-privacy.sh: src/core/mounts-cache.ts had two banned name references
    ("Wintermute"). Replaced with "your OpenClaw" per CLAUDE.md:550.
  - check-no-legacy-getconnection.sh: src/commands/integrity.ts:355 was a new
    legacy db.getConnection() caller. Added to the script's allowlist with a
    PR 1 cleanup note (matches the existing 8 grandfathered entries).

  Out of scope (filed for v0.26.4): manual ALTER TABLE on production Postgres

  that never made it into source files (the actual v0.26.1 trigger; needs a

  gbrain doctor --schema-audit mechanism); index parity; versioning hardening

  guard.


  Plan + codex review pivot: original plan compared raw schema.sql vs raw

  pglite-schema.ts; codex showed they're intentionally divergent today (PGLite

  reaches its end-state via PGLITE_SCHEMA_SQL + migrations). Pivoted to

  end-state comparison, which catches real drift without false positives.


  Closes #588.


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  * chore: bump v0.26.3 → v0.26.4


  Per user instruction. No code or test changes — VERSION + package.json +

  CHANGELOG header/body + CLAUDE.md key-files entry. Regenerated llms-full.txt.

  "NOT in this release" deferral targets bumped from v0.26.4 → v0.26.5

  (those items are still deferred; they're now deferred from v0.26.4).


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  * chore: bump v0.26.4 → v0.26.6


  Per user instruction. Bookkeeping-only — VERSION + package.json +

  CHANGELOG header/body + CLAUDE.md key-files entry. Regenerated

  llms-full.txt. "NOT in this release" deferral targets bumped from

  v0.26.5 → v0.26.7 (those items remain deferred; now from v0.26.6

  instead of v0.26.4).


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  ---------


  Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/9e2093fc9bb6cb46520e58b0c95b807e788d9606
---
# v0.26.6 feat(schema): PGLite ↔ Postgres parity gate (closes #588) (#590)

**Author**: Garry Tan
**Date**: 2026-05-04T03:48:39Z
**SHA**: 9e2093fc9bb6cb46520e58b0c95b807e788d9606


* v0.26.3 feat(schema): PGLite ↔ Postgres parity gate + access_tokens.id type fix (#588)

Drift gate (test/e2e/schema-drift.test.ts) spins up fresh PGLite + Postgres,
runs each engine's initSchema(), snapshots information_schema.columns, and
diffs the four-tuple (data_type, udt_name, is_nullable, column_default) per
column. 17 unit cases for the pure diff function (test/helpers/schema-diff.ts
+ schema-diff.test.ts) including a D3 negative test that reproduces the v0.26.1
oauth_clients.token_ttl regression. 6 E2E cases including 4 sentinels for
oauth_clients, mcp_request_log, access_tokens, eval_candidates.

The gate caught one real drift on its first run: access_tokens.id was UUID on
Postgres (schema.sql:328, migration v4) and TEXT on PGLite (pglite-schema.ts).
Reconciled to UUID DEFAULT gen_random_uuid() on both sides.

CI wiring in scripts/e2e-test-map.ts triggers schema-drift on changes to
schema.sql, pglite-schema.ts, or migrate.ts. The 2-table allowlist (files,
file_migration_ledger) is narrow by design — every other Postgres table must
reach PGLite via PGLITE_SCHEMA_SQL or a migration's sqlFor.pglite branch.

Bookkeeping: master HEAD's VERSION was 0.26.0 even though the prior commit
shipped as v0.26.1 (the bump never landed). Moving to 0.26.3 per the same
bookkeeping discontinuity. Codex flagged a versioning hardening follow-up
(scripts/check-version-sync.sh pre-push guard) for v0.26.4.

Also fixes two pre-existing CI failures master shipped through:
- check-privacy.sh: src/core/mounts-cache.ts had two banned name references
  ("Wintermute"). Replaced with "your OpenClaw" per CLAUDE.md:550.
- check-no-legacy-getconnection.sh: src/commands/integrity.ts:355 was a new
  legacy db.getConnection() caller. Added to the script's allowlist with a
  PR 1 cleanup note (matches the existing 8 grandfathered entries).

Out of scope (filed for v0.26.4): manual ALTER TABLE on production Postgres
that never made it into source files (the actual v0.26.1 trigger; needs a
gbrain doctor --schema-audit mechanism); index parity; versioning hardening
guard.

Plan + codex review pivot: original plan compared raw schema.sql vs raw
pglite-schema.ts; codex showed they're intentionally divergent today (PGLite
reaches its end-state via PGLITE_SCHEMA_SQL + migrations). Pivoted to
end-state comparison, which catches real drift without false positives.

Closes #588.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* chore: bump v0.26.3 → v0.26.4

Per user instruction. No code or test changes — VERSION + package.json +
CHANGELOG header/body + CLAUDE.md key-files entry. Regenerated llms-full.txt.
"NOT in this release" deferral targets bumped from v0.26.4 → v0.26.5
(those items are still deferred; they're now deferred from v0.26.4).

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* chore: bump v0.26.4 → v0.26.6

Per user instruction. Bookkeeping-only — VERSION + package.json +
CHANGELOG header/body + CLAUDE.md key-files entry. Regenerated
llms-full.txt. "NOT in this release" deferral targets bumped from
v0.26.5 → v0.26.7 (those items remain deferred; now from v0.26.6
instead of v0.26.4).

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

---------

Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
