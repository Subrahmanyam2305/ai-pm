---
title: >-
  v0.31.0 feat: hot memory — facts hook + recall CLI + MCP _meta + consolidate
  phase (#785)
type: commit
slug: commit-89ae720
createdAt: '2026-05-09T23:57:47Z'
sha: 89ae720959900d617b2fac9adbdb7b78321dd7a1
short_sha: 89ae720
author: garrytan
date: '2026-05-09T23:57:47Z'
message: "v0.31.0 feat: hot memory — facts hook + recall CLI + MCP _meta + consolidate phase (#785)\n\n* v0.31 feat(migrate): facts hot memory schema (migration v40)\n\nPhase 1 of v0.31 hot-memory.\n\n- New facts table with source_id (TEXT FK to sources, per-source isolation),\n  kind CHECK (event/preference/commitment/belief/fact), visibility CHECK\n  (private/world for takes-style ACL parity), valid_from/valid_until/\n  expired_at/superseded_by for temporal + supersession audit, and\n  consolidated_at/consolidated_into pointing at takes(id) for the dream-\n  cycle hot→cold bridge.\n- Embedding column dim resolved at migration time from\n  config.embedding_dimensions so non-OpenAI brains (Voyage etc) work\n  out-of-the-box. HALFVEC where pgvector >= 0.7; falls back to VECTOR\n  with stderr warn on older versions. Matching opclass per column type\n  (halfvec_cosine_ops vs vector_cosine_ops).\n- 5 partial indexes leading on source_id so every read uses the trust\n  boundary as part of the index, not a callback. HNSW partial index\n  excludes expired/null rows so footprint stays proportional to active\n  fact count.\n- RLS DO-block matches takes pattern (Postgres BYPASSRLS gate; PGLite\n  no-op).\n- v0_31_0.ts orchestrator follows v0_28_0.ts pattern — phase A asserts\n  schema version >= 40 + facts table presence; runner owns ledger.\n\nAll 87 existing migrate.test.ts cases pass. PGLite smoke test confirms\ntable + indexes + CHECK constraints + ON DELETE CASCADE all behave.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* v0.31 chore(version): bump VERSION + package.json to 0.31.0\n\nPhase 1 closer. CHANGELOG entry written when Phase 7 lands.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* v0.31 feat(engine): facts hot memory engine API (Phase 2)\n\nPhase 2 of v0.31 hot-memory.\n\nAdds 8 facts methods to BrainEngine implemented on both PGLite and\nPostgres engines:\n\n- insertFact(input, ctx) — INSERT with optional supersedeId; expires the\n  named row in the same transaction. Per-entity advisory lock on Postgres\n  (`pg_advisory_xact_lock(hashtextextended(source_id::text || ':' ||\n  entity_slug, 0))`) for the dedup window. PGLite is single-process so\n  the lock is a no-op.\n- expireFact(id, opts) — sets expired_at + optional superseded_by.\n  Idempotent-as-false (already-expired returns false).\n- listFactsByEntity / listFactsSince / listFactsBySession — list surfaces\n  with FactListOpts filters (activeOnly, kinds, visibility, limit/offset).\n  Every query starts WHERE source_id = $X so the trust boundary is part\n  of the index path.\n- listSupersessions — audit log; activeOnly:false + expired_at IS NOT NULL\n  + superseded_by IS NOT NULL.\n- findCandidateDuplicates(source_id, entity_slug, factText, k) —\n  entity-prefiltered (mandatory), k=5 default, hard cap 20. Embedding-\n  cosine ordering when caller supplies an embedding, recency fallback\n  otherwise. Bounds the contradiction-classifier blast radius.\n- consolidateFact(id, takeId) — sets consolidated_at + consolidated_into.\n  Never DELETE; facts stay as audit trail for the resulting take.\n- getFactsHealth(source_id) — per-source counters consumed by `gbrain\n  doctor` facts_health check.\n\nPublic types in engine.ts: FactKind (5-value union), FactVisibility,\nFactInsertStatus, FactRow, NewFact, FactListOpts, FactsHealth.\n\nPGLite + Postgres helpers: rowToFact / rowToFactPg parse the\ntext-format pgvector embedding back into Float32Array; toPgVectorLiteral\nencodes for the supersede-path INSERT (postgres-js can't bind Float32Array\ndirectly to a vector column without an explicit literal cast).\n\nSmoke test confirms every method end-to-end on PGLite. Typecheck clean.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* v0.31 feat(facts): extraction code path (Phase 3)\n\nPhase 3 of v0.31 hot-memory.\n\nFive new modules under src/core/facts/ + src/core/entities/:\n\n- src/core/facts/decay.ts — pure helper. effectiveConfidence(fact, now)\n  applies confidence × exp(-age/halflife) with per-kind halflife table\n  (event 7d, commitment 90d, preference 90d, belief 365d, fact 365d).\n  Returns 0 for expired or past-valid_until rows. Single source of truth\n  consumed by recall, supersession audit, facts_health, and the MCP _meta\n  injector (eD8 DRY).\n\n- src/core/facts/queue.ts — bounded in-memory queue. Cap 100 default,\n  drop-oldest on overflow with counter. Per-session in-flight=1 serializes\n  burst chat. AbortSignal threading from server SIGTERM (mirrors minion\n  worker pattern per eD7): 5s grace for in-flight, then drop pending with\n  counter. getFactsQueue() process-singleton; __resetFactsQueueForTests\n  for hermetic tests.\n\n- src/core/facts/classify.ts — contradiction classifier with cosine\n  fast-path (D13: ≥0.95 → duplicate, skip LLM) and classifier-failure\n  fallback (D12: cosine ≥0.92 → duplicate, else INSERT). Pure cosine\n  helper exported. JSON-strict output with 4-strategy parse fallback;\n  refusal stop-reason maps to fallback path. Caller-provided abort\n  signal propagated to the gateway chat call.\n\n- src/core/facts/extract.ts — Haiku turn-extractor. Reuses\n  INJECTION_PATTERNS from src/core/think/sanitize.ts on the way IN\n  (turn_text) AND on the way OUT (each fact). Tight system prompt with\n  5-kind taxonomy, 0..1 confidence scoring, entity slug or display name.\n  Anti-loop check on isDreamGenerated (reuses v0.23.2 marker semantics).\n  Synchronous embedOne() per fact via the gateway so classifier paths\n  have embeddings available; AbortError re-thrown explicitly so SIGTERM\n  during embed never writes a NULL-embedding row meant to be cancelled\n  (eE8 distinction).\n\n- src/core/entities/resolve.ts — slug canonicalization shared by\n  signal-detector AND facts. Resolution order: exact slug match →\n  pg_trgm fuzzy match (similarity ≥0.4) → deterministic slugify\n  fallback. slugify exported standalone for tests + callers that want\n  the floor.\n\nSmoke tests confirm decay table, cosine math, slugify rules, queue\ndrop-oldest under overflow, and shutdown grace + drop-pending semantics.\nTypecheck clean.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* v0.31 feat(mcp+cli): MCP ops + recall CLI + _meta + transport refactor (Phase 4)\n\nPhase 4 of v0.31 hot-memory.\n\nThree new MCP ops on the contract-first surface:\n\n- `extract_facts` (write scope, localOnly:false): extracts facts from a\n  conversation turn via the Haiku extractor, runs the cosine fast-path\n  dedup, INSERTs into per-source hot memory. Returns counts +\n  fact_ids[]. Skips on is_dream_generated:true (anti-loop).\n- `recall` (read scope): query the per-source hot memory by\n  entity / since / session / supersessions / grep filter. Visibility-\n  aware: remote callers see visibility='world' rows only (takes-style\n  ACL parity, eD21). Returns most-recent first; pagination via limit.\n- `forget_fact` (write scope): expireFact wrapper. Idempotent-as-error\n  on unknown id; uses the new 'fact_not_found' ErrorCode.\n\nErrorCode union opened (eD6 / eE7): TS forward-compat via the\n`(string & {})` autocomplete-friendly hack so downstream consumers\n(gbrain-evals etc) don't break their typecheck on every new code.\nThree new codes: 'rate_limited', 'extraction_failed', 'fact_not_found'.\n\nOperationContext gains source_id?:string (eD4 / eE2 — TEXT not INTEGER\nper schema reality). Resolved once in buildOperationContext from\nDispatchOpts.sourceId. Stdio MCP defaults to GBRAIN_SOURCE env or\n'default'; HTTP MCP reads it from the per-token sources scope (eE3).\n\nToolResult gains _meta?: Record<string, unknown> (eD3). Dispatcher\ncalls a configurable metaHook AFTER op.handler succeeds, wrapped in\nits own try/catch so a DB blip degrades to no-_meta rather than\nflipping the whole tool call to error (eE4).\n\nNew module src/core/facts/meta-hook.ts:\n- getBrainHotMemoryMeta(name, ctx) builds the _meta.brain_hot_memory\n  payload. Cache key (source_id, session_id, hash(takesHoldersAllowList\n  sorted)) (eD10 / eE5). 30s TTL per session. Visibility filter applies:\n  remote → world only; local → all. Top-K=10 ranked by effective\n  confidence (decay). Skips injection on recall/extract_facts/forget_fact\n  themselves. bumpHotMemoryCache() invalidates per (source_id,\n  session_id) on extraction event.\n\nD12 (eE1) accepted: serve-http.ts:801 inlined dispatch path REFACTORED\nto call dispatchToolCall. HTTP MCP now inherits source_id, _meta\ninjection, error envelope unification, and OperationContext shape from\nthe same code path stdio uses. Scope check + mcp_request_log + SSE\nbroadcast stay in serve-http.ts (HTTP-specific concerns); the dispatcher\nreturns ToolResult and the HTTP handler reads isError + content + _meta\nto fan into the audit + broadcast paths.\n\nput_page compliance backstop (D23): when a conversation-shape page is\nwritten (note/meeting/slack/email/calendar-event/source/writing) with\na substantive body (>=80 chars) on a non-subagent slug AND no\ndream_generated:true marker, fire-and-forget enqueue an extraction job\ninto the bounded queue. Never blocks the put_page response. Skipped\nreasons (no_parsed_page / subagent_namespace / dream_generated /\nkind:* / too_short / queue_shutdown / backstop_error) are stable\nstrings consumed by tests.\n\n`gbrain recall` + `gbrain forget` CLI commands (src/commands/recall.ts):\n- recall <entity> | --since DUR | --session ID | --today (markdown\n  with kind icons \U0001F4C5\U0001F3AF\U0001F91D\U0001F4AD\U0001F4CC) | --grep TEXT | --supersessions |\n  --include-expired | --as-context (prompt-injection-ready) | --json\n- forget <fact-id> shorthand for expireFact\n\nWired into src/cli.ts dispatch table next to takes / think.\n\nSmoke tests confirm: dispatch surfaces (extract_facts → ops →\nlistFactsByEntity), forget_fact + idempotent re-call, _meta visibility\nfilter (remote sees world only, local sees all), CLI markdown render\nwith kind icons + age strings + decayed confidence.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* v0.31 feat(cycle): consolidate phase — facts → takes promotion (Phase 5)\n\nPhase 5 of v0.31 hot-memory.\n\nNew 10th cycle phase `consolidate` between `patterns` and `embed`:\n\n- src/core/cycle.ts:\n  * CyclePhase union extended with 'consolidate'\n  * ALL_PHASES gets 'consolidate' between patterns and embed (graph-fresh\n    after patterns; embed runs after so the new takes get embedded\n    same-cycle)\n  * NEEDS_LOCK_PHASES gets 'consolidate' (writes takes + UPDATEs facts)\n  * CycleReport.totals gains facts_consolidated + consolidate_takes_written\n  * runCycle dispatches the new phase via dynamic import\n\n- src/core/cycle/phases/consolidate.ts (new):\n  * Scans (source_id, entity_slug) buckets where COUNT(unconsolidated\n    facts) >= 3 (uses idx_facts_unconsolidated partial index)\n  * Skips buckets where the OLDEST fact is < 24h old (gives signal time\n    to settle before locking it into cold memory)\n  * Greedy cosine clustering at threshold 0.85; head-element centroid\n    keeps it deterministic + cheap. Singletons (no embedding) stay\n    unconsolidated this cycle.\n  * For each cluster size >= 2: picks the highest-confidence fact's text\n    as the take claim (v0.31 deterministic; v0.32 swaps to Sonnet\n    synthesis pass). avg confidence → take weight, earliest valid_from →\n    take since_date, concatenated source_sessions → take.source.\n  * Resolves entity_slug → page_id via pages.slug (per source). Skips\n    cluster if page is missing in this source — no auto-page-creation\n    in v0.31.\n  * INSERT into takes(kind='fact', holder='self') with row_num =\n    MAX(existing) + 1.\n  * UPDATE contributing facts: consolidated_at = now() +\n    consolidated_into = takes.id. NEVER DELETE — facts are the audit\n    trail for the resulting take.\n  * dryRun honored: pretends the writes happened; counters still tick\n    so operators can preview load before the first real run.\n  * yieldDuringPhase keepalive between buckets so the Minions worker\n    job lock + cycle-lock TTL don't drift on long runs.\n\nSmoke test on PGLite confirms: 4 unconsolidated facts → clustered\n(cosine 1.0 since same vector) → 1 take row created → all 4 facts\nmarked consolidated_into. runCycle({phases:['consolidate']}) wires\nthrough to the report totals. Typecheck clean.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* v0.31 test: 18 facts test files (Phase 6)\n\nPhase 6 of v0.31 hot-memory: comprehensive coverage across the new\nsubstrate. 110 unit tests pass; 5 E2E test files added (skip gracefully\nwithout DATABASE_URL).\n\nUnit tests (PGLite in-memory, no DATABASE_URL):\n- test/facts-decay.test.ts (12 cases) — HALFLIFE_DAYS pinned per kind,\n  effectiveConfidence math: age=0 / age=halflife (~1/e) / age=2×halflife\n  (~1/e²) / expired returns 0 / valid_until past returns 0 /\n  preference-vs-event slower decay / belief-vs-commitment crossover.\n- test/facts-queue.test.ts (10 cases) — FIFO within session, drop-oldest\n  on overflow, per-session in-flight=1 serializes, different sessions\n  parallelize, failed jobs counter, shutdown grace + drop_pending +\n  external AbortController triggers shutdown.\n- test/facts-classify.test.ts (8 cases) — cosineSimilarity edge cases,\n  empty candidates → independent, cheap fast-path ≥0.95 → duplicate\n  no LLM, threshold-configurable cosine_fallback path.\n- test/facts-engine.test.ts (13 cases) — every BrainEngine fact method\n  end-to-end: insertFact (insert/supersede), expireFact idempotency,\n  list*, findCandidateDuplicates entity-prefiltered + k cap + cosine\n  ordering, consolidateFact never DELETE, getFactsHealth shape +\n  total_today ⊆ total_week.\n- test/facts-multi-tenant.test.ts (6 cases) — cross-source isolation\n  on every list method + CASCADE delete on sources.\n- test/facts-visibility.test.ts (6 cases) — visibility column private/\n  world; remote=true filters to world-only via dispatchToolCall;\n  remote=false sees all.\n- test/facts-canonicality.test.ts (10 cases) — slugify rules including\n  NFKD diacritic strip (\"Crème Brûlée\" → \"creme-brulee\"), exact slug\n  match, fallback to slugify when no fuzzy match.\n- test/facts-extract.test.ts (4 cases) — empty turn returns [], dream-\n  generated short-circuit, graceful no-API-key return.\n- test/facts-backstop-gating.test.ts (5 cases) — put_page backstop:\n  too_short, subagent_namespace, dream_generated, eligible note path,\n  non-eligible kind:guide.\n- test/facts-anti-loop.test.ts (4 cases) — extractor + put_page both\n  respect dream_generated:true marker.\n- test/facts-doctor-shape.test.ts (4 cases) — facts_health JSON shape\n  pinned for downstream consumers.\n- test/facts-mcp-allowlist.serial.test.ts (5 cases) — extract_facts\n  write-scope, recall read-scope, forget_fact write-scope, forget_fact\n  fact_not_found error code, extract_facts no-API-key zero counts.\n- test/facts-context-injection.serial.test.ts (6 cases) — _meta\n  injection on success, world-only filter under remote=true, anti-loop\n  on facts ops themselves, best-effort degrade on hook error,\n  cache-key includes allow-list hash.\n- test/facts-separation-pglite.test.ts (2 cases) — Garry's Separation\n  Test as primary ship gate, plus expired hidden-by-default contract.\n- test/facts-recall-render.test.ts (3 cases) — --today markdown render\n  with all 5 kind icons, --json shape with effective_confidence,\n  --as-context emits comment-wrapped block.\n- test/facts-migration-dim.test.ts (4 cases) — embedding column type\n  is HALFVEC/VECTOR (not arbitrary), dim matches gateway-configured\n  embedding_dimensions, HNSW opclass agrees with column type, idempotent\n  re-init.\n- test/cycle-consolidate.test.ts (5 cases) — below-count + below-age\n  thresholds skip, happy path 4 facts → 1 take + all consolidated never\n  DELETE, dryRun honored, missing page → bucket skipped.\n\nE2E tests (skip gracefully on DATABASE_URL unset; required gates by\nCLAUDE.md test policy):\n- test/e2e/facts-separation-postgres.test.ts — Postgres parity for the\n  ship gate.\n- test/e2e/facts-cross-source-isolation.test.ts — cross-source ACL on PG\n  + CASCADE delete.\n- test/e2e/facts-forget.test.ts — full forget_fact MCP roundtrip.\n- test/e2e/facts-context-injection-postgres.test.ts — _meta injection\n  end-to-end on PG.\n- test/e2e/facts-recall-render.test.ts — recall --today markdown on PG.\n- test/e2e/serve-http-meta.test.ts — eE1 regression: HTTP MCP transport\n  inherits _meta + sourceId + scope correctness via dispatchToolCall.\n\nSide-effect: src/core/entities/resolve.ts NFKD post-decompose strips\ncombining marks (U+0300..U+036F) before hyphenating non-alphanumerics,\nso \"Crème\" → \"creme\", not \"cre-me-\".\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* v0.31 feat(operational): kill switch + doctor check + CHANGELOG + README (Phase 7)\n\nPhase 7 of v0.31 hot-memory.\n\n- src/core/facts/extract.ts: new isFactsExtractionEnabled(engine) helper\n  reads `facts.extraction_enabled` config row. Defaults to TRUE; flip to\n  'false'/'0'/'no'/'off' (case-insensitive) via `gbrain config set\n  facts.extraction_enabled false` to kill extraction across the brain\n  without binary downgrade.\n- extract_facts MCP op short-circuits with zero-counts envelope + a\n  'skipped: extraction_disabled' field when the flag is off (clean\n  success, not permission_denied).\n- put_page facts backstop respects the same flag — eligibility check now\n  returns 'extraction_disabled' as the skipped reason.\n- src/commands/doctor.ts: new facts_health check (runs after queue_health,\n  before index_audit). Probes for the facts table existence (post-v40\n  guard), then surfaces total_active / total_today / total_week /\n  total_consolidated + top-3 entities for the default source. Pre-v0.31\n  brains report \"facts table not present (pre-v0.31 brain or migration\n  pending)\".\n- CHANGELOG.md: full v0.31.0 entry in the GStack release-summary voice.\n  Headline + numbers-table + what-it-ships + itemized changes + \"To take\n  advantage of v0.31\" upgrade block + out-of-scope. Honest about the\n  HALFVEC + serve-http refactor + ErrorCode-open-union complications.\n- README.md: cycle phase list updated 8 → 10 (consolidate + purge). New\n  \"v0.31 Hot Memory\" command block under Commands with recall + forget\n  variants, kind icons, --as-context surface for headless agents.\n\nTest gates: 28 facts unit tests pass after the kill-switch wiring + doctor\ncheck ride-along. Typecheck clean.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* v0.31 fix(migrate): add facts→sources FK explicitly via ALTER TABLE\n\nThe inline column-level FK declaration on facts.source_id worked on\nPGLite but silently got dropped on Postgres in the v0.31 e2e run —\nthe migration handler ran via postgres-js's `unsafe()` multi-statement\npath and the resulting facts table came back without the\n`facts_source_id_fkey` constraint. Same psql input run directly\nagainst the same database produced the FK; the difference was the\nunsafe() pipeline, not the SQL itself.\n\nSplitting the FK into a separate ALTER TABLE inside a DO block makes\nthe constraint declaration explicit and idempotent: the named\nconstraint either exists or it doesn't, the ALTER is a no-op on\nre-runs, and the failure mode is loud rather than silently leaving\na CASCADE-less foreign key behind.\n\nWithout this fix, deleting a source row leaves orphaned facts rows\n(test/e2e/facts-cross-source-isolation.test.ts CASCADE-on-sources-\ndelete case caught it). With this fix the constraint is in place,\nthe cascade fires, and both PG + PGLite e2e suites stay green.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* v0.31 test: update phase-count assertions for the new consolidate phase\n\nThree e2e/unit tests pinned the cycle phase count or order, all now\nupdated to reflect v0.31's 10-phase cycle:\n\n- test/e2e/dream-cycle-eight-phase-pglite.test.ts:\n  describe rename \"8-phase cycle\" → \"10-phase cycle\"; ALL_PHASES\n  expectation extended to include 'consolidate' (between patterns +\n  embed) and 'purge' (the v0.26.5 addition that was already in\n  ALL_PHASES but missing from the test's assertion list). totals\n  match adds the new facts_consolidated + consolidate_takes_written\n  fields plus the pre-existing purged_sources_count + purged_pages_count\n  that should have been added when v0.26.5 landed.\n\n- test/e2e/cycle.test.ts: dry-run full cycle now expects\n  report.phases.length === 10 (was 9).\n\n- test/core/cycle.serial.test.ts: yieldBetweenPhases hook count + full\n  cycle phases.length both updated 9 → 10. Comments call out the\n  v0.31 addition lineage so the next person to add a phase sees the\n  precedent.\n\nThese are mechanical assertion bumps. The tests pass against the\nupdated assertions on PGLite and Postgres.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* v0.31 fix(test): truncate facts table between e2e describe blocks\n\nsetupDB() truncates ALL_TABLES between every describe block's\nbeforeAll() hook. The list missed the new v0.31 facts table, so\nfacts seeded by an earlier describe block leaked into Garry's\nSeparation Test on Postgres — listFactsByEntity('travel') returned\n2 rows instead of 1 because a prior facts-context-injection test had\nalso seeded a 'travel' fact.\n\nAdding 'facts' to the truncate list (before 'pages' to respect FK\nordering) makes every describe-block start from an empty facts table.\n\nPinned by re-running the e2e file ordering that originally caught it\n(facts-recall-render → cross-source-isolation → serve-http-meta →\ncontext-injection → separation-postgres → facts-forget) — 13 pass /\n0 fail after the fix.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* v0.31 test: meta-hook cache + Postgres consolidate phase coverage\n\nTwo net-new test files filling real coverage gaps the earlier sweep missed:\n\n- test/facts-meta-cache.test.ts (5 cases) — pins the eD3/eD10 cache\n  contract that the dispatcher relies on. 30s TTL hit path, post-bump\n  fresh-query, scoped invalidation (bump for sess-A leaves sess-B cache\n  warm — closes the cross-source leak risk codex F5 originally surfaced\n  on the recall payload), facts-self ops skip injection (anti-loop on\n  recall / extract_facts / forget_fact), distinct allow-lists produce\n  distinct cache entries.\n\n- test/e2e/cycle-consolidate-postgres.test.ts (3 cases) — Postgres\n  parity for the dream-cycle consolidate phase. Mirrors the PGLite\n  unit test but exercises the real postgres-engine codepaths: sql.begin\n  transactions, advisory locks on insertFact's entity-slug dedup window,\n  unsafe('::vector') casts on findCandidateDuplicates ordering,\n  addTakesBatch postgres-js unnest path. Happy path (4 facts → 1 take +\n  all consolidated_into set), age-threshold skip, dry-run no-write.\n\nAll 5 unit + 3 e2e tests pass. Closes the unit-only gap on the\nconsolidate phase (was only PGLite-tested) and pins meta-cache\ninvariants the dispatcher depends on.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* v0.31 fix: thread auth + sourceId, JSON-shape every error envelope\n\nThree bugs surfaced during the full e2e sweep that all trace back to my\nv0.31 dispatch refactor (D12/eE1) silently dropping auth threading +\nnon-OperationError exceptions emitting plain strings:\n\n1. **HTTP MCP transport lost ctx.auth.** Refactoring serve-http.ts to call\n   dispatchToolCall meant auth had to come through DispatchOpts, but the\n   field didn't exist yet. Every HTTP whoami call returned\n   `unknown_transport` because ctx.auth was undefined. Added `auth?:\n   AuthInfo` to DispatchOpts, plumbed it through buildOperationContext,\n   and updated serve-http.ts:816 to pass `auth: authInfo` alongside\n   sourceId/takesHoldersAllowList. Pinned by sources-remote-mcp e2e\n   `whoami reports oauth transport + sources_admin scope`.\n\n2. **Non-OperationError exceptions emitted plain strings, not JSON.**\n   The pre-v0.31 serve-http.ts always wrapped errors in JSON envelope\n   `{error, message}`; my dispatch refactor missed the unknown-tool +\n   uncaught-throw paths and emitted `Error: ${msg}` text content. Every\n   caller that did `JSON.parse(content)` (sources-remote-mcp callMcp\n   helper at line 104) crashed with `Unexpected identifier \"Error\"`.\n   Both error paths in dispatchToolCall now return JSON-shaped content\n   matching the OperationError pattern.\n\n3. **Files→sources FK silently lost on rewound bootstrap path.**\n   test/e2e/postgres-bootstrap.test.ts simulates a pre-v0.21 brain by\n   `DROP TABLE IF EXISTS sources CASCADE` which removes\n   files_source_id_fkey while leaving files.source_id intact. The v23\n   migration's `ALTER TABLE files ADD COLUMN IF NOT EXISTS source_id ...\n   REFERENCES sources(id) ON DELETE CASCADE` is a no-op when the column\n   exists, so the FK never came back on upgrade — and any sources-remove\n   afterward stopped cascading to files. Added a defensive\n   `IF NOT EXISTS files_source_id_fkey ... ALTER TABLE ADD CONSTRAINT`\n   block inside v23's handler. Pinned by `multi-source — cascade delete\n   covers every dependent row` after running postgres-bootstrap.\n\nPlus: src/core/preferences.ts now honors GBRAIN_HOME for\n`~/.gbrain/migrations/completed.jsonl`. Without this, the doctor\nexits-0 mechanical test inherits the developer machine's stale\npartial-migration ledger entries (0.21.0, 0.22.4, 0.28.0, 0.29.1\nprior dev work) and surfaces them as the [FAIL] minions_migration check.\nGBRAIN_HOME-scoped tempdir per test now isolates this state cleanly.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* v0.31 chore: scrub personal references from public artifacts\n\nPer the CLAUDE.md privacy rule on `Garry's Separation Test`, replace\npersonally-coded references in v0.31 artifacts with neutral examples:\n\n- CHANGELOG.md v0.31 entry: rename \"Garry's Separation Test\" header to\n  \"The cross-session test\" + drop the \"topic-2659/topic-1941, 7 AM/2 PM,\n  flying to Tokyo\" narrative.\n- src/commands/migrations/v0_31_0.ts feature pitch: same scrub.\n- test/facts-separation-pglite.test.ts + test/e2e/facts-separation-postgres.test.ts:\n  rename describe blocks; replace specific topic-NNNN session ids with\n  session-A / session-B; replace personal sample fact with\n  \"sample event Tuesday\".\n- src/core/facts/extract.ts extractor system prompt example slugs:\n  people/sam-altman → people/alice-example; companies/anthropic → companies/acme.\n- src/core/entities/resolve.ts comment: Sam Altman → Alice Example.\n- All v0.31 test fixtures: people/sam → people/alice-example,\n  Sam Altman → Alice Example, sam-the-cofounder → alice-the-cofounder.\n  Test names referencing real-world entities replaced with neutral slugs.\n\nPre-existing references to \"Garry\" elsewhere in CHANGELOG (v0.17, v0.19,\nv0.21+ entries) are untouched — that's a separate scope from this v0.31\nship.\n\nPlus: the truncate fix for the Bun-script-induced syntax error in\ntest/e2e/mechanical.test.ts (cliEnv arrow function had \", 30_000)\" tacked\nonto its closing brace by the bulk-add-timeouts script — repaired to a\nclean function definition).\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* v0.31 fix(test): bump E2E phase-count assertions for 11-phase cycle\n\nTwo E2E tests still asserted the v0.31 pre-merge 10-phase shape\n(consolidate inserted, but recompute_emotional_weight from v0.29 not yet\nabsorbed). With master's v0.29 work merged in, the cycle is now 11 phases:\nlint → backlinks → sync → synthesize → extract → patterns →\nrecompute_emotional_weight → consolidate → embed → orphans → purge.\n\n- test/e2e/cycle.test.ts: 10 → 11\n- test/e2e/dream-cycle-eight-phase-pglite.test.ts: ALL_PHASES + dry-run order\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* v0.31 fix(merge): close brace between v44 and v45 migration objects\n\nThe v0.30.2 merge resolution stitched master's v40-v44 migrations onto\nHEAD's v45 (facts hot memory) migration but lost the closing `},` between\nv44 and v45. tsc caught it as TS1136 Property assignment expected at\nmigrate.ts:2188.\n\nThis is a one-line bracket fix; the rest of the merge resolution is\ncorrect and tests pass.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* v0.31 fix: put_page cliHints + buildPlan v0.31.0 in skippedFuture\n\nTwo unit-test failures surfaced after the v0.30.2 merge:\n\n1. operations.ts: put_page had `cliHints: { name: 'put', positional: ['stdin'] }`\n   from earlier v0.31 development. The parity test enforces that every name\n   in `positional` is a real param. Restored master's correct shape:\n   `{ name: 'put', positional: ['slug'], stdin: 'content' }`.\n\n2. test/apply-migrations.test.ts: the H9 regression tests pin the exact\n   skippedFuture list. Adding v0.31.0 to the registry meant the list grew\n   by one. Updated both `expect(...).toEqual([...])` assertions.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* v0.31 docs: clarify consolidate is 11th phase + regen llms-full.txt\n\nCHANGELOG.md narrative said \"new 10th phase consolidate\"; with v0.29's\nrecompute_emotional_weight already on master, consolidate is the 11th phase\n(between recompute and embed). Schema migration is v45, not v40, after the\nmerge resolution renumbered it to clear master's v40-v44.\n\nllms-full.txt regenerated to reflect the README's 11-phase dream-cycle\nphrasing (the build-llms test enforces commit-time parity).\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>"
url: >-
  https://github.com/garrytan/gbrain/commit/89ae720959900d617b2fac9adbdb7b78321dd7a1
---
# v0.31.0 feat: hot memory — facts hook + recall CLI + MCP _meta + consolidate phase (#785)

**Author**: Garry Tan
**Date**: 2026-05-09T23:57:47Z
**SHA**: 89ae720959900d617b2fac9adbdb7b78321dd7a1


* v0.31 feat(migrate): facts hot memory schema (migration v40)

Phase 1 of v0.31 hot-memory.

- New facts table with source_id (TEXT FK to sources, per-source isolation),
  kind CHECK (event/preference/commitment/belief/fact), visibility CHECK
  (private/world for takes-style ACL parity), valid_from/valid_until/
  expired_at/superseded_by for temporal + supersession audit, and
  consolidated_at/consolidated_into pointing at takes(id) for the dream-
  cycle hot→cold bridge.
- Embedding column dim resolved at migration time from
  config.embedding_dimensions so non-OpenAI brains (Voyage etc) work
  out-of-the-box. HALFVEC where pgvector >= 0.7; falls back to VECTOR
  with stderr warn on older versions. Matching opclass per column type
  (halfvec_cosine_ops vs vector_cosine_ops).
- 5 partial indexes leading on source_id so every read uses the trust
  boundary as part of the index, not a callback. HNSW partial index
  excludes expired/null rows so footprint stays proportional to active
  fact count.
- RLS DO-block matches takes pattern (Postgres BYPASSRLS gate; PGLite
  no-op).
- v0_31_0.ts orchestrator follows v0_28_0.ts pattern — phase A asserts
  schema version >= 40 + facts table presence; runner owns ledger.

All 87 existing migrate.test.ts cases pass. PGLite smoke test confirms
table + indexes + CHECK constraints + ON DELETE CASCADE all behave.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.31 chore(version): bump VERSION + package.json to 0.31.0

Phase 1 closer. CHANGELOG entry written when Phase 7 lands.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.31 feat(engine): facts hot memory engine API (Phase 2)

Phase 2 of v0.31 hot-memory.

Adds 8 facts methods to BrainEngine implemented on both PGLite and
Postgres engines:

- insertFact(input, ctx) — INSERT with optional supersedeId; expires the
  named row in the same transaction. Per-entity advisory lock on Postgres
  (`pg_advisory_xact_lock(hashtextextended(source_id::text || ':' ||
  entity_slug, 0))`) for the dedup window. PGLite is single-process so
  the lock is a no-op.
- expireFact(id, opts) — sets expired_at + optional superseded_by.
  Idempotent-as-false (already-expired returns false).
- listFactsByEntity / listFactsSince / listFactsBySession — list surfaces
  with FactListOpts filters (activeOnly, kinds, visibility, limit/offset).
  Every query starts WHERE source_id = $X so the trust boundary is part
  of the index path.
- listSupersessions — audit log; activeOnly:false + expired_at IS NOT NULL
  + superseded_by IS NOT NULL.
- findCandidateDuplicates(source_id, entity_slug, factText, k) —
  entity-prefiltered (mandatory), k=5 default, hard cap 20. Embedding-
  cosine ordering when caller supplies an embedding, recency fallback
  otherwise. Bounds the contradiction-classifier blast radius.
- consolidateFact(id, takeId) — sets consolidated_at + consolidated_into.
  Never DELETE; facts stay as audit trail for the resulting take.
- getFactsHealth(source_id) — per-source counters consumed by `gbrain
  doctor` facts_health check.

Public types in engine.ts: FactKind (5-value union), FactVisibility,
FactInsertStatus, FactRow, NewFact, FactListOpts, FactsHealth.

PGLite + Postgres helpers: rowToFact / rowToFactPg parse the
text-format pgvector embedding back into Float32Array; toPgVectorLiteral
encodes for the supersede-path INSERT (postgres-js can't bind Float32Array
directly to a vector column without an explicit literal cast).

Smoke test confirms every method end-to-end on PGLite. Typecheck clean.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.31 feat(facts): extraction code path (Phase 3)

Phase 3 of v0.31 hot-memory.

Five new modules under src/core/facts/ + src/core/entities/:

- src/core/facts/decay.ts — pure helper. effectiveConfidence(fact, now)
  applies confidence × exp(-age/halflife) with per-kind halflife table
  (event 7d, commitment 90d, preference 90d, belief 365d, fact 365d).
  Returns 0 for expired or past-valid_until rows. Single source of truth
  consumed by recall, supersession audit, facts_health, and the MCP _meta
  injector (eD8 DRY).

- src/core/facts/queue.ts — bounded in-memory queue. Cap 100 default,
  drop-oldest on overflow with counter. Per-session in-flight=1 serializes
  burst chat. AbortSignal threading from server SIGTERM (mirrors minion
  worker pattern per eD7): 5s grace for in-flight, then drop pending with
  counter. getFactsQueue() process-singleton; __resetFactsQueueForTests
  for hermetic tests.

- src/core/facts/classify.ts — contradiction classifier with cosine
  fast-path (D13: ≥0.95 → duplicate, skip LLM) and classifier-failure
  fallback (D12: cosine ≥0.92 → duplicate, else INSERT). Pure cosine
  helper exported. JSON-strict output with 4-strategy parse fallback;
  refusal stop-reason maps to fallback path. Caller-provided abort
  signal propagated to the gateway chat call.

- src/core/facts/extract.ts — Haiku turn-extractor. Reuses
  INJECTION_PATTERNS from src/core/think/sanitize.ts on the way IN
  (turn_text) AND on the way OUT (each fact). Tight system prompt with
  5-kind taxonomy, 0..1 confidence scoring, entity slug or display name.
  Anti-loop check on isDreamGenerated (reuses v0.23.2 marker semantics).
  Synchronous embedOne() per fact via the gateway so classifier paths
  have embeddings available; AbortError re-thrown explicitly so SIGTERM
  during embed never writes a NULL-embedding row meant to be cancelled
  (eE8 distinction).

- src/core/entities/resolve.ts — slug canonicalization shared by
  signal-detector AND facts. Resolution order: exact slug match →
  pg_trgm fuzzy match (similarity ≥0.4) → deterministic slugify
  fallback. slugify exported standalone for tests + callers that want
  the floor.

Smoke tests confirm decay table, cosine math, slugify rules, queue
drop-oldest under overflow, and shutdown grace + drop-pending semantics.
Typecheck clean.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.31 feat(mcp+cli): MCP ops + recall CLI + _meta + transport refactor (Phase 4)

Phase 4 of v0.31 hot-memory.

Three new MCP ops on the contract-first surface:

- `extract_facts` (write scope, localOnly:false): extracts facts from a
  conversation turn via the Haiku extractor, runs the cosine fast-path
  dedup, INSERTs into per-source hot memory. Returns counts +
  fact_ids[]. Skips on is_dream_generated:true (anti-loop).
- `recall` (read scope): query the per-source hot memory by
  entity / since / session / supersessions / grep filter. Visibility-
  aware: remote callers see visibility='world' rows only (takes-style
  ACL parity, eD21). Returns most-recent first; pagination via limit.
- `forget_fact` (write scope): expireFact wrapper. Idempotent-as-error
  on unknown id; uses the new 'fact_not_found' ErrorCode.

ErrorCode union opened (eD6 / eE7): TS forward-compat via the
`(string & {})` autocomplete-friendly hack so downstream consumers
(gbrain-evals etc) don't break their typecheck on every new code.
Three new codes: 'rate_limited', 'extraction_failed', 'fact_not_found'.

OperationContext gains source_id?:string (eD4 / eE2 — TEXT not INTEGER
per schema reality). Resolved once in buildOperationContext from
DispatchOpts.sourceId. Stdio MCP defaults to GBRAIN_SOURCE env or
'default'; HTTP MCP reads it from the per-token sources scope (eE3).

ToolResult gains _meta?: Record<string, unknown> (eD3). Dispatcher
calls a configurable metaHook AFTER op.handler succeeds, wrapped in
its own try/catch so a DB blip degrades to no-_meta rather than
flipping the whole tool call to error (eE4).

New module src/core/facts/meta-hook.ts:
- getBrainHotMemoryMeta(name, ctx) builds the _meta.brain_hot_memory
  payload. Cache key (source_id, session_id, hash(takesHoldersAllowList
  sorted)) (eD10 / eE5). 30s TTL per session. Visibility filter applies:
  remote → world only; local → all. Top-K=10 ranked by effective
  confidence (decay). Skips injection on recall/extract_facts/forget_fact
  themselves. bumpHotMemoryCache() invalidates per (source_id,
  session_id) on extraction event.

D12 (eE1) accepted: serve-http.ts:801 inlined dispatch path REFACTORED
to call dispatchToolCall. HTTP MCP now inherits source_id, _meta
injection, error envelope unification, and OperationContext shape from
the same code path stdio uses. Scope check + mcp_request_log + SSE
broadcast stay in serve-http.ts (HTTP-specific concerns); the dispatcher
returns ToolResult and the HTTP handler reads isError + content + _meta
to fan into the audit + broadcast paths.

put_page compliance backstop (D23): when a conversation-shape page is
written (note/meeting/slack/email/calendar-event/source/writing) with
a substantive body (>=80 chars) on a non-subagent slug AND no
dream_generated:true marker, fire-and-forget enqueue an extraction job
into the bounded queue. Never blocks the put_page response. Skipped
reasons (no_parsed_page / subagent_namespace / dream_generated /
kind:* / too_short / queue_shutdown / backstop_error) are stable
strings consumed by tests.

`gbrain recall` + `gbrain forget` CLI commands (src/commands/recall.ts):
- recall <entity> | --since DUR | --session ID | --today (markdown
  with kind icons 📅🎯🤝💭📌) | --grep TEXT | --supersessions |
  --include-expired | --as-context (prompt-injection-ready) | --json
- forget <fact-id> shorthand for expireFact

Wired into src/cli.ts dispatch table next to takes / think.

Smoke tests confirm: dispatch surfaces (extract_facts → ops →
listFactsByEntity), forget_fact + idempotent re-call, _meta visibility
filter (remote sees world only, local sees all), CLI markdown render
with kind icons + age strings + decayed confidence.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.31 feat(cycle): consolidate phase — facts → takes promotion (Phase 5)

Phase 5 of v0.31 hot-memory.

New 10th cycle phase `consolidate` between `patterns` and `embed`:

- src/core/cycle.ts:
  * CyclePhase union extended with 'consolidate'
  * ALL_PHASES gets 'consolidate' between patterns and embed (graph-fresh
    after patterns; embed runs after so the new takes get embedded
    same-cycle)
  * NEEDS_LOCK_PHASES gets 'consolidate' (writes takes + UPDATEs facts)
  * CycleReport.totals gains facts_consolidated + consolidate_takes_written
  * runCycle dispatches the new phase via dynamic import

- src/core/cycle/phases/consolidate.ts (new):
  * Scans (source_id, entity_slug) buckets where COUNT(unconsolidated
    facts) >= 3 (uses idx_facts_unconsolidated partial index)
  * Skips buckets where the OLDEST fact is < 24h old (gives signal time
    to settle before locking it into cold memory)
  * Greedy cosine clustering at threshold 0.85; head-element centroid
    keeps it deterministic + cheap. Singletons (no embedding) stay
    unconsolidated this cycle.
  * For each cluster size >= 2: picks the highest-confidence fact's text
    as the take claim (v0.31 deterministic; v0.32 swaps to Sonnet
    synthesis pass). avg confidence → take weight, earliest valid_from →
    take since_date, concatenated source_sessions → take.source.
  * Resolves entity_slug → page_id via pages.slug (per source). Skips
    cluster if page is missing in this source — no auto-page-creation
    in v0.31.
  * INSERT into takes(kind='fact', holder='self') with row_num =
    MAX(existing) + 1.
  * UPDATE contributing facts: consolidated_at = now() +
    consolidated_into = takes.id. NEVER DELETE — facts are the audit
    trail for the resulting take.
  * dryRun honored: pretends the writes happened; counters still tick
    so operators can preview load before the first real run.
  * yieldDuringPhase keepalive between buckets so the Minions worker
    job lock + cycle-lock TTL don't drift on long runs.

Smoke test on PGLite confirms: 4 unconsolidated facts → clustered
(cosine 1.0 since same vector) → 1 take row created → all 4 facts
marked consolidated_into. runCycle({phases:['consolidate']}) wires
through to the report totals. Typecheck clean.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.31 test: 18 facts test files (Phase 6)

Phase 6 of v0.31 hot-memory: comprehensive coverage across the new
substrate. 110 unit tests pass; 5 E2E test files added (skip gracefully
without DATABASE_URL).

Unit tests (PGLite in-memory, no DATABASE_URL):
- test/facts-decay.test.ts (12 cases) — HALFLIFE_DAYS pinned per kind,
  effectiveConfidence math: age=0 / age=halflife (~1/e) / age=2×halflife
  (~1/e²) / expired returns 0 / valid_until past returns 0 /
  preference-vs-event slower decay / belief-vs-commitment crossover.
- test/facts-queue.test.ts (10 cases) — FIFO within session, drop-oldest
  on overflow, per-session in-flight=1 serializes, different sessions
  parallelize, failed jobs counter, shutdown grace + drop_pending +
  external AbortController triggers shutdown.
- test/facts-classify.test.ts (8 cases) — cosineSimilarity edge cases,
  empty candidates → independent, cheap fast-path ≥0.95 → duplicate
  no LLM, threshold-configurable cosine_fallback path.
- test/facts-engine.test.ts (13 cases) — every BrainEngine fact method
  end-to-end: insertFact (insert/supersede), expireFact idempotency,
  list*, findCandidateDuplicates entity-prefiltered + k cap + cosine
  ordering, consolidateFact never DELETE, getFactsHealth shape +
  total_today ⊆ total_week.
- test/facts-multi-tenant.test.ts (6 cases) — cross-source isolation
  on every list method + CASCADE delete on sources.
- test/facts-visibility.test.ts (6 cases) — visibility column private/
  world; remote=true filters to world-only via dispatchToolCall;
  remote=false sees all.
- test/facts-canonicality.test.ts (10 cases) — slugify rules including
  NFKD diacritic strip ("Crème Brûlée" → "creme-brulee"), exact slug
  match, fallback to slugify when no fuzzy match.
- test/facts-extract.test.ts (4 cases) — empty turn returns [], dream-
  generated short-circuit, graceful no-API-key return.
- test/facts-backstop-gating.test.ts (5 cases) — put_page backstop:
  too_short, subagent_namespace, dream_generated, eligible note path,
  non-eligible kind:guide.
- test/facts-anti-loop.test.ts (4 cases) — extractor + put_page both
  respect dream_generated:true marker.
- test/facts-doctor-shape.test.ts (4 cases) — facts_health JSON shape
  pinned for downstream consumers.
- test/facts-mcp-allowlist.serial.test.ts (5 cases) — extract_facts
  write-scope, recall read-scope, forget_fact write-scope, forget_fact
  fact_not_found error code, extract_facts no-API-key zero counts.
- test/facts-context-injection.serial.test.ts (6 cases) — _meta
  injection on success, world-only filter under remote=true, anti-loop
  on facts ops themselves, best-effort degrade on hook error,
  cache-key includes allow-list hash.
- test/facts-separation-pglite.test.ts (2 cases) — Garry's Separation
  Test as primary ship gate, plus expired hidden-by-default contract.
- test/facts-recall-render.test.ts (3 cases) — --today markdown render
  with all 5 kind icons, --json shape with effective_confidence,
  --as-context emits comment-wrapped block.
- test/facts-migration-dim.test.ts (4 cases) — embedding column type
  is HALFVEC/VECTOR (not arbitrary), dim matches gateway-configured
  embedding_dimensions, HNSW opclass agrees with column type, idempotent
  re-init.
- test/cycle-consolidate.test.ts (5 cases) — below-count + below-age
  thresholds skip, happy path 4 facts → 1 take + all consolidated never
  DELETE, dryRun honored, missing page → bucket skipped.

E2E tests (skip gracefully on DATABASE_URL unset; required gates by
CLAUDE.md test policy):
- test/e2e/facts-separation-postgres.test.ts — Postgres parity for the
  ship gate.
- test/e2e/facts-cross-source-isolation.test.ts — cross-source ACL on PG
  + CASCADE delete.
- test/e2e/facts-forget.test.ts — full forget_fact MCP roundtrip.
- test/e2e/facts-context-injection-postgres.test.ts — _meta injection
  end-to-end on PG.
- test/e2e/facts-recall-render.test.ts — recall --today markdown on PG.
- test/e2e/serve-http-meta.test.ts — eE1 regression: HTTP MCP transport
  inherits _meta + sourceId + scope correctness via dispatchToolCall.

Side-effect: src/core/entities/resolve.ts NFKD post-decompose strips
combining marks (U+0300..U+036F) before hyphenating non-alphanumerics,
so "Crème" → "creme", not "cre-me-".

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.31 feat(operational): kill switch + doctor check + CHANGELOG + README (Phase 7)

Phase 7 of v0.31 hot-memory.

- src/core/facts/extract.ts: new isFactsExtractionEnabled(engine) helper
  reads `facts.extraction_enabled` config row. Defaults to TRUE; flip to
  'false'/'0'/'no'/'off' (case-insensitive) via `gbrain config set
  facts.extraction_enabled false` to kill extraction across the brain
  without binary downgrade.
- extract_facts MCP op short-circuits with zero-counts envelope + a
  'skipped: extraction_disabled' field when the flag is off (clean
  success, not permission_denied).
- put_page facts backstop respects the same flag — eligibility check now
  returns 'extraction_disabled' as the skipped reason.
- src/commands/doctor.ts: new facts_health check (runs after queue_health,
  before index_audit). Probes for the facts table existence (post-v40
  guard), then surfaces total_active / total_today / total_week /
  total_consolidated + top-3 entities for the default source. Pre-v0.31
  brains report "facts table not present (pre-v0.31 brain or migration
  pending)".
- CHANGELOG.md: full v0.31.0 entry in the GStack release-summary voice.
  Headline + numbers-table + what-it-ships + itemized changes + "To take
  advantage of v0.31" upgrade block + out-of-scope. Honest about the
  HALFVEC + serve-http refactor + ErrorCode-open-union complications.
- README.md: cycle phase list updated 8 → 10 (consolidate + purge). New
  "v0.31 Hot Memory" command block under Commands with recall + forget
  variants, kind icons, --as-context surface for headless agents.

Test gates: 28 facts unit tests pass after the kill-switch wiring + doctor
check ride-along. Typecheck clean.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.31 fix(migrate): add facts→sources FK explicitly via ALTER TABLE

The inline column-level FK declaration on facts.source_id worked on
PGLite but silently got dropped on Postgres in the v0.31 e2e run —
the migration handler ran via postgres-js's `unsafe()` multi-statement
path and the resulting facts table came back without the
`facts_source_id_fkey` constraint. Same psql input run directly
against the same database produced the FK; the difference was the
unsafe() pipeline, not the SQL itself.

Splitting the FK into a separate ALTER TABLE inside a DO block makes
the constraint declaration explicit and idempotent: the named
constraint either exists or it doesn't, the ALTER is a no-op on
re-runs, and the failure mode is loud rather than silently leaving
a CASCADE-less foreign key behind.

Without this fix, deleting a source row leaves orphaned facts rows
(test/e2e/facts-cross-source-isolation.test.ts CASCADE-on-sources-
delete case caught it). With this fix the constraint is in place,
the cascade fires, and both PG + PGLite e2e suites stay green.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.31 test: update phase-count assertions for the new consolidate phase

Three e2e/unit tests pinned the cycle phase count or order, all now
updated to reflect v0.31's 10-phase cycle:

- test/e2e/dream-cycle-eight-phase-pglite.test.ts:
  describe rename "8-phase cycle" → "10-phase cycle"; ALL_PHASES
  expectation extended to include 'consolidate' (between patterns +
  embed) and 'purge' (the v0.26.5 addition that was already in
  ALL_PHASES but missing from the test's assertion list). totals
  match adds the new facts_consolidated + consolidate_takes_written
  fields plus the pre-existing purged_sources_count + purged_pages_count
  that should have been added when v0.26.5 landed.

- test/e2e/cycle.test.ts: dry-run full cycle now expects
  report.phases.length === 10 (was 9).

- test/core/cycle.serial.test.ts: yieldBetweenPhases hook count + full
  cycle phases.length both updated 9 → 10. Comments call out the
  v0.31 addition lineage so the next person to add a phase sees the
  precedent.

These are mechanical assertion bumps. The tests pass against the
updated assertions on PGLite and Postgres.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.31 fix(test): truncate facts table between e2e describe blocks

setupDB() truncates ALL_TABLES between every describe block's
beforeAll() hook. The list missed the new v0.31 facts table, so
facts seeded by an earlier describe block leaked into Garry's
Separation Test on Postgres — listFactsByEntity('travel') returned
2 rows instead of 1 because a prior facts-context-injection test had
also seeded a 'travel' fact.

Adding 'facts' to the truncate list (before 'pages' to respect FK
ordering) makes every describe-block start from an empty facts table.

Pinned by re-running the e2e file ordering that originally caught it
(facts-recall-render → cross-source-isolation → serve-http-meta →
context-injection → separation-postgres → facts-forget) — 13 pass /
0 fail after the fix.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.31 test: meta-hook cache + Postgres consolidate phase coverage

Two net-new test files filling real coverage gaps the earlier sweep missed:

- test/facts-meta-cache.test.ts (5 cases) — pins the eD3/eD10 cache
  contract that the dispatcher relies on. 30s TTL hit path, post-bump
  fresh-query, scoped invalidation (bump for sess-A leaves sess-B cache
  warm — closes the cross-source leak risk codex F5 originally surfaced
  on the recall payload), facts-self ops skip injection (anti-loop on
  recall / extract_facts / forget_fact), distinct allow-lists produce
  distinct cache entries.

- test/e2e/cycle-consolidate-postgres.test.ts (3 cases) — Postgres
  parity for the dream-cycle consolidate phase. Mirrors the PGLite
  unit test but exercises the real postgres-engine codepaths: sql.begin
  transactions, advisory locks on insertFact's entity-slug dedup window,
  unsafe('::vector') casts on findCandidateDuplicates ordering,
  addTakesBatch postgres-js unnest path. Happy path (4 facts → 1 take +
  all consolidated_into set), age-threshold skip, dry-run no-write.

All 5 unit + 3 e2e tests pass. Closes the unit-only gap on the
consolidate phase (was only PGLite-tested) and pins meta-cache
invariants the dispatcher depends on.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.31 fix: thread auth + sourceId, JSON-shape every error envelope

Three bugs surfaced during the full e2e sweep that all trace back to my
v0.31 dispatch refactor (D12/eE1) silently dropping auth threading +
non-OperationError exceptions emitting plain strings:

1. **HTTP MCP transport lost ctx.auth.** Refactoring serve-http.ts to call
   dispatchToolCall meant auth had to come through DispatchOpts, but the
   field didn't exist yet. Every HTTP whoami call returned
   `unknown_transport` because ctx.auth was undefined. Added `auth?:
   AuthInfo` to DispatchOpts, plumbed it through buildOperationContext,
   and updated serve-http.ts:816 to pass `auth: authInfo` alongside
   sourceId/takesHoldersAllowList. Pinned by sources-remote-mcp e2e
   `whoami reports oauth transport + sources_admin scope`.

2. **Non-OperationError exceptions emitted plain strings, not JSON.**
   The pre-v0.31 serve-http.ts always wrapped errors in JSON envelope
   `{error, message}`; my dispatch refactor missed the unknown-tool +
   uncaught-throw paths and emitted `Error: ${msg}` text content. Every
   caller that did `JSON.parse(content)` (sources-remote-mcp callMcp
   helper at line 104) crashed with `Unexpected identifier "Error"`.
   Both error paths in dispatchToolCall now return JSON-shaped content
   matching the OperationError pattern.

3. **Files→sources FK silently lost on rewound bootstrap path.**
   test/e2e/postgres-bootstrap.test.ts simulates a pre-v0.21 brain by
   `DROP TABLE IF EXISTS sources CASCADE` which removes
   files_source_id_fkey while leaving files.source_id intact. The v23
   migration's `ALTER TABLE files ADD COLUMN IF NOT EXISTS source_id ...
   REFERENCES sources(id) ON DELETE CASCADE` is a no-op when the column
   exists, so the FK never came back on upgrade — and any sources-remove
   afterward stopped cascading to files. Added a defensive
   `IF NOT EXISTS files_source_id_fkey ... ALTER TABLE ADD CONSTRAINT`
   block inside v23's handler. Pinned by `multi-source — cascade delete
   covers every dependent row` after running postgres-bootstrap.

Plus: src/core/preferences.ts now honors GBRAIN_HOME for
`~/.gbrain/migrations/completed.jsonl`. Without this, the doctor
exits-0 mechanical test inherits the developer machine's stale
partial-migration ledger entries (0.21.0, 0.22.4, 0.28.0, 0.29.1
prior dev work) and surfaces them as the [FAIL] minions_migration check.
GBRAIN_HOME-scoped tempdir per test now isolates this state cleanly.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.31 chore: scrub personal references from public artifacts

Per the CLAUDE.md privacy rule on `Garry's Separation Test`, replace
personally-coded references in v0.31 artifacts with neutral examples:

- CHANGELOG.md v0.31 entry: rename "Garry's Separation Test" header to
  "The cross-session test" + drop the "topic-2659/topic-1941, 7 AM/2 PM,
  flying to Tokyo" narrative.
- src/commands/migrations/v0_31_0.ts feature pitch: same scrub.
- test/facts-separation-pglite.test.ts + test/e2e/facts-separation-postgres.test.ts:
  rename describe blocks; replace specific topic-NNNN session ids with
  session-A / session-B; replace personal sample fact with
  "sample event Tuesday".
- src/core/facts/extract.ts extractor system prompt example slugs:
  people/sam-altman → people/alice-example; companies/anthropic → companies/acme.
- src/core/entities/resolve.ts comment: Sam Altman → Alice Example.
- All v0.31 test fixtures: people/sam → people/alice-example,
  Sam Altman → Alice Example, sam-the-cofounder → alice-the-cofounder.
  Test names referencing real-world entities replaced with neutral slugs.

Pre-existing references to "Garry" elsewhere in CHANGELOG (v0.17, v0.19,
v0.21+ entries) are untouched — that's a separate scope from this v0.31
ship.

Plus: the truncate fix for the Bun-script-induced syntax error in
test/e2e/mechanical.test.ts (cliEnv arrow function had ", 30_000)" tacked
onto its closing brace by the bulk-add-timeouts script — repaired to a
clean function definition).

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.31 fix(test): bump E2E phase-count assertions for 11-phase cycle

Two E2E tests still asserted the v0.31 pre-merge 10-phase shape
(consolidate inserted, but recompute_emotional_weight from v0.29 not yet
absorbed). With master's v0.29 work merged in, the cycle is now 11 phases:
lint → backlinks → sync → synthesize → extract → patterns →
recompute_emotional_weight → consolidate → embed → orphans → purge.

- test/e2e/cycle.test.ts: 10 → 11
- test/e2e/dream-cycle-eight-phase-pglite.test.ts: ALL_PHASES + dry-run order

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.31 fix(merge): close brace between v44 and v45 migration objects

The v0.30.2 merge resolution stitched master's v40-v44 migrations onto
HEAD's v45 (facts hot memory) migration but lost the closing `},` between
v44 and v45. tsc caught it as TS1136 Property assignment expected at
migrate.ts:2188.

This is a one-line bracket fix; the rest of the merge resolution is
correct and tests pass.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.31 fix: put_page cliHints + buildPlan v0.31.0 in skippedFuture

Two unit-test failures surfaced after the v0.30.2 merge:

1. operations.ts: put_page had `cliHints: { name: 'put', positional: ['stdin'] }`
   from earlier v0.31 development. The parity test enforces that every name
   in `positional` is a real param. Restored master's correct shape:
   `{ name: 'put', positional: ['slug'], stdin: 'content' }`.

2. test/apply-migrations.test.ts: the H9 regression tests pin the exact
   skippedFuture list. Adding v0.31.0 to the registry meant the list grew
   by one. Updated both `expect(...).toEqual([...])` assertions.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.31 docs: clarify consolidate is 11th phase + regen llms-full.txt

CHANGELOG.md narrative said "new 10th phase consolidate"; with v0.29's
recompute_emotional_weight already on master, consolidate is the 11th phase
(between recompute and embed). Schema migration is v45, not v40, after the
merge resolution renumbered it to clear master's v40-v44.

llms-full.txt regenerated to reflect the README's 11-phase dream-cycle
phrasing (the build-llms test enforces commit-time parity).

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

---------

Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
