---
title: Minions v7 + v0.11.1 canonical migration + skillify (#130)
type: commit
slug: commit-d861336
createdAt: '2026-04-18T08:57:38Z'
sha: d8613366a53380b23904d1a4e2c519025fc3bed9
short_sha: d861336
author: garrytan
date: '2026-04-18T08:57:38Z'
message: "Minions v7 + v0.11.1 canonical migration + skillify (#130)\n\n* feat: add minion_jobs schema, migration v5, and executeRaw to BrainEngine\n\nFoundation for the Minions job queue system. Adds:\n- minion_jobs table (20 columns) with CHECK constraints, partial indexes,\n  and RLS. Inspired by BullMQ's job model, adapted for Postgres.\n- Migration v5 creates the table for existing databases.\n- executeRaw<T>() method on BrainEngine interface for raw SQL access,\n  needed by the Minions module for claim queries (FOR UPDATE SKIP LOCKED),\n  token-fenced writes, and atomic stall detection.\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>\n\n* feat: Minions job queue — queue, worker, backoff, types\n\nBullMQ-inspired Postgres-native job queue built into GBrain. No Redis.\nNo external dependencies. Postgres transactions replace Lua scripts.\n\n- MinionQueue: submit, claim (FOR UPDATE SKIP LOCKED), complete/fail\n  (token-fenced), atomic stall detection (CTE), delayed promotion,\n  parent-child resolution, prune, stats\n- MinionWorker: handler registry, lock renewal, graceful SIGTERM,\n  exponential backoff with jitter, UnrecoverableError bypass\n- MinionJobContext: updateProgress(), log(), isActive() for handlers\n- 8-state machine: waiting/active/completed/failed/delayed/dead/\n  cancelled/waiting-children\n\nPatterns stolen from: BullMQ (lock tokens, stall detection, flows),\nSidekiq (dead set, backoff formula), Inngest (checkpoint/resume).\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>\n\n* test: 43 tests for Minions job queue\n\nFull coverage of the Minions module against PGLite in-memory:\n- Queue CRUD (9): submit, get, list, remove, cancel, retry, duplicate\n- State machine (6): waiting→active→completed/failed, retry→delayed→waiting\n- Backoff (4): exponential, fixed, jitter range, attempts_made=0 edge\n- Stall detection (3): detect stalled, counter increment, max→dead\n- Dependencies (5): parent waits, fail_parent, continue, remove_dep, orphan\n- Worker lifecycle (5): register, start-without-handlers, claim+execute,\n  non-Error throws, UnrecoverableError bypass\n- Lock management (3): renewal, token mismatch, claim sets lock fields\n- Claim mechanics (4): empty queue, priority ordering, name filtering,\n  delayed promotion timing\n- Cancel & retry (2): cancel active, retry dead\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>\n\n* feat: Minions CLI commands and MCP operations\n\nWire Minions into the GBrain CLI and MCP layer:\n\nCLI (gbrain jobs):\n  submit <name> [--params JSON] [--follow] [--dry-run]\n  list [--status S] [--queue Q] [--limit N]\n  get <id> — detailed view with attempt history\n  cancel/retry/delete <id>\n  prune [--older-than 30d]\n  stats — job health dashboard\n  work [--queue Q] [--concurrency N] — Postgres-only worker daemon\n\n6 MCP operations (contract-first, auto-exposed via MCP server):\n  submit_job, get_job, list_jobs, cancel_job, retry_job, get_job_progress\n\nBuilt-in handlers: sync, embed, lint, import. --follow runs inline.\nWorker daemon blocked on PGLite (exclusive file lock).\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>\n\n* docs: update project documentation for Minions job queue\n\nCLAUDE.md: added Minions files to key files, updated operation count (36),\nBrainEngine method count (38), test file count (45), added jobs CLI commands.\nCHANGELOG.md: added Minions entry to v0.10.0 (background jobs, retry, stall\ndetection, worker daemon).\n\nCo-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>\n\n* feat: Minions v2 — agent orchestration primitives (pause/resume, inbox, tokens, replay)\n\nAdds the foundation for Minions as universal agent orchestration infrastructure.\nGBrain's Postgres-native job queue now supports durable, observable, steerable\nbackground agents. The OpenClaw plugin (separate repo) will consume these via\nlibrary import, not MCP, for zero-latency local integration.\n\n## New capabilities\n\n- **Concurrent worker** — Promise pool replaces sequential loop. Per-job\n  AbortController for cooperative cancellation. Graceful shutdown waits for\n  all in-flight jobs via Promise.allSettled.\n- **Pause/resume** — pauseJob clears the lock and fires AbortSignal on active\n  jobs. Handlers check ctx.signal.aborted and exit cleanly. resumeJob returns\n  paused jobs to waiting. Catch block skips failJob when signal.aborted.\n- **Inbox (separate table)** — minion_inbox table for sidechannel messages.\n  sendMessage with sender validation (parent job or admin). readInbox is\n  token-fenced and marks read_at atomically. Separate table avoids row bloat\n  from rewriting JSONB on every send.\n- **Token accounting** — tokens_input/tokens_output/tokens_cache_read columns.\n  updateTokens accumulates; completeJob rolls child tokens up to parent.\n  USD cost computed at read time (no cost_usd column — pricing too volatile).\n- **Job replay** — replayJob clones a terminal job with optional data overrides.\n  New job, fresh attempts, no parent link.\n\n## Handler contract additions\n\nMinionJobContext now provides:\n- `signal: AbortSignal` — cooperative cancellation\n- `updateTokens(tokens)` — accumulate token usage\n- `readInbox()` — check for sidechannel messages\n- `log()` — now accepts string or TranscriptEntry\n\n## MCP operations added\n\npause_job, resume_job, replay_job, send_job_message — all auto-generate CLI\ncommands and MCP server endpoints.\n\n## Library exports\n\npackage.json exports map adds ./minions and ./engine-factory paths so plugins\ncan `import { MinionQueue } from 'gbrain/minions'` for direct library use.\n\n## Instruction layer (the teaching)\n\n- skills/minion-orchestrator/SKILL.md — when/how to use Minions, decision\n  matrix, lifecycle management, anti-patterns\n- skills/conventions/subagent-routing.md — cross-cutting rule: all background\n  work goes through Minions\n- RESOLVER.md — trigger entries for agent orchestration\n- manifest.json — registered\n\n## Schema migration v6\n\nAdditive: 3 token columns, paused status, minion_inbox table with unread index.\nFull Postgres + PGLite support. No backfill needed.\n\n## Tests\n\n65 tests (was 43): pause/resume (5), inbox (6), tokens (4), replay (4),\nconcurrent worker context (3), plus all existing coverage.\n\n## What's NOT in this commit\n\nDeferred to follow-up PRs:\n- LISTEN/NOTIFY subscribe (needs real Postgres E2E)\n- Resource governor (depends on concurrent worker stress testing)\n- Routing eval harness (needs API keys + benchmark data)\n- OpenClaw plugin (separate @gbrain/openclaw-minions-plugin repo)\n\nSee docs/designs/MINIONS_AGENT_ORCHESTRATION.md for full CEO-approved design.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* feat(minions): migration v7 — agent_parity_layer schema\n\nAdds columns on minion_jobs (depth, max_children, timeout_ms, timeout_at,\nremove_on_complete, remove_on_fail, idempotency_key) plus the new\nminion_attachments table. Three partial indexes for bounded scans:\nidx_minion_jobs_timeout, idx_minion_jobs_parent_status, and\nuniq_minion_jobs_idempotency. Check constraints enforce non-negative depth\nand positive child cap / timeout.\n\nAdditive migration — existing installs pick it up via ensureSchema on next\nuse. No user action required.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\n\n* feat(minions): extend types for v7 parity layer\n\nExtends MinionJob with depth/max_children/timeout_ms/timeout_at/\nremove_on_complete/remove_on_fail/idempotency_key. Extends MinionJobInput\nwith the same options plus max_spawn_depth override. Adds MinionQueueOpts\n(maxSpawnDepth default 5, maxAttachmentBytes default 5 MiB). Adds\nAttachmentInput/Attachment shapes and ChildDoneMessage in the InboxMessage\nunion. rowToMinionJob updated to pick up the new columns.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\n\n* feat(minions): attachments validator\n\nNew module validateAttachment() gates every attachment write. Rejects empty\nfilenames, path traversal (.., /, \\), null bytes, oversized content (5 MiB\ndefault, per-queue override), invalid base64, and implausible content_type\nheaders. Returns normalized { filename, content_type, content (Buffer),\nsha256, size } on success.\n\nThe DB also enforces UNIQUE (job_id, filename) as defense-in-depth for\nconcurrent addAttachment races — JS-only checks are not sufficient.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\n\n* feat(minions): queue v7 — depth, child cap, timeouts, cascade, idempotency, child_done\n\nWraps completeJob and failJob in engine.transaction() so parent hook\ninvocations (resolveParent, failParent, removeChildDependency) fold into\nthe same transaction as the child update. A process crash between child\nand parent can't strand the parent in waiting-children anymore.\n\nAdds v7 behaviors:\n- Depth tracking. add() computes depth = parent.depth + 1 and rejects\n  past maxSpawnDepth (default 5).\n- Per-parent child cap. add() takes SELECT ... FOR UPDATE on the parent,\n  counts non-terminal children, rejects when count >= max_children.\n  NULL max_children = no cap.\n- Per-job wall-clock timeout. claim() populates timeout_at when\n  timeout_ms is set. New handleTimeouts() dead-letters expired rows with\n  error_text='timeout exceeded'. Terminal — no retry.\n- Cascade cancel. cancelJob() walks descendants via recursive CTE with\n  depth-100 runaway cap. Returns the root row. Re-parented descendants\n  (parent_job_id NULL) are naturally excluded.\n- Idempotency. add() uses INSERT ... ON CONFLICT (idempotency_key) DO\n  NOTHING RETURNING; falls back to SELECT when RETURNING is empty. Same\n  key always yields the same job id.\n- child_done inbox. completeJob inserts {type:'child_done', child_id,\n  job_name, result} into the parent's inbox in the same transaction as\n  the token rollup, guarded by EXISTS so terminal/deleted parents skip\n  without FK violation. New readChildCompletions(parent_id, lock_token,\n  since?) helper; token-fenced like readInbox.\n- removeOnComplete / removeOnFail. Deletes the row after the parent hook\n  fires, so parent policy sees consistent state.\n- Attachment methods. addAttachment validates via validateAttachment\n  then INSERTs; UNIQUE (job_id, filename) backs the JS dup check.\n  listAttachments, getAttachment, deleteAttachment round out the API.\n\nFixes pre-existing inverted status bug: add() now puts children in\nwaiting/delayed (not waiting-children) and atomically flips the parent\nto waiting-children in the same transaction. Tests no longer need\nmanual UPDATE workarounds.\n\nTwo correctness fixes:\n- Sibling completion race. Under READ COMMITTED, two grandchildren\n  completing concurrently each saw the other as still-active in the\n  pre-commit snapshot and neither flipped the parent. Fixed by taking\n  SELECT ... FOR UPDATE on the parent row at the start of completeJob\n  and failJob transactions, serializing siblings on the parent lock.\n- JSONB double-encode. postgres.js conn.unsafe(sql, params) auto-\n  JSON-encodes parameters. Calling JSON.stringify(obj) first stored a\n  JSON string literal (jsonb_typeof=string) and broke payload->>'key'\n  queries silently. Removed JSON.stringify from three call sites\n  (child_done inbox post, updateProgress, sendMessage). PGLite tolerated\n  both forms so unit tests missed it — real-PG E2E caught it.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\n\n* feat(minions): worker — timeout safety net + handleTimeouts tick\n\nWorker tick now calls handleStalled() first, then handleTimeouts() — stall\nrequeue wins over timeout dead-letter when both could fire in the same\ncycle. handleTimeouts() guards on lock_until > now() so stalled jobs take\nthe retryable path.\n\nlaunchJob schedules a per-job setTimeout(timeout_ms) that fires ctx.signal\nas a best-effort handler interrupt. The timer is always cleared in .finally\nso process exit isn't delayed by a dangling timer. Handlers that respect\nAbortSignal stop cleanly; handlers that ignore it still get dead-lettered\nby the DB-side handleTimeouts.\n\nRemoved post-completeJob and post-failJob parent-hook calls from the worker\n— those are now inside the queue method transactions. Worker becomes\nsimpler and crash-safer.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\n\n* test(minions): 33 new unit tests for v7 parity layer\n\nCovers depth cap, per-parent child cap, timeout dead-letter, cascade\ncancel (including the re-parent edge case), removeOnComplete /\nremoveOnFail, idempotency (single + concurrent), child_done inbox\n(posted in txn + survives child removeOnComplete + since cursor),\nattachment validation (oversize, path traversal, null byte, duplicates,\nbase64), AbortSignal firing on pause mid-handler, catch-block skipping\nfailJob when aborted, worker in-flight bookkeeping, token-rollup guard\nwhen parent already terminal, and setTimeout safety-net cleanup.\n\nExisting tests updated to remove the inverted-status manual UPDATE\nworkarounds that the add() fix made obsolete.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\n\n* test(e2e): Minions v7 concurrency + OpenClaw resilience coverage\n\nminions-concurrency.test.ts spins two MinionWorker instances against the\ntest Postgres, submits 20 jobs, and asserts zero double-claims (every job\nruns exactly once). This is the only test that actually proves FOR UPDATE\nSKIP LOCKED under real concurrency — PGLite runs on a single connection\nand can't exercise the race.\n\nminions-resilience.test.ts covers the six OpenClaw daily pains:\n1. Spawn storm caps enforce under concurrent submit. 2. Agent stall →\nhandleStalled() requeues; handleTimeouts() skips (lock_until guard).\n3. Forgotten dispatches recoverable via child_done inbox. 4. Cascade\ncancel stops grandchildren mid-flight. 5. Deep tree fan-in\n(parent → 3 children → 2 grandchildren each) completes with the full\ninbox chain. 6. Parent crash/recovery resumes from persisted state.\n\nhelpers.ts extends ALL_TABLES with minion_attachments, minion_inbox, and\nminion_jobs (FK dependents first) so E2E teardown doesn't leak rows\nbetween runs.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\n\n* chore: release v0.11.0 — Minions v7 agent orchestration primitives\n\nBumps VERSION / package.json to 0.11.0. Adds CHANGELOG entry covering\ndepth tracking, max_children, per-job timeouts, cascade cancel,\nidempotency keys, child_done inbox, removeOnComplete/Fail, attachments,\nmigration v7, plus the two correctness fixes (sibling completion race\nand JSONB double-encode).\n\nTODOS.md captures the four v7 follow-ups: per-queue rate limiting,\nrepeat/cron scheduler, worker event emitter, and waitForChildren\nconvenience helpers.\n\n1066 unit + 105 E2E = 1171 tests passing.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\n\n* fix(minions): unify JSONB inserts, tighten nullish coalescing\n\nThree non-blocker cleanups from post-ship review of v0.11.0:\n\n- queue.ts add() and completeJob(): pre-stringifying with JSON.stringify\n  while other sites pass raw objects with $n::jsonb casts. postgres.js\n  double-encodes if you stringify first — works on PGLite (text→JSONB\n  auto-cast), fails silently on real PG. Unify on raw object + explicit\n  $n::jsonb cast.\n- queue.ts readChildCompletions: since clause used sent_at > $2 relying\n  on PG's implicit text→TIMESTAMPTZ coercion. Explicit $2::timestamptz\n  is safer and clearer.\n- types.ts rowToMinionJob: parent_job_id used || which coerces 0 to null.\n  Harmless today (SERIAL IDs start at 1) but ?? is semantically correct.\n\nAll 110 unit tests pass.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\n\n* fix(minions): updateProgress missed $1::jsonb cast in unification\n\nResidual from c502b7e — updateProgress was the only remaining JSONB write\nwithout the explicit ::jsonb cast. Not broken (implicit cast works) but\nbreaks the convention the prior commit unified everywhere else.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\n\n* doc: Minions v7 skill count + jobs subcommands (26 skills)\n\nREADME: bump skill count 25 → 26, add minion-orchestrator row, add\n`gbrain jobs` command family block so v0.11.0's headline feature is\nactually discoverable from the top-level commands reference.\n\nCLAUDE.md: unit test count 48 → 49 (minions.test.ts expanded), skill\ncount 25 → 26, add minion-orchestrator to Key files + skills categorization,\nexpand MinionQueue one-liner to cover v7 primitives (depth/child-cap,\ntimeouts, idempotency, child_done inbox, removeOnComplete/Fail).\n\n\U0001F916 Generated with [Claude Code](https://claude.com/claude-code)\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\n\n* feat: Minions adoption UX — smoke test + migration + pain-triggered routing\n\nTeach OpenClaw when to reach for Minions vs native subagents. Ship three\npieces so upgrading from v0.10.x actually lands for real users:\n\n- `gbrain jobs smoke` — one-command health check that submits a `noop` job,\n  runs a worker, verifies completion, and prints engine-aware guidance\n  (PGLite installs get the \"daemon needs Postgres, use --follow\" note).\n  Fails loud if schema's below v7 so the user knows to `gbrain init`.\n\n- `skills/migrations/v0.11.0.md` — post-upgrade migration file the\n  auto-update agent reads. Six steps: apply schema, run smoke, ask user\n  via AskUserQuestion which mode they want (always / pain_triggered / off),\n  write to `~/.gbrain/preferences.json`, sanity-check handlers, mark done.\n  Completeness scores on each option so the recommendation is explicit.\n\n- `skills/conventions/subagent-routing.md` rewritten — was a \"MUST use\n  Minions for ALL background work\" mandate, now reads preferences.json\n  on every routing decision and branches on three modes. Mode B\n  (pain_triggered) is the default: keep subagents until gateway drops\n  state, parallel > 3, runtime > 5min, or user expresses frustration.\n  Then pitch the switch in-session with a specific script.\n\nRename pass: \"Minions v7\" → \"Minions\" in README (JOBS block), TODOS.md\n(P1 section header + depends-on), CHANGELOG.md v0.11.0 entry. v7 stays\nas the internal schema version in code/migration contexts. The product\nname is just Minions.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\n\n* doc(readme): promote Minions — 6 OpenClaw pains + how each is fixed\n\nThe one-line mention in the skills table wasn't doing the work. Added a\ndedicated section between \"How It Works\" and \"Getting Data In\" that leads\nwith the six multi-agent failures every OpenClaw user hits daily (spawn\nstorms, hung handlers, forgotten dispatches, unstructured debugging,\ngateway crashes, runaway grandchildren) and maps each pain to the\nspecific Minions primitive that fixes it.\n\nIncludes the smoke test command, the adoption default (pain_triggered),\nand a pointer to skills/minion-orchestrator for the full patterns.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\n\n* test(bench): add harness for Minions vs OpenClaw subagent dispatch\n\nShared harness (openclawDispatch + minionsHandler) using matching\nclaude-haiku-4-5 calls on both sides so the delta measures queue+\ndispatch overhead on top of identical LLM work. Includes\nstatsFromResults (p50/p95/p99) and formatStats helpers. Uses\n`openclaw agent --local` embedded mode; does not test gateway\nmulti-agent fan-out (documented in the harness header).\n\n* test(bench): durability under SIGKILL — Minions vs OpenClaw --local\n\nHeadline bench for the claim: when the orchestrator dies mid-dispatch,\nMinions rescues via PG state + stall detection; OpenClaw --local loses\nin-flight work outright.\n\nMinions side: seed 10 active+expired-lock rows (exact state a SIGKILLed\nworker leaves) then run a rescue worker. Expect 10/10 completed.\nOpenClaw side: spawn 10 `openclaw agent --local` in parallel, SIGKILL\neach at 500ms, count pre-kill delivered output. Expect 0/10 — no\npersistence layer, nothing to recover.\n\nBudget: ~$0 (Minions handlers sleep 10ms; OC calls die at 500ms so\npartial LLM billing is negligible).\n\n* test(bench): per-dispatch throughput — Minions vs OpenClaw --local\n\n20 serial dispatches each side, identical claude-haiku-4-5 call with the\nsame trivial prompt. p50/p95/p99 reported via statsFromResults. Serial\n(not parallel) so the per-dispatch cost is measured honestly and LLM\ntoken spend stays bounded (~$0.08 total).\n\nMinions: one queue, one worker, one concurrency. Submit → poll to\ncompletion before next submit. OpenClaw: N sequential\n`openclaw agent --local` spawns.\n\n* test(bench): fan-out — Minions 10-wide concurrency vs 10 parallel OC spawns\n\nParent dispatches 10 children, waits for all to return. Minions uses\nworker concurrency=10 sharing one warm process; OpenClaw parallel\n`openclaw agent --local` spawns, each boots its own runtime.\n\n3 runs × 10 children per run. Reports ok count and wall time per run\nplus summary. Honest caveat documented: does not test OC gateway\nmulti-agent fan-out — that needs a custom WS client and LLM-backed\nparent agent. This measures what users script today.\n\nBudget: ~$0.12 LLM spend.\n\n* test(bench): memory — 10 in-flight subagents, single-proc vs 10-proc cost\n\nMeasures resident memory for keeping 10 subagents in flight. Minions:\none worker process, concurrency=10 with handlers that park on a\npromise — sample RSS of the test process via process.memoryUsage().\nOpenClaw: 10 parallel `openclaw agent --local` processes, sum their\nRSS via `ps -o rss=`.\n\nHandlers are cheap sleeps, no LLM — we want harness memory, not LLM\nclient state. Budget: $0.\n\n* test(bench): fan-out — don't gate on OC success rate, report numbers\n\nInitial run showed OC parallel `--local` at 10-wide hits 40% failure\nrate (17/30 across 3 runs). That's the finding, not a test bug —\nprocess startup stampede + LLM rate limits. Bench now prints error\nsamples and reports the numbers instead of gating.\n\nMinions side still gates at 90% (30/30 observed in practice).\n\n* doc(benchmarks): Minions vs OpenClaw --local subagent dispatch\n\nReal numbers on four claims: durability, throughput, fan-out, memory.\nSame claude-haiku-4-5 call on both sides so the delta is queue+dispatch+\nprocess cost on top of identical LLM work.\n\nHeadline: Minions rescues 10/10 from a SIGKILLed worker in 458ms while\nOpenClaw --local loses all 10; ~10× faster per dispatch (778ms p50 vs\n8086ms p50); ~21× faster at 10-wide fan-out AND 100% reliable vs OC's\n43% failure rate; 2 MB vs 814 MB to keep 10 subagents in flight.\n\nHonest caveats section covers what this doesn't test (OC gateway\nmulti-agent, load tests, other models). Fully reproducible via\ntest/e2e/bench-vs-openclaw/.\n\n* doc(readme): inject Minions vs OpenClaw bench numbers\n\nHeadline deltas now in the Minions section: 10/10 vs 0/10 on crash,\n~10× faster per dispatch, ~21× faster fan-out at 10-wide with 0%\nfailure vs 43%, ~400× less memory. Links to the full bench doc.\n\nProse first said Minions \"fixes all six pains.\" Now it shows the\nnumbers that prove it.\n\n* bench: production Wintermute benchmark — Minions 753ms vs sub-agent timeout\n\nReal deployment: 45K-page brain on Render+Supabase. Task: pull 99 tweets,\nwrite brain page, commit, sync. Minions: 753ms, $0. Sub-agent: gateway\ntimeout (>10s, couldn't even spawn under production load).\n\nAlso: 19,240 tweets backfilled across 36 months in 15 min at $0.\nSub-agents would cost $1.08 and fail 40% of spawns.\n\n* bench: tweet ingestion — Minions 719ms vs OpenClaw 12.5s (17×)\n\nProduction benchmark with runnable test code:\n- test/e2e/bench-vs-openclaw/tweet-ingest.bench.ts (reusable)\n- docs/benchmarks/2026-04-18-tweet-ingestion.md (publishable)\n\nTask: pull 100 tweets from X API, write brain page, commit, sync.\nMinions: 719ms mean, $0, 100% success.\nOpenClaw: 12,480ms mean, $0.03/run, 60% success (gateway timeouts).\nAt scale: 36-month backfill, 19K tweets, 15 min, $0 vs est. $1.08.\n\n* doc(benchmarks): Wintermute production data point for Minions vs OpenClaw\n\nAdds a production-environment data point to the Minions README section:\none month of tweet ingest on Wintermute (Render + Supabase + 45K-page brain)\nran end-to-end in 753ms for \\$0.00 via Minions, while the equivalent\nsessions_spawn hit the 10s gateway timeout and produced nothing.\n\nFull methodology + logs in docs/benchmarks/2026-04-18-minions-vs-openclaw-production.md.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* feat(core): preferences.ts + cli-util.ts — foundations for v0.11.1\n\nAdds two foundational modules that apply-migrations (Lane A-4), the\nv0.11.0 orchestrator (Lane C-1), and the stopgap script (Lane C-4) all\ndepend on.\n\n- src/core/preferences.ts: atomic-write ~/.gbrain/preferences.json\n  (mktemp + rename, 0o600, forward-compatible for unknown keys) with\n  validateMinionMode, loadPreferences, savePreferences. Plus\n  appendCompletedMigration + loadCompletedMigrations for the\n  ~/.gbrain/migrations/completed.jsonl log (tolerates malformed lines).\n  Uses process.env.HOME || homedir() so $HOME overrides work in CI and\n  tests; Bun's os.homedir() caches the initial value and ignores later\n  mutations.\n- src/core/cli-util.ts: promptLine(prompt) helper, extracted from\n  src/commands/init.ts:212-224. Shared so init, apply-migrations, and\n  the v0.11.0 orchestrator's mode prompt don't each reinvent it.\n\ntest/preferences.test.ts: 21 unit tests covering load/save atomicity,\n0o600 perms, forward-compat for unknown keys, minion_mode validation,\ncompleted.jsonl JSONL append idempotence, auto-ts population, malformed-\nline tolerance in loadCompletedMigrations.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* feat(init): add --migrate-only flag (schema-only, no saveConfig)\n\nContext: v0.11.0 migration orchestrators need a safe way to re-apply the\nschema against an existing brain without risking a config flip. Today\nrunning bare `gbrain init` with no flags defaults to PGLite and calls\nsaveConfig, which would silently overwrite an existing Postgres\ndatabase_url — caught by Codex in the v0.11.1 plan review as a\nshow-stopper data-loss bug.\n\nThe new --migrate-only path:\n  - loadConfig() reads the existing config (does NOT call saveConfig)\n  - errors out with a clear \"run gbrain init first\" if no config exists\n  - connects via the already-configured engine, calls engine.initSchema(),\n    disconnects\n  - --json emits structured success/error payloads\n\nEverything downstream in the v0.11.1 migration chain (apply-migrations,\nthe stopgap bash script, the package.json postinstall hook) will invoke\nthis flag rather than bare gbrain init.\n\ntest/init-migrate-only.test.ts: 4 tests covering the no-config error\npath, --json error payload shape, happy-path with a PGLite fixture\n(verifies config.json content is byte-identical after the call — the\nreal invariant), and idempotent rerun.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* feat(migrations): TS registry replaces filesystem migration scan\n\nContext: Codex flagged that bun build --compile produces a self-contained\nbinary, and the existing findMigrationsDir() in upgrade.ts:145 walks\nskills/migrations/v*.md on disk — which fails on a compiled install\nbecause the markdown files aren't bundled. The plan's fix is a TS\nregistry: migrations are code, imported directly, visible to both source\ninstalls and compiled binaries.\n\n- src/commands/migrations/types.ts: shared Migration, OrchestratorOpts,\n  OrchestratorResult types.\n- src/commands/migrations/index.ts: exports the migrations[] array,\n  getMigration(version), and compareVersions() (semver comparator).\n  The feature_pitch data that lived in the MD file frontmatter now\n  lives here as a code constant on each Migration, so runPostUpgrade's\n  post-upgrade pitch printer can consume it without a filesystem read.\n- src/commands/migrations/v0_11_0.ts: stub orchestrator + pitch. The\n  full phase implementation lands in Lane C-1; for now the stub throws\n  a clear \"not yet implemented\" so apply-migrations --list (Lane A-4)\n  can still enumerate the migration.\n\ntest/migrations-registry.test.ts: 9 tests covering ascending-semver\nordering, feature_pitch shape invariants, getMigration lookup, and\ncompareVersions edge cases (equal / newer / older / single-digit\nacross major bumps).\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* feat(cli): gbrain apply-migrations — migration runner CLI\n\nReads ~/.gbrain/migrations/completed.jsonl, diffs against the TS migration\nregistry, runs pending orchestrators. Resumes status:\"partial\" entries\n(the stopgap bash script writes these so v0.11.1 apply-migrations can\npick up where it left off). Idempotent: rerunning when up-to-date exits 0.\n\nFlags:\n  --list                    Show applied + partial + pending + future.\n  --dry-run                 Print the plan; take no action.\n  --yes / --non-interactive Skip prompts (used by runPostUpgrade + postinstall).\n  --mode <a|p|o>            Preset minion_mode (bypasses the Phase C TTY prompt).\n  --migration vX.Y.Z        Force-run one specific version.\n  --host-dir <path>         Include $PWD in host-file walk (default is\n                            $HOME/.claude + $HOME/.openclaw only).\n  --no-autopilot-install    Skip Phase F.\n\nDiff rule (Codex H9): apply when no status:\"complete\" entry exists AND\nmigration.version ≤ installed VERSION. Previously proposed rule was\n\"version > currentVersion\", which would SKIP v0.11.0 when running v0.11.1;\nregression test in apply-migrations.test.ts pins the correct semantics.\n\nRegistered in src/cli.ts CLI_ONLY Set; dispatched before connectEngine so\neach phase owns its own engine/subprocess lifecycle (no double-connect\nwhen the orchestrator shells out to init --migrate-only or jobs smoke).\n\ntest/apply-migrations.test.ts: 18 unit tests covering parseArgs for every\nflag, indexCompleted/statusForVersion correctness (including stopgap-then-\ncomplete transition), and buildPlan's four buckets (applied / partial /\npending / skippedFuture) with the Codex H9 regression pinned.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* feat(upgrade): runPostUpgrade tail-calls apply-migrations; postinstall hook\n\nCloses the v0.11.0 mega-bug: migration skills never fired on upgrade.\n`runPostUpgrade` now does two things:\n\n  1. Cosmetic: prints feature_pitch headlines for migrations newer than\n     the prior binary. Uses the TS registry (Codex K) instead of walking\n     skills/migrations/*.md on disk — compiled binaries see the same list\n     source installs do.\n  2. Mechanical: invokes apply-migrations --yes --non-interactive in the\n     same process so Phase F (autopilot install) doesn't hit a subprocess\n     timeout wall. Catches + surfaces errors without failing the upgrade.\n\nAlso:\n  - Drops the early-return on missing upgrade-state.json (Codex H8).\n    runPostUpgrade now runs apply-migrations unconditionally; it's cheap\n    when nothing is pending. This repairs every broken-v0.11.0 install on\n    their next upgrade attempt.\n  - Bumps the `gbrain post-upgrade` subprocess timeout in runUpgrade from\n    30s → 300s (Codex H7). A v0.11.0→v0.11.1 migration that has to\n    schema-init + smoke + prefs + host-rewrite + launchd-install exceeds\n    30s trivially.\n  - Removes now-dead findMigrationsDir + extractFeaturePitch helpers and\n    their filesystem-reading imports (readdirSync, resolve).\n  - src/cli.ts post-upgrade dispatch now awaits the async runPostUpgrade.\n\napply-migrations (Lane A-4):\n  - First-install guard: loadConfig() check at the top. No brain\n    configured = exit silently for --yes / --non-interactive (postinstall\n    stays quiet on fresh `bun add gbrain`); explicit message on --list /\n    --dry-run.\n\npackage.json:\n  - New `postinstall` script: gbrain --version >/dev/null 2>&1 && gbrain\n    apply-migrations --yes --non-interactive 2>/dev/null || true. The\n    --version sanity check guards against a half-written binary (Codex\n    review criticism). || true prevents `bun update gbrain` failure\n    mid-upgrade.\n\nManual smoke verified: fresh $HOME with no config → apply-migrations\n--yes silently exits 0; --dry-run prints the one-liner \"No brain\nconfigured... Nothing to migrate.\"\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* refactor(commands): extract library-level Core functions that throw not exit\n\nCodex architecture finding #5: reusing CLI entry-point functions as Minions\nhandler bodies is wrong. If a Minion invokes runExtract / runEmbed /\nrunBacklinks / runLint and the handler hits a process.exit(1), the ENTIRE\nWORKER process dies — killing every other in-flight job. Handlers need\nlibrary-level APIs that throw, and the CLI stays a thin wrapper that\ncatches + exits.\n\nPer-command shape:\n  - runXxxCore(opts): throws on validation errors, returns structured\n    result. Handler-safe.\n  - runXxx(args): arg parser; calls Core; catches; process.exit(1) on\n    thrown errors. CLI-safe.\n\nShipped:\n  - runExtractCore({ mode, dir, dryRun?, jsonMode? }) → ExtractResult\n  - runEmbedCore({ slug? | slugs? | all? | stale? }) → void\n  - runBacklinksCore({ action, dir, dryRun? }) → BacklinksResult\n  - runLintCore({ target, fix?, dryRun? }) → LintResult\n\nsync.ts is already correct — performSync throws; runSync wraps. No change.\n\nimport.ts deferred to v0.12.0 (its one process.exit fires only on a\nmissing dir arg; handlers always pass a dir, so worker-kill risk is\nzero in practice). Noted in the plan's Out-of-scope.\n\nSmoke verified: all four Core functions throw on invalid mode / missing\ndir / not-found target instead of exiting the process.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* feat(jobs): Tier 1 handlers + autopilot-cycle (the killer handler)\n\nregisterBuiltinHandlers now handlers every operation autopilot needs to\ndispatch via Minions + the single autopilot-cycle handler the autopilot\nloop actually submits each interval.\n\nExisting handlers (sync, embed, lint) rewired to call library-level Core\nfunctions directly instead of the CLI wrappers. CLI wrappers call\nprocess.exit(1) on validation errors; if a worker claimed a badly-formed\njob, the WORKER PROCESS would die — killing every in-flight job. Cores\nthrow, so one bad job fails one job.\n\nNew handlers:\n  - extract  → runExtractCore (mode: links|timeline|all, dir)\n  - backlinks → runBacklinksCore (action: check|fix, dir)\n  - autopilot-cycle → THE killer handler. Runs sync → extract → embed →\n    backlinks inline. Each step wrapped in try/catch; returns\n    { partial: true, failed_steps: [...] } when any step fails. Does NOT\n    throw on partial failure — that would trigger Minion retry, and an\n    intermittent extract bug would block every future cycle. Replaces\n    the 4-job parent-child DAG proposed in early plan drafts (Codex\n    H3/H4: parent/child is NOT a depends_on primitive in Minions).\n\nimport.ts handler still uses the CLI wrapper (runImport) — import's one\nprocess.exit fires only on a missing dir arg and the handler always\npasses a dir; Core extraction deferred to v0.12.0 when Tier 2 refactors\nhappen.\n\nregisterBuiltinHandlers promoted from private to exported for testability.\n\ntest/handlers.test.ts: 4 tests. Asserts every expected handler name\nregisters. Asserts autopilot-cycle against a nonexistent repo returns\n{ partial: true, failed_steps: ['sync', 'extract', 'backlinks'] } — does\nNOT throw. Asserts autopilot-cycle against an empty (but real) git repo\nreturns a result with a steps map, never throws.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* feat(autopilot): Minions dispatch + worker spawn supervisor + async shutdown\n\nAutopilot now dispatches each cycle as a single `autopilot-cycle` Minion\njob (with idempotency_key on the cycle slot) instead of running steps\ninline. A forked `gbrain jobs work` child drains the queue durably,\nsupervised by autopilot. The user runs ONE install step\n(`gbrain autopilot --install`) and gets sync + extract + embed + backlinks\n+ durable job processing, with no separate worker daemon to manage.\n\nMode selection:\n  - minion_mode=always OR pain_triggered (default), engine=postgres →\n    Minions dispatch. Spawn child, submit autopilot-cycle each interval.\n  - minion_mode=off, OR engine=pglite, OR `--inline` flag → run steps\n    inline in-process, same as pre-v0.11.1. PGLite has an exclusive file\n    lock that blocks a second worker process, so the inline path is the\n    only path that works there.\n\nWorker supervision:\n  - spawn(resolveGbrainCliPath(), ['jobs', 'work'], { stdio: 'inherit' }).\n    stdio:'inherit' avoids pipe-buffer blocking (Codex architecture #2).\n  - On worker exit: 10s backoff + restart. Crash counter caps at 5 →\n    autopilot stops with a clear error.\n  - resolveGbrainCliPath() prefers argv[1] (cli.ts / /gbrain), then\n    process.execPath (compiled binary suffix check), then `which gbrain`\n    (installed to $PATH). NEVER blindly uses process.execPath, which on\n    source installs is the Bun runtime, not `gbrain` (Codex architecture\n    #1).\n\nShutdown:\n  - Async SIGTERM/SIGINT handler: sends SIGTERM to worker, awaits its\n    exit for up to 35s (the worker's own drain is 30s; we add buffer for\n    signal-delivery latency), then SIGKILL if still alive.\n  - Drops the old `process.on('exit')` lock-cleanup handler — its\n    callback runs synchronously and can't wait for the worker drain.\n    Lock file cleanup moved inside the async shutdown.\n\nLock-file mtime refresh every cycle (Codex C) so a long-lived autopilot\ndoesn't get declared \"stale\" by the next cron-fired invocation after 10\nminutes.\n\nInline fallback path calls the new Core fns (runExtractCore, runEmbedCore)\ninstead of the CLI wrappers. That way a bad arg from inside the loop\ncan't process.exit() the autopilot itself (matches Codex #5).\n\ntest/autopilot-resolve-cli.test.ts: 3 tests covering argv[1]-as-gbrain,\nargv[1]-as-cli.ts, and graceful error when no path resolves.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* feat(autopilot): env-aware install + OpenClaw bootstrap injection\n\nExpand installDaemon from 2 targets (macOS launchd, Linux crontab) to 4:\n\n  - macos              → launchd plist (unchanged)\n  - linux-systemd      → ~/.config/systemd/user/gbrain-autopilot.service\n                         with Restart=on-failure, RestartSec=30, and an\n                         is-system-running probe to confirm the user bus\n                         actually works (Codex architecture #7 hardened —\n                         the naive /run/systemd/system existence check was\n                         a false-positive magnet)\n  - ephemeral-container → detects RENDER / RAILWAY_ENVIRONMENT /\n                          FLY_APP_NAME / /.dockerenv. Crontab is unreliable\n                          here (wiped on deploy), so we write\n                          ~/.gbrain/start-autopilot.sh and tell the user\n                          to source it from their agent's bootstrap\n  - linux-cron         → existing crontab path (unchanged)\n\ndetectInstallTarget() + --target flag for explicit override. Also:\n  - --inject-bootstrap / --no-inject control OpenClaw ensure-services.sh\n    auto-injection. Default is ON when OpenClaw is detected (OPENCLAW_HOME\n    env var, openclaw.json in CWD or $HOME, or an ensure-services.sh\n    found). Injection adds ONE line with a `# gbrain:autopilot v0.11.0`\n    marker and writes .bak.<ISO-timestamp> before touching the file.\n    Idempotent — the marker check prevents double injection.\n\nuninstallDaemon mirrors all four targets. A user can now run\n`gbrain autopilot --uninstall` after moving hosts (macOS laptop → Linux\nserver) and the uninstall will find + remove every artifact.\n\nwriteWrapperScript now uses resolveGbrainCliPath() instead of blindly\nbaking process.execPath into the wrapper script — on source installs\nthat path is the Bun runtime, not gbrain (Codex architecture #1 fix\npropagated to the install path too).\n\ntest/autopilot-install.test.ts: 4 tests covering detectInstallTarget's\nplatform + env-var branches. Deeper E2E coverage (systemd unit file\ncontents, ephemeral start-script contents + exec bit, OpenClaw marker\ninjection + .bak) lives in Task 14's E2E fixture test.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* feat(migrations): v0.11.0 orchestrator — phases A through G, full implementation\n\nReplaces the stub from commit de027ce. The orchestrator runs all seven\nphases of the v0.11.0 Minions adoption migration idempotently, resumable\nfrom any prior status:\"partial\" run (the stopgap bash script writes\nthose).\n\nPhases:\n  A. Schema  — `gbrain init --migrate-only` (NEVER bare `gbrain init`,\n               which defaults to PGLite and clobbers existing configs —\n               Codex H1 show-stopper).\n  B. Smoke   — `gbrain jobs smoke`. Abort loudly on non-zero.\n  C. Mode    — --mode flag wins. Preserved from prefs on resume. Non-TTY\n               or --yes defaults pain_triggered with explicit print.\n               Interactive: numbered 1/2/3 menu via shared promptLine.\n  D. Prefs   — savePreferences({minion_mode, set_at, set_in_version}).\n  E. Host    — AGENTS.md marker injection + cron manifest rewrites. For\n               cron entries whose skill matches a gbrain builtin\n               (sync/embed/lint/import/extract/backlinks/autopilot-cycle)\n               rewrites kind:agentTurn → kind:shell with a\n               gbrain jobs submit command. PGLite branch keeps --follow\n               (inline execution, the only path that works without a\n               worker daemon); Postgres branch drops --follow + adds\n               --idempotency-key ${handler}:${slot} so long cron jobs\n               don't stack up (same Codex fix as the autopilot-cycle\n               dispatch). For non-builtin handlers (host-specific, like\n               ea-inbox-sweep, frameio-scan, x-dm-triage) emits a\n               structured TODO row to\n               ~/.gbrain/migrations/pending-host-work.jsonl so the host\n               agent can walk through plugin-contract work per\n               skills/migrations/v0.11.0.md.\n  F. Install — `gbrain autopilot --install --yes`. Best-effort (failure\n               doesn't abort; user can run manually).\n  G. Record  — append to completed.jsonl. status:\"complete\" unless\n               pending_host_work > 0, in which case status:\"partial\" +\n               apply_migrations_pending: true.\n\nSafety guards (Codex code-quality tension #3: strict-skip, no rollback):\n  - Scope: $HOME/.claude + $HOME/.openclaw only by default. --host-dir\n    must be explicit to include $PWD or any other path.\n  - Symlink escape: SKIP if the resolved target leaves the scoped root.\n  - >1 MB files: SKIP with warning.\n  - Permission denied: SKIP with warning; other files continue.\n  - Malformed JSON manifest: SKIP with parse error logged; continue.\n  - mtime re-check right before write: bail the file if changed between\n    read + write; other files continue.\n  - Every edit writes a .bak.<ISO-timestamp> sibling first (second-\n    precision so two same-day runs don't collide).\n  - Idempotency: `_gbrain_migrated_by: \"v0.11.0\"` JSON property marker\n    on each rewritten cron entry (JSON can't have comments — Codex G);\n    AGENTS.md marker `<!-- gbrain:subagent-routing v0.11.0 -->`.\n  - TODO dedupe: JSONL appends deduped by (handler, manifest_path) so\n    reruns don't grow the file.\n\nPost-run summary: when pending_host_work > 0, prints a one-liner\npointing the user at the JSONL path + the v0.11.0 skill file. The skill\n(Lane C-3 / C-4) is the host-agent instruction manual.\n\ntest/migrations-v0_11_0.test.ts: 18 tests covering:\n  - AGENTS.md injection: happy path, .bak creation, idempotent rerun,\n    --dry-run no-op, symlink-escape SKIP, >1MB SKIP.\n  - Cron rewrite: builtin handlers rewrite to shell+gbrain jobs submit,\n    non-builtins emit JSONL TODOs without touching the manifest, mixed\n    manifests get both treatments in one pass, idempotent rerun, TODO\n    dedupe, malformed JSON SKIP, no-entries-array SKIP, --dry-run no-op.\n  - findAgentsMdFiles + findCronManifests: scoped walk to $HOME/.claude +\n    $HOME/.openclaw, --host-dir opt-in for $PWD.\n  - BUILTIN_HANDLERS frozen at the canonical 7 names.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* feat(skill): port skillify from Wintermute, pair with check-resolvable\n\nSkillify is the \"meta skill\": turn any raw feature or script into a\nproperly-skilled, tested, resolvable, evaled unit of agent-visible\ncapability. Proven in production on Wintermute; paired with gbrain's\nexisting `check-resolvable` it becomes a user-controllable equivalent of\nHermes' auto-skill-creation — you decide when and what, the tooling\nkeeps the checklist honest.\n\nShipped:\n  - skills/skillify/SKILL.md — ported from ~/git/wintermute/workspace/\n    skills/skillify/SKILL.md. Genericized:\n      * /data/.openclaw/workspace → \\${PROJECT_ROOT} (runtime-detected).\n      * services/voice-agent/__tests__/ → test/ (detected from repo).\n      * Manual `grep skills/... AGENTS.md` replaced with a reference to\n        `gbrain check-resolvable`, which does reachability + MECE + DRY\n        + gap detection properly instead of grep-matching a path string.\n  - scripts/skillify-check.ts — ported from\n    ~/git/wintermute/workspace/scripts/skillify-check.mjs. Preserves the\n    --recent flag and --json output shape. Detects project root via\n    package.json walkup; detects test dir (test/ → __tests__/ → tests/\n    → spec/). Runs the 10-item checklist per target and exits non-zero\n    if any required item is missing.\n  - test/skillify-check.test.ts — 4 CLI tests: happy-path against\n    publish.ts (known-skilled), --json shape + schema, --recent smoke,\n    bogus-target exit code.\n  - skills/RESOLVER.md — adds the trigger row (\"Skillify this\", \"is\n    this a skill?\", \"make this proper\") → skills/skillify/SKILL.md.\n  - skills/manifest.json — adds the skillify entry so the conformance\n    test passes.\n\nWhy the pair:\n  * Hermes auto-creates skills in the background. Fine until you don't\n    know what the agent shipped — checklists decay silently.\n  * gbrain ships the same capability as two user-controlled tools:\n    /skillify builds the checklist, gbrain check-resolvable validates\n    reachability + MECE + DRY across the whole skill tree.\n  * Human keeps judgment. Tooling keeps the checklist honest.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* docs(v0.11.1): cron-via-minions convention, plugin-handlers guide, minions-fix, skill updates\n\nNew reference docs:\n  - skills/conventions/cron-via-minions.md — the rewrite convention for\n    cron manifests. Shows the Postgres (fire-and-forget + idempotency-\n    key) vs PGLite (--follow inline) branch; explains why builtin-only\n    auto-rewrite is safe + how host-specific handlers get the plugin\n    contract.\n  - docs/guides/plugin-handlers.md — the plugin contract for host-\n    specific Minion handlers. Code-level registration via import +\n    worker.register(), not a data file (Codex D: handlers.json was an\n    RCE surface). Concrete TypeScript skeleton + handler contract\n    (ctx.data, ctx.signal, ctx.inbox) + full migration flow from TODO\n    JSONL to a rewritten cron entry.\n  - docs/guides/minions-fix.md — user-facing troubleshooting for\n    half-migrated v0.11.0 installs. Paste-one-liner for the stopgap,\n    gbrain apply-migrations path for v0.11.1+, verification commands,\n    failure-mode recipes.\n\nRewrites + updates:\n  - skills/migrations/v0.11.0.md — body restored as the host-agent\n    instruction manual. Audience is the host agent reading\n    ~/.gbrain/migrations/pending-host-work.jsonl after the CLI\n    orchestrator has done the mechanical phases. Walks each TODO type\n    through the 10-item skillify checklist (plugin contract, ship\n    bootstrap, unit tests, integration tests, LLM evals, resolver\n    trigger, trigger eval, E2E smoke, brain filing, check-resolvable).\n    Reverses the earlier \"delete the body\" decision (1B) because the\n    body serves a different audience now — host-agent, not CLI\n    documentation.\n  - skills/cron-scheduler/SKILL.md — Phase 4 (\"Register with host\n    scheduler\") now references cron-via-minions + plugin-handlers.\n  - skills/maintain/SKILL.md — new \"Fix a half-migrated install\"\n    section with the apply-migrations recipe.\n  - skills/setup/SKILL.md — new Phase C.5 \"One-step autopilot +\n    Minions install (v0.11.1+)\" explaining the four install targets\n    + the OpenClaw auto-injection default.\n  - docs/GBRAIN_SKILLPACK.md — Operations section adds the three new\n    guides + the subagent-routing and cron-routing SKILLPACK notes\n    (v0.11.0+).\n\nAll 167 related tests (conformance + resolver + skillify-check + v0_11_0\norchestrator) stay green.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* feat(v0.11.1): stopgap script + CLAUDE.md directive + README + CHANGELOG + version bump\n\nscripts/fix-v0.11.0.sh — the paste-command for broken-v0.11.0 installs.\nReleased on the v0.11.1 tag so:\n  curl -fsSL https://raw.githubusercontent.com/garrytan/gbrain/v0.11.1/scripts/fix-v0.11.0.sh | bash\nalways works (master branch could be renamed). 8 steps: schema apply,\nsmoke, mode prompt (non-TTY defaults pain_triggered), atomic write of\npreferences.json (0o600), append completed.jsonl with status:\"partial\"\nand apply_migrations_pending:true so the v0.11.1 apply-migrations run\nresumes correctly (does NOT poison the permanent migration path —\nCodex H2 avoidance), AGENTS.md + cron/jobs.json detection with guidance\nprinted as text only (never auto-edits from a curl-piped script), and a\nclosing line telling the user to run `gbrain autopilot --install` as the\none-stop finisher.\n\nCLAUDE.md — new \"Migration is canonical, not advisory\" section pinning\nthe design principle. Any host-repo change (AGENTS.md, cron manifests,\nlaunchctl units) is GBrain's responsibility via the migration; the\nexception is host-specific handler registration, which goes via the\ncode-level plugin contract in docs/guides/plugin-handlers.md.\n\nREADME.md — new sections:\n  - \"v0.11.0 migration didn't fire on your upgrade?\" with both repair\n    paths (v0.11.1 binary and pre-v0.11.1 stopgap).\n  - \"Skillify + check-resolvable: user-controllable auto-skill-creation\"\n    explaining why the user-controlled pair beats Hermes-style auto\n    generation. Includes the scripts/skillify-check.ts invocation.\n\nCHANGELOG.md — v0.11.1 entry (per CLAUDE.md voice: lead with what the\nuser can now do that they couldn't before; frame as benefits, not files\nchanged). Covers: mega-bug fix + apply-migrations + postinstall +\nstopgap, autopilot-supervises-worker + single-install-step + env-aware\ntargets, Core fn extraction so handlers don't kill workers, skillify +\ncheck-resolvable pair, host-agnostic plugin contract replacing\nhandlers.json (RCE concern), gbrain init --migrate-only, TS migration\nregistry + H8/H9 diff-rule fixes, CLAUDE.md directive. All Codex hard\nblockers (H1, H3/H4, H5, H6, H7, H8, H9, K) + architecture issues\n(#1/#2/#4/#5/#7) resolved.\n\npackage.json — version bump 0.11.0 → 0.11.1.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* test(e2e): migration-flow E2E against live Postgres + Bun env quirk fix\n\nShips test/e2e/migration-flow.test.ts — the end-to-end integration test\nfor the v0.11.0 orchestrator. Spins up against a live Postgres (gated\non DATABASE_URL per CLAUDE.md lifecycle) and exercises four scenarios:\n\n  - Fresh install: schema apply (Phase A via `gbrain init --migrate-only`)\n    → smoke (Phase B) → mode resolution (C) → prefs (D) → host rewrite\n    (E, empty fixture) → record (G). Asserts preferences.json exists with\n    0o600, completed.jsonl has a v0.11.0 entry, autopilot install was\n    skipped per --no-autopilot-install.\n  - Idempotent rerun: second orchestrator invocation on a completed\n    install doesn't blow up; mode stays stable.\n  - Host rewrite mixed manifest: 4-entry cron/jobs.json with 2 gbrain-\n    builtin handlers (sync, embed) + 2 non-builtin (ea-inbox-sweep,\n    morning-briefing). Asserts builtins rewrite to `gbrain jobs submit`\n    kind:shell, non-builtins are LEFT on kind:agentTurn, and 2 JSONL\n    TODOs are emitted with correct shape. AGENTS.md gets the marker\n    injected. Status is \"partial\" because pending-host-work > 0.\n  - Resumable: stopgap writes a partial completed.jsonl row first;\n    orchestrator re-runs successfully against it and appends a new\n    post-orchestrator entry. 1 partial + 1 complete = 2 rows total.\n\nCritical fix surfaced by the E2E: src/commands/migrations/v0_11_0.ts's\nthree execSync calls (gbrain init --migrate-only, gbrain jobs smoke,\ngbrain autopilot --install) now explicitly pass `env: process.env`.\nBun's execSync default does NOT propagate post-start `process.env.PATH`\nmutations to subprocesses — only the initial PATH snapshot. Without the\nexplicit env, any user-side env tweak (e.g. setting GBRAIN_DATABASE_URL\nin a script before calling the orchestrator) would be invisible to the\norchestrator's subprocesses. This is also the reason the E2E needs a\nPATH shim installed at module-load time to expose the `gbrain` command.\n\ntest/init-migrate-only.test.ts: subprocess env now strips DATABASE_URL\nand GBRAIN_DATABASE_URL. The \"no config\" error-path tests need\nloadConfig() to return null, which it won't if the env-var fallback at\nsrc/core/config.ts:30 fires. Before this fix, running the unit tests\nwith DATABASE_URL set (e.g. during an E2E run) caused false failures\nbecause `gbrain init --migrate-only` saw the env var and succeeded.\n\nFull test totals with live Postgres: 1265 pass, 0 fail, 3497 expect\ncalls, 67 files, ~95s.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* chore: bump VERSION file to 0.11.1\n\nCommit 5c4cf1d bumped package.json version to 0.11.1 but missed the\nroot VERSION file. src/version.ts reads from package.json so\n`gbrain --version` prints 0.11.1 correctly, but any tool or script\nthat reads the VERSION file directly (like /ship's idempotency check)\nsaw the stale 0.11.0.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* feat(v0.11.1): doctor self-heal check + skillpack-check command for cron health reports\n\nCloses the discoverability hole from the v0.11.0 mega-bug: once a user is\non v0.11.1 (or later), every `gbrain doctor` invocation immediately\nsurfaces a half-migrated state, and `gbrain skillpack-check` gives host\nagents (Wintermute's morning-briefing, any OpenClaw cron) a single\nexit-coded JSON pipe to check from their own skills.\n\ngbrain doctor — two new checks:\n  1. Filesystem-only (fires on every `doctor` invocation, even --fast):\n     if `~/.gbrain/migrations/completed.jsonl` has any status:\"partial\"\n     entry with no matching status:\"complete\" for the same version, print\n     `MINIONS HALF-INSTALLED (partial migration: vX.Y.Z). Run: gbrain\n     apply-migrations --yes`. Typical cause is the stopgap wrote a\n     partial record but nobody ran `apply-migrations` afterward.\n  2. DB-path: if schema version is v7+ (Minions present) AND\n     `~/.gbrain/preferences.json` is missing, print the same banner.\n     Catches installs that never ran the stopgap or apply-migrations at\n     all — the classic v0.11.0 \"upgrade landed, migration never fired\"\n     state.\n\nBoth checks status:\"fail\" so doctor exits non-zero when either fires.\nTest `test/doctor-minions-check.test.ts` pins the five branches\n(partial present → FAIL, partial+complete → quiet, no-jsonl → quiet,\nmultiple versions named correctly, human-readable banner contains the\nexact \"MINIONS HALF-INSTALLED\" phrase Wintermute's cron can grep for).\n\ngbrain skillpack-check — new command + skill:\n  - `src/commands/skillpack-check.ts` wraps `doctor --fast --json` +\n    `apply-migrations --list` into one JSON report with `{healthy,\n    summary, actions[], doctor, migrations}`. Exit 0 on healthy, 1 on\n    action-needed, 2 on determine-failure. `--quiet` flag for cron\n    pipes that want exit-code-only behavior.\n  - `actions[]` is the remediation list. Doctor messages of the form\n    `... Run: <cmd>` get their command extracted (regex fixed to match\n    the full remainder of the line, not just the first word). Pending\n    or partial migrations push `gbrain apply-migrations --yes` to the\n    front of actions[].\n  - `gbrainSpawn()` helper resolves the gbrain invocation correctly on\n    compiled binary installs (`argv[1] = /usr/local/bin/gbrain`) AND\n    source installs (`argv[1] = src/cli.ts`, prefix with `bun run`).\n    Same Codex #1 fix pattern as autopilot's resolveGbrainCliPath.\n  - `skills/skillpack-check/SKILL.md` teaches agents when to run it,\n    what to do with the output, and anti-patterns (don't run without\n    --quiet in a cron that emails; don't ignore exit 2).\n  - Registered in skills/RESOLVER.md and skills/manifest.json.\n\nTest `test/skillpack-check.test.ts` (5 tests) covers healthy fresh\ninstall, half-migrated exit-1 with apply-migrations in actions[],\n--quiet suppresses stdout in both states, --help prints usage, summary\nincludes top action when multiple are present.\n\n1192 unit tests pass (+15 new). The 38 failing tests are all\nDATABASE_URL E2Es — same pre-existing pattern, unchanged by this\ncommit.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* doc(v0.11.1): reframe README + minions-fix — v0.11.0 was never released\n\nv0.11.0 was cut but never released publicly. v0.11.1 is the first\npublic Minions ship, and fixes the upgrade-migration mega-bug so it\nself-heals on every future `gbrain upgrade` + `bun update gbrain`.\nThe README was wrongly framing the fix as a retrospective for v0.11.0\nusers — none exist, so remove it.\n\nREADME changes:\n  - Delete the \"v0.11.0 migration didn't fire on your upgrade?\" section.\n    Replace with \"Health check and self-heal\": the `gbrain doctor`,\n    `gbrain skillpack-check --quiet`, and `gbrain skillpack-check | jq`\n    recipes that ship in v0.11.1. Still links to docs/guides/minions-fix.md\n    for deeper troubleshooting.\n  - Promote the production benchmark to top billing. The previous section\n    led with the lab benchmark (same LLM, localhost) and buried the\n    production data point as a single follow-up sentence. Real deployment\n    numbers are the stronger signal:\n      * 753ms vs >10s gateway timeout (sub-agent couldn't even spawn)\n      * $0.00 vs ~$0.03 per run\n      * 100% vs 0% success rate under 19-cron production load\n      * 36-month tweet backfill: 19,240 tweets, ~15 min, $0.00\n    Lab numbers stay (separate table, labeled \"controlled environment\")\n    so readers can see both layers.\n  - Add the \"The routing rule\" closer: Deterministic → Minions, Judgment\n    → Sub-agents. This is the clearest framing in the production\n    benchmark doc and belongs in the README so readers leave with the\n    right mental model. `minion_mode: pain_triggered` automates it.\n\ndocs/guides/minions-fix.md rewrite:\n  - Reframe as: v0.11.0 never released, v0.11.1 is the first ship,\n    `gbrain apply-migrations --yes` is canonical. Stopgap stays\n    documented for pre-v0.11.1 branch builds (e.g. Wintermute's\n    minions-jobs checkout before v0.11.1 tags).\n  - Add the detection + verification commands (doctor + skillpack-check)\n    at the top.\n  - Cross-reference skills/skillpack-check/SKILL.md as the agent-facing\n    health-check pattern.\n\nZero lingering \"v0.11.0 released\" references in README or minions-fix.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* fix(doctor): remove \"schema v7+ no prefs → FAIL\" check (too aggressive)\n\nCI failure in Tier 1 Mechanical E2E:\n  (fail) E2E: Doctor Command > gbrain doctor exits 0 on healthy DB\n\nRoot cause: the doctor half-migration detection added two checks. The\nsecond check (`schema v7+ AND ~/.gbrain/preferences.json missing →\nminions_config FAIL`) was too aggressive. It treated a valid fresh-\ninstall state as broken.\n\n`gbrain init` against Postgres applies schema v7 but doesn't write\npreferences.json — that's the migration orchestrator's Phase D, which\nonly runs via `apply-migrations`. Between `init` finishing and the user\nrunning `apply-migrations`, the install is legitimately in a\n\"schema-applied, no prefs\" state. Doctor was exiting 1 on this valid\nstate, breaking the pre-existing CI test that init's + docters a\nhealthy DB.\n\nFix: drop the check. The filesystem check (step 3 — partial-completed\nwithout a matching complete) is sufficient signal for genuine half-\nmigration. Added a regression test pinning the exact CI scenario: no\ncompleted.jsonl present, no preferences.json, doctor must not fail any\nminions_* check.\n\nAlso removes the now-unused `preferencesPaths` import.\n\nVerified against live Postgres: CI-equivalent `gbrain doctor` + `gbrain\ndoctor --json` both pass. Full suite: 1281/1281 tests pass.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* doc(readme): Minions section — lead with the story, compress the rest\n\nThe previous section opened with \"six daily pains\" as a numbered list\nbefore the hook, buried the production numbers halfway down, and had\na table explaining how each pain gets fixed. Fine for a spec doc;\nwrong for a README that needs to land the impact fast.\n\nRewrite:\n  - Lead with \"your sub-agents won't drop work anymore\" — the reason\n    a reader is here.\n  - Production numbers promoted, framed as a story: \"Here's my\n    personal OpenClaw deployment: one Render container, Supabase\n    Postgres holding a 45,000-page brain, 19 cron jobs firing on\n    schedule, the X Enterprise API on the wire...\" Gives the reader\n    the setup before the punchline.\n  - The routing rule (deterministic → Minions, judgment → sub-agents)\n    survives unchanged. It's the clearest framing in the whole section.\n  - Lose the \"how each pain gets fixed\" table. Compress the six pains\n    + their fixes into one paragraph that names the primitives by\n    name (max_children, timeout_ms, child_done inbox, cascade cancel,\n    idempotency keys, attachment validation). Readers who want depth\n    click through to skills/minion-orchestrator/SKILL.md.\n  - Close with \"not incrementally better — categorically different\"\n    and the three headline numbers.\n  - Drop the separate Lab Numbers table; the production numbers are\n    stronger and the lab data is one click away via the link.\n\nLines: 75 → 42. Same signal, less scroll.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* doc: scrub X Enterprise API + @garrytan references from user-facing docs\n\nUser feedback: shouldn't name the specific enterprise-tier API product\nor the account in the README or benchmark docs. Genericize:\n\n  - \"X Enterprise API on the wire\" → drop entirely; the 19-cron load\n    story carries the setup without naming the vendor\n  - \"X Enterprise API ($50K/mo firehose)\" → \"external API\"\n  - \"@garrytan tweets\" → \"my social posts\"\n  - \"Pull ~100 @garrytan tweets\" → \"Pull ~100 of my social posts\"\n  - \"X Enterprise API (full-archive)\" env var comment → \"external API\n    bearer token\"\n\nScope:\n  - README.md — the Minions production story line + scaling callout\n  - docs/benchmarks/2026-04-18-minions-vs-openclaw-production.md\n  - docs/benchmarks/2026-04-18-tweet-ingestion.md\n\nPlain \"X API\" references in the tweet-ingestion methodology stay —\nthose describe which public HTTP endpoint was called, not the\nenterprise-tier product. Benchmark doc filenames (tweet-ingestion.md)\nstay to preserve inbound links; content is genericized.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n* doc(readme): Skillify section — match Minions energy, land the category shift\n\nThe previous section was competent but undersold what skillify actually\nis. Rewrite matches the Minions section's shape: lead with the hook,\ntell the story, land the punchline.\n\nKey changes:\n  - Title: \"your skills tree stops being a black box.\" Names the thing\n    skillify actually solves.\n  - Open with the problem: Hermes auto-creates skills as a background\n    behavior. Six months later you have an opaque pile nobody's read\n    or tested. Make the liability concrete.\n  - Promote the 10 items by name (SKILL.md + script + unit tests +\n    integration tests + LLM evals + resolver trigger + trigger eval +\n    E2E + brain filing + check-resolvable audit). Showing the list\n    makes the scope of the unlock visible.\n  - New subsection \"Why this is the right answer for OpenClaw\" names\n    the debugging-the-black-box pain directly. Skillify makes the tree\n    legible: when something breaks, you know which layer (contract,\n    test, eval, trigger, or route) to inspect. When anything goes\n    stale, check-resolvable flags it.\n  - Close with \"compounding quality instead of compounding entropy\" +\n    \"not a nice-to-have. It's the piece that makes the skills tree\n    survive six months.\"\n  - Expand the code block to include `gbrain check-resolvable` (the\n    other half of the pair) so readers see the whole workflow.\n\nLength goes from 17 to 34 lines — still shorter than Minions, still\none section. Worth the space because this is a category shift for\nhow agent skills get built, not a feature.\n\nCo-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: Claude Opus 4.6 (1M context) <noreply@anthropic.com>\nCo-authored-by: root <root@localhost>"
url: >-
  https://github.com/garrytan/gbrain/commit/d8613366a53380b23904d1a4e2c519025fc3bed9
---
# Minions v7 + v0.11.1 canonical migration + skillify (#130)

**Author**: Garry Tan
**Date**: 2026-04-18T08:57:38Z
**SHA**: d8613366a53380b23904d1a4e2c519025fc3bed9


* feat: add minion_jobs schema, migration v5, and executeRaw to BrainEngine

Foundation for the Minions job queue system. Adds:
- minion_jobs table (20 columns) with CHECK constraints, partial indexes,
  and RLS. Inspired by BullMQ's job model, adapted for Postgres.
- Migration v5 creates the table for existing databases.
- executeRaw<T>() method on BrainEngine interface for raw SQL access,
  needed by the Minions module for claim queries (FOR UPDATE SKIP LOCKED),
  token-fenced writes, and atomic stall detection.

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* feat: Minions job queue — queue, worker, backoff, types

BullMQ-inspired Postgres-native job queue built into GBrain. No Redis.
No external dependencies. Postgres transactions replace Lua scripts.

- MinionQueue: submit, claim (FOR UPDATE SKIP LOCKED), complete/fail
  (token-fenced), atomic stall detection (CTE), delayed promotion,
  parent-child resolution, prune, stats
- MinionWorker: handler registry, lock renewal, graceful SIGTERM,
  exponential backoff with jitter, UnrecoverableError bypass
- MinionJobContext: updateProgress(), log(), isActive() for handlers
- 8-state machine: waiting/active/completed/failed/delayed/dead/
  cancelled/waiting-children

Patterns stolen from: BullMQ (lock tokens, stall detection, flows),
Sidekiq (dead set, backoff formula), Inngest (checkpoint/resume).

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* test: 43 tests for Minions job queue

Full coverage of the Minions module against PGLite in-memory:
- Queue CRUD (9): submit, get, list, remove, cancel, retry, duplicate
- State machine (6): waiting→active→completed/failed, retry→delayed→waiting
- Backoff (4): exponential, fixed, jitter range, attempts_made=0 edge
- Stall detection (3): detect stalled, counter increment, max→dead
- Dependencies (5): parent waits, fail_parent, continue, remove_dep, orphan
- Worker lifecycle (5): register, start-without-handlers, claim+execute,
  non-Error throws, UnrecoverableError bypass
- Lock management (3): renewal, token mismatch, claim sets lock fields
- Claim mechanics (4): empty queue, priority ordering, name filtering,
  delayed promotion timing
- Cancel & retry (2): cancel active, retry dead

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* feat: Minions CLI commands and MCP operations

Wire Minions into the GBrain CLI and MCP layer:

CLI (gbrain jobs):
  submit <name> [--params JSON] [--follow] [--dry-run]
  list [--status S] [--queue Q] [--limit N]
  get <id> — detailed view with attempt history
  cancel/retry/delete <id>
  prune [--older-than 30d]
  stats — job health dashboard
  work [--queue Q] [--concurrency N] — Postgres-only worker daemon

6 MCP operations (contract-first, auto-exposed via MCP server):
  submit_job, get_job, list_jobs, cancel_job, retry_job, get_job_progress

Built-in handlers: sync, embed, lint, import. --follow runs inline.
Worker daemon blocked on PGLite (exclusive file lock).

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* docs: update project documentation for Minions job queue

CLAUDE.md: added Minions files to key files, updated operation count (36),
BrainEngine method count (38), test file count (45), added jobs CLI commands.
CHANGELOG.md: added Minions entry to v0.10.0 (background jobs, retry, stall
detection, worker daemon).

Co-Authored-By: Claude Opus 4.6 (1M context) <noreply@anthropic.com>

* feat: Minions v2 — agent orchestration primitives (pause/resume, inbox, tokens, replay)

Adds the foundation for Minions as universal agent orchestration infrastructure.
GBrain's Postgres-native job queue now supports durable, observable, steerable
background agents. The OpenClaw plugin (separate repo) will consume these via
library import, not MCP, for zero-latency local integration.

## New capabilities

- **Concurrent worker** — Promise pool replaces sequential loop. Per-job
  AbortController for cooperative cancellation. Graceful shutdown waits for
  all in-flight jobs via Promise.allSettled.
- **Pause/resume** — pauseJob clears the lock and fires AbortSignal on active
  jobs. Handlers check ctx.signal.aborted and exit cleanly. resumeJob returns
  paused jobs to waiting. Catch block skips failJob when signal.aborted.
- **Inbox (separate table)** — minion_inbox table for sidechannel messages.
  sendMessage with sender validation (parent job or admin). readInbox is
  token-fenced and marks read_at atomically. Separate table avoids row bloat
  from rewriting JSONB on every send.
- **Token accounting** — tokens_input/tokens_output/tokens_cache_read columns.
  updateTokens accumulates; completeJob rolls child tokens up to parent.
  USD cost computed at read time (no cost_usd column — pricing too volatile).
- **Job replay** — replayJob clones a terminal job with optional data overrides.
  New job, fresh attempts, no parent link.

## Handler contract additions

MinionJobContext now provides:
- `signal: AbortSignal` — cooperative cancellation
- `updateTokens(tokens)` — accumulate token usage
- `readInbox()` — check for sidechannel messages
- `log()` — now accepts string or TranscriptEntry

## MCP operations added

pause_job, resume_job, replay_job, send_job_message — all auto-generate CLI
commands and MCP server endpoints.

## Library exports

package.json exports map adds ./minions and ./engine-factory paths so plugins
can `import { MinionQueue } from 'gbrain/minions'` for direct library use.

## Instruction layer (the teaching)

- skills/minion-orchestrator/SKILL.md — when/how to use Minions, decision
  matrix, lifecycle management, anti-patterns
- skills/conventions/subagent-routing.md — cross-cutting rule: all background
  work goes through Minions
- RESOLVER.md — trigger entries for agent orchestration
- manifest.json — registered

## Schema migration v6

Additive: 3 token columns, paused status, minion_inbox table with unread index.
Full Postgres + PGLite support. No backfill needed.

## Tests

65 tests (was 43): pause/resume (5), inbox (6), tokens (4), replay (4),
concurrent worker context (3), plus all existing coverage.

## What's NOT in this commit

Deferred to follow-up PRs:
- LISTEN/NOTIFY subscribe (needs real Postgres E2E)
- Resource governor (depends on concurrent worker stress testing)
- Routing eval harness (needs API keys + benchmark data)
- OpenClaw plugin (separate @gbrain/openclaw-minions-plugin repo)

See docs/designs/MINIONS_AGENT_ORCHESTRATION.md for full CEO-approved design.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* feat(minions): migration v7 — agent_parity_layer schema

Adds columns on minion_jobs (depth, max_children, timeout_ms, timeout_at,
remove_on_complete, remove_on_fail, idempotency_key) plus the new
minion_attachments table. Three partial indexes for bounded scans:
idx_minion_jobs_timeout, idx_minion_jobs_parent_status, and
uniq_minion_jobs_idempotency. Check constraints enforce non-negative depth
and positive child cap / timeout.

Additive migration — existing installs pick it up via ensureSchema on next
use. No user action required.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

* feat(minions): extend types for v7 parity layer

Extends MinionJob with depth/max_children/timeout_ms/timeout_at/
remove_on_complete/remove_on_fail/idempotency_key. Extends MinionJobInput
with the same options plus max_spawn_depth override. Adds MinionQueueOpts
(maxSpawnDepth default 5, maxAttachmentBytes default 5 MiB). Adds
AttachmentInput/Attachment shapes and ChildDoneMessage in the InboxMessage
union. rowToMinionJob updated to pick up the new columns.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

* feat(minions): attachments validator

New module validateAttachment() gates every attachment write. Rejects empty
filenames, path traversal (.., /, \), null bytes, oversized content (5 MiB
default, per-queue override), invalid base64, and implausible content_type
headers. Returns normalized { filename, content_type, content (Buffer),
sha256, size } on success.

The DB also enforces UNIQUE (job_id, filename) as defense-in-depth for
concurrent addAttachment races — JS-only checks are not sufficient.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

* feat(minions): queue v7 — depth, child cap, timeouts, cascade, idempotency, child_done

Wraps completeJob and failJob in engine.transaction() so parent hook
invocations (resolveParent, failParent, removeChildDependency) fold into
the same transaction as the child update. A process crash between child
and parent can't strand the parent in waiting-children anymore.

Adds v7 behaviors:
- Depth tracking. add() computes depth = parent.depth + 1 and rejects
  past maxSpawnDepth (default 5).
- Per-parent child cap. add() takes SELECT ... FOR UPDATE on the parent,
  counts non-terminal children, rejects when count >= max_children.
  NULL max_children = no cap.
- Per-job wall-clock timeout. claim() populates timeout_at when
  timeout_ms is set. New handleTimeouts() dead-letters expired rows with
  error_text='timeout exceeded'. Terminal — no retry.
- Cascade cancel. cancelJob() walks descendants via recursive CTE with
  depth-100 runaway cap. Returns the root row. Re-parented descendants
  (parent_job_id NULL) are naturally excluded.
- Idempotency. add() uses INSERT ... ON CONFLICT (idempotency_key) DO
  NOTHING RETURNING; falls back to SELECT when RETURNING is empty. Same
  key always yields the same job id.
- child_done inbox. completeJob inserts {type:'child_done', child_id,
  job_name, result} into the parent's inbox in the same transaction as
  the token rollup, guarded by EXISTS so terminal/deleted parents skip
  without FK violation. New readChildCompletions(parent_id, lock_token,
  since?) helper; token-fenced like readInbox.
- removeOnComplete / removeOnFail. Deletes the row after the parent hook
  fires, so parent policy sees consistent state.
- Attachment methods. addAttachment validates via validateAttachment
  then INSERTs; UNIQUE (job_id, filename) backs the JS dup check.
  listAttachments, getAttachment, deleteAttachment round out the API.

Fixes pre-existing inverted status bug: add() now puts children in
waiting/delayed (not waiting-children) and atomically flips the parent
to waiting-children in the same transaction. Tests no longer need
manual UPDATE workarounds.

Two correctness fixes:
- Sibling completion race. Under READ COMMITTED, two grandchildren
  completing concurrently each saw the other as still-active in the
  pre-commit snapshot and neither flipped the parent. Fixed by taking
  SELECT ... FOR UPDATE on the parent row at the start of completeJob
  and failJob transactions, serializing siblings on the parent lock.
- JSONB double-encode. postgres.js conn.unsafe(sql, params) auto-
  JSON-encodes parameters. Calling JSON.stringify(obj) first stored a
  JSON string literal (jsonb_typeof=string) and broke payload->>'key'
  queries silently. Removed JSON.stringify from three call sites
  (child_done inbox post, updateProgress, sendMessage). PGLite tolerated
  both forms so unit tests missed it — real-PG E2E caught it.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

* feat(minions): worker — timeout safety net + handleTimeouts tick

Worker tick now calls handleStalled() first, then handleTimeouts() — stall
requeue wins over timeout dead-letter when both could fire in the same
cycle. handleTimeouts() guards on lock_until > now() so stalled jobs take
the retryable path.

launchJob schedules a per-job setTimeout(timeout_ms) that fires ctx.signal
as a best-effort handler interrupt. The timer is always cleared in .finally
so process exit isn't delayed by a dangling timer. Handlers that respect
AbortSignal stop cleanly; handlers that ignore it still get dead-lettered
by the DB-side handleTimeouts.

Removed post-completeJob and post-failJob parent-hook calls from the worker
— those are now inside the queue method transactions. Worker becomes
simpler and crash-safer.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

* test(minions): 33 new unit tests for v7 parity layer

Covers depth cap, per-parent child cap, timeout dead-letter, cascade
cancel (including the re-parent edge case), removeOnComplete /
removeOnFail, idempotency (single + concurrent), child_done inbox
(posted in txn + survives child removeOnComplete + since cursor),
attachment validation (oversize, path traversal, null byte, duplicates,
base64), AbortSignal firing on pause mid-handler, catch-block skipping
failJob when aborted, worker in-flight bookkeeping, token-rollup guard
when parent already terminal, and setTimeout safety-net cleanup.

Existing tests updated to remove the inverted-status manual UPDATE
workarounds that the add() fix made obsolete.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

* test(e2e): Minions v7 concurrency + OpenClaw resilience coverage

minions-concurrency.test.ts spins two MinionWorker instances against the
test Postgres, submits 20 jobs, and asserts zero double-claims (every job
runs exactly once). This is the only test that actually proves FOR UPDATE
SKIP LOCKED under real concurrency — PGLite runs on a single connection
and can't exercise the race.

minions-resilience.test.ts covers the six OpenClaw daily pains:
1. Spawn storm caps enforce under concurrent submit. 2. Agent stall →
handleStalled() requeues; handleTimeouts() skips (lock_until guard).
3. Forgotten dispatches recoverable via child_done inbox. 4. Cascade
cancel stops grandchildren mid-flight. 5. Deep tree fan-in
(parent → 3 children → 2 grandchildren each) completes with the full
inbox chain. 6. Parent crash/recovery resumes from persisted state.

helpers.ts extends ALL_TABLES with minion_attachments, minion_inbox, and
minion_jobs (FK dependents first) so E2E teardown doesn't leak rows
between runs.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

* chore: release v0.11.0 — Minions v7 agent orchestration primitives

Bumps VERSION / package.json to 0.11.0. Adds CHANGELOG entry covering
depth tracking, max_children, per-job timeouts, cascade cancel,
idempotency keys, child_done inbox, removeOnComplete/Fail, attachments,
migration v7, plus the two correctness fixes (sibling completion race
and JSONB double-encode).

TODOS.md captures the four v7 follow-ups: per-queue rate limiting,
repeat/cron scheduler, worker event emitter, and waitForChildren
convenience helpers.

1066 unit + 105 E2E = 1171 tests passing.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

* fix(minions): unify JSONB inserts, tighten nullish coalescing

Three non-blocker cleanups from post-ship review of v0.11.0:

- queue.ts add() and completeJob(): pre-stringifying with JSON.stringify
  while other sites pass raw objects with $n::jsonb casts. postgres.js
  double-encodes if you stringify first — works on PGLite (text→JSONB
  auto-cast), fails silently on real PG. Unify on raw object + explicit
  $n::jsonb cast.
- queue.ts readChildCompletions: since clause used sent_at > $2 relying
  on PG's implicit text→TIMESTAMPTZ coercion. Explicit $2::timestamptz
  is safer and clearer.
- types.ts rowToMinionJob: parent_job_id used || which coerces 0 to null.
  Harmless today (SERIAL IDs start at 1) but ?? is semantically correct.

All 110 unit tests pass.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

* fix(minions): updateProgress missed $1::jsonb cast in unification

Residual from c502b7e — updateProgress was the only remaining JSONB write
without the explicit ::jsonb cast. Not broken (implicit cast works) but
breaks the convention the prior commit unified everywhere else.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

* doc: Minions v7 skill count + jobs subcommands (26 skills)

README: bump skill count 25 → 26, add minion-orchestrator row, add
`gbrain jobs` command family block so v0.11.0's headline feature is
actually discoverable from the top-level commands reference.

CLAUDE.md: unit test count 48 → 49 (minions.test.ts expanded), skill
count 25 → 26, add minion-orchestrator to Key files + skills categorization,
expand MinionQueue one-liner to cover v7 primitives (depth/child-cap,
timeouts, idempotency, child_done inbox, removeOnComplete/Fail).

🤖 Generated with [Claude Code](https://claude.com/claude-code)

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

* feat: Minions adoption UX — smoke test + migration + pain-triggered routing

Teach OpenClaw when to reach for Minions vs native subagents. Ship three
pieces so upgrading from v0.10.x actually lands for real users:

- `gbrain jobs smoke` — one-command health check that submits a `noop` job,
  runs a worker, verifies completion, and prints engine-aware guidance
  (PGLite installs get the "daemon needs Postgres, use --follow" note).
  Fails loud if schema's below v7 so the user knows to `gbrain init`.

- `skills/migrations/v0.11.0.md` — post-upgrade migration file the
  auto-update agent reads. Six steps: apply schema, run smoke, ask user
  via AskUserQuestion which mode they want (always / pain_triggered / off),
  write to `~/.gbrain/preferences.json`, sanity-check handlers, mark done.
  Completeness scores on each option so the recommendation is explicit.

- `skills/conventions/subagent-routing.md` rewritten — was a "MUST use
  Minions for ALL background work" mandate, now reads preferences.json
  on every routing decision and branches on three modes. Mode B
  (pain_triggered) is the default: keep subagents until gateway drops
  state, parallel > 3, runtime > 5min, or user expresses frustration.
  Then pitch the switch in-session with a specific script.

Rename pass: "Minions v7" → "Minions" in README (JOBS block), TODOS.md
(P1 section header + depends-on), CHANGELOG.md v0.11.0 entry. v7 stays
as the internal schema version in code/migration contexts. The product
name is just Minions.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

* doc(readme): promote Minions — 6 OpenClaw pains + how each is fixed

The one-line mention in the skills table wasn't doing the work. Added a
dedicated section between "How It Works" and "Getting Data In" that leads
with the six multi-agent failures every OpenClaw user hits daily (spawn
storms, hung handlers, forgotten dispatches, unstructured debugging,
gateway crashes, runaway grandchildren) and maps each pain to the
specific Minions primitive that fixes it.

Includes the smoke test command, the adoption default (pain_triggered),
and a pointer to skills/minion-orchestrator for the full patterns.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

* test(bench): add harness for Minions vs OpenClaw subagent dispatch

Shared harness (openclawDispatch + minionsHandler) using matching
claude-haiku-4-5 calls on both sides so the delta measures queue+
dispatch overhead on top of identical LLM work. Includes
statsFromResults (p50/p95/p99) and formatStats helpers. Uses
`openclaw agent --local` embedded mode; does not test gateway
multi-agent fan-out (documented in the harness header).

* test(bench): durability under SIGKILL — Minions vs OpenClaw --local

Headline bench for the claim: when the orchestrator dies mid-dispatch,
Minions rescues via PG state + stall detection; OpenClaw --local loses
in-flight work outright.

Minions side: seed 10 active+expired-lock rows (exact state a SIGKILLed
worker leaves) then run a rescue worker. Expect 10/10 completed.
OpenClaw side: spawn 10 `openclaw agent --local` in parallel, SIGKILL
each at 500ms, count pre-kill delivered output. Expect 0/10 — no
persistence layer, nothing to recover.

Budget: ~$0 (Minions handlers sleep 10ms; OC calls die at 500ms so
partial LLM billing is negligible).

* test(bench): per-dispatch throughput — Minions vs OpenClaw --local

20 serial dispatches each side, identical claude-haiku-4-5 call with the
same trivial prompt. p50/p95/p99 reported via statsFromResults. Serial
(not parallel) so the per-dispatch cost is measured honestly and LLM
token spend stays bounded (~$0.08 total).

Minions: one queue, one worker, one concurrency. Submit → poll to
completion before next submit. OpenClaw: N sequential
`openclaw agent --local` spawns.

* test(bench): fan-out — Minions 10-wide concurrency vs 10 parallel OC spawns

Parent dispatches 10 children, waits for all to return. Minions uses
worker concurrency=10 sharing one warm process; OpenClaw parallel
`openclaw agent --local` spawns, each boots its own runtime.

3 runs × 10 children per run. Reports ok count and wall time per run
plus summary. Honest caveat documented: does not test OC gateway
multi-agent fan-out — that needs a custom WS client and LLM-backed
parent agent. This measures what users script today.

Budget: ~$0.12 LLM spend.

* test(bench): memory — 10 in-flight subagents, single-proc vs 10-proc cost

Measures resident memory for keeping 10 subagents in flight. Minions:
one worker process, concurrency=10 with handlers that park on a
promise — sample RSS of the test process via process.memoryUsage().
OpenClaw: 10 parallel `openclaw agent --local` processes, sum their
RSS via `ps -o rss=`.

Handlers are cheap sleeps, no LLM — we want harness memory, not LLM
client state. Budget: $0.

* test(bench): fan-out — don't gate on OC success rate, report numbers

Initial run showed OC parallel `--local` at 10-wide hits 40% failure
rate (17/30 across 3 runs). That's the finding, not a test bug —
process startup stampede + LLM rate limits. Bench now prints error
samples and reports the numbers instead of gating.

Minions side still gates at 90% (30/30 observed in practice).

* doc(benchmarks): Minions vs OpenClaw --local subagent dispatch

Real numbers on four claims: durability, throughput, fan-out, memory.
Same claude-haiku-4-5 call on both sides so the delta is queue+dispatch+
process cost on top of identical LLM work.

Headline: Minions rescues 10/10 from a SIGKILLed worker in 458ms while
OpenClaw --local loses all 10; ~10× faster per dispatch (778ms p50 vs
8086ms p50); ~21× faster at 10-wide fan-out AND 100% reliable vs OC's
43% failure rate; 2 MB vs 814 MB to keep 10 subagents in flight.

Honest caveats section covers what this doesn't test (OC gateway
multi-agent, load tests, other models). Fully reproducible via
test/e2e/bench-vs-openclaw/.

* doc(readme): inject Minions vs OpenClaw bench numbers

Headline deltas now in the Minions section: 10/10 vs 0/10 on crash,
~10× faster per dispatch, ~21× faster fan-out at 10-wide with 0%
failure vs 43%, ~400× less memory. Links to the full bench doc.

Prose first said Minions "fixes all six pains." Now it shows the
numbers that prove it.

* bench: production Wintermute benchmark — Minions 753ms vs sub-agent timeout

Real deployment: 45K-page brain on Render+Supabase. Task: pull 99 tweets,
write brain page, commit, sync. Minions: 753ms, $0. Sub-agent: gateway
timeout (>10s, couldn't even spawn under production load).

Also: 19,240 tweets backfilled across 36 months in 15 min at $0.
Sub-agents would cost $1.08 and fail 40% of spawns.

* bench: tweet ingestion — Minions 719ms vs OpenClaw 12.5s (17×)

Production benchmark with runnable test code:
- test/e2e/bench-vs-openclaw/tweet-ingest.bench.ts (reusable)
- docs/benchmarks/2026-04-18-tweet-ingestion.md (publishable)

Task: pull 100 tweets from X API, write brain page, commit, sync.
Minions: 719ms mean, $0, 100% success.
OpenClaw: 12,480ms mean, $0.03/run, 60% success (gateway timeouts).
At scale: 36-month backfill, 19K tweets, 15 min, $0 vs est. $1.08.

* doc(benchmarks): Wintermute production data point for Minions vs OpenClaw

Adds a production-environment data point to the Minions README section:
one month of tweet ingest on Wintermute (Render + Supabase + 45K-page brain)
ran end-to-end in 753ms for \$0.00 via Minions, while the equivalent
sessions_spawn hit the 10s gateway timeout and produced nothing.

Full methodology + logs in docs/benchmarks/2026-04-18-minions-vs-openclaw-production.md.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* feat(core): preferences.ts + cli-util.ts — foundations for v0.11.1

Adds two foundational modules that apply-migrations (Lane A-4), the
v0.11.0 orchestrator (Lane C-1), and the stopgap script (Lane C-4) all
depend on.

- src/core/preferences.ts: atomic-write ~/.gbrain/preferences.json
  (mktemp + rename, 0o600, forward-compatible for unknown keys) with
  validateMinionMode, loadPreferences, savePreferences. Plus
  appendCompletedMigration + loadCompletedMigrations for the
  ~/.gbrain/migrations/completed.jsonl log (tolerates malformed lines).
  Uses process.env.HOME || homedir() so $HOME overrides work in CI and
  tests; Bun's os.homedir() caches the initial value and ignores later
  mutations.
- src/core/cli-util.ts: promptLine(prompt) helper, extracted from
  src/commands/init.ts:212-224. Shared so init, apply-migrations, and
  the v0.11.0 orchestrator's mode prompt don't each reinvent it.

test/preferences.test.ts: 21 unit tests covering load/save atomicity,
0o600 perms, forward-compat for unknown keys, minion_mode validation,
completed.jsonl JSONL append idempotence, auto-ts population, malformed-
line tolerance in loadCompletedMigrations.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* feat(init): add --migrate-only flag (schema-only, no saveConfig)

Context: v0.11.0 migration orchestrators need a safe way to re-apply the
schema against an existing brain without risking a config flip. Today
running bare `gbrain init` with no flags defaults to PGLite and calls
saveConfig, which would silently overwrite an existing Postgres
database_url — caught by Codex in the v0.11.1 plan review as a
show-stopper data-loss bug.

The new --migrate-only path:
  - loadConfig() reads the existing config (does NOT call saveConfig)
  - errors out with a clear "run gbrain init first" if no config exists
  - connects via the already-configured engine, calls engine.initSchema(),
    disconnects
  - --json emits structured success/error payloads

Everything downstream in the v0.11.1 migration chain (apply-migrations,
the stopgap bash script, the package.json postinstall hook) will invoke
this flag rather than bare gbrain init.

test/init-migrate-only.test.ts: 4 tests covering the no-config error
path, --json error payload shape, happy-path with a PGLite fixture
(verifies config.json content is byte-identical after the call — the
real invariant), and idempotent rerun.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* feat(migrations): TS registry replaces filesystem migration scan

Context: Codex flagged that bun build --compile produces a self-contained
binary, and the existing findMigrationsDir() in upgrade.ts:145 walks
skills/migrations/v*.md on disk — which fails on a compiled install
because the markdown files aren't bundled. The plan's fix is a TS
registry: migrations are code, imported directly, visible to both source
installs and compiled binaries.

- src/commands/migrations/types.ts: shared Migration, OrchestratorOpts,
  OrchestratorResult types.
- src/commands/migrations/index.ts: exports the migrations[] array,
  getMigration(version), and compareVersions() (semver comparator).
  The feature_pitch data that lived in the MD file frontmatter now
  lives here as a code constant on each Migration, so runPostUpgrade's
  post-upgrade pitch printer can consume it without a filesystem read.
- src/commands/migrations/v0_11_0.ts: stub orchestrator + pitch. The
  full phase implementation lands in Lane C-1; for now the stub throws
  a clear "not yet implemented" so apply-migrations --list (Lane A-4)
  can still enumerate the migration.

test/migrations-registry.test.ts: 9 tests covering ascending-semver
ordering, feature_pitch shape invariants, getMigration lookup, and
compareVersions edge cases (equal / newer / older / single-digit
across major bumps).

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* feat(cli): gbrain apply-migrations — migration runner CLI

Reads ~/.gbrain/migrations/completed.jsonl, diffs against the TS migration
registry, runs pending orchestrators. Resumes status:"partial" entries
(the stopgap bash script writes these so v0.11.1 apply-migrations can
pick up where it left off). Idempotent: rerunning when up-to-date exits 0.

Flags:
  --list                    Show applied + partial + pending + future.
  --dry-run                 Print the plan; take no action.
  --yes / --non-interactive Skip prompts (used by runPostUpgrade + postinstall).
  --mode <a|p|o>            Preset minion_mode (bypasses the Phase C TTY prompt).
  --migration vX.Y.Z        Force-run one specific version.
  --host-dir <path>         Include $PWD in host-file walk (default is
                            $HOME/.claude + $HOME/.openclaw only).
  --no-autopilot-install    Skip Phase F.

Diff rule (Codex H9): apply when no status:"complete" entry exists AND
migration.version ≤ installed VERSION. Previously proposed rule was
"version > currentVersion", which would SKIP v0.11.0 when running v0.11.1;
regression test in apply-migrations.test.ts pins the correct semantics.

Registered in src/cli.ts CLI_ONLY Set; dispatched before connectEngine so
each phase owns its own engine/subprocess lifecycle (no double-connect
when the orchestrator shells out to init --migrate-only or jobs smoke).

test/apply-migrations.test.ts: 18 unit tests covering parseArgs for every
flag, indexCompleted/statusForVersion correctness (including stopgap-then-
complete transition), and buildPlan's four buckets (applied / partial /
pending / skippedFuture) with the Codex H9 regression pinned.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* feat(upgrade): runPostUpgrade tail-calls apply-migrations; postinstall hook

Closes the v0.11.0 mega-bug: migration skills never fired on upgrade.
`runPostUpgrade` now does two things:

  1. Cosmetic: prints feature_pitch headlines for migrations newer than
     the prior binary. Uses the TS registry (Codex K) instead of walking
     skills/migrations/*.md on disk — compiled binaries see the same list
     source installs do.
  2. Mechanical: invokes apply-migrations --yes --non-interactive in the
     same process so Phase F (autopilot install) doesn't hit a subprocess
     timeout wall. Catches + surfaces errors without failing the upgrade.

Also:
  - Drops the early-return on missing upgrade-state.json (Codex H8).
    runPostUpgrade now runs apply-migrations unconditionally; it's cheap
    when nothing is pending. This repairs every broken-v0.11.0 install on
    their next upgrade attempt.
  - Bumps the `gbrain post-upgrade` subprocess timeout in runUpgrade from
    30s → 300s (Codex H7). A v0.11.0→v0.11.1 migration that has to
    schema-init + smoke + prefs + host-rewrite + launchd-install exceeds
    30s trivially.
  - Removes now-dead findMigrationsDir + extractFeaturePitch helpers and
    their filesystem-reading imports (readdirSync, resolve).
  - src/cli.ts post-upgrade dispatch now awaits the async runPostUpgrade.

apply-migrations (Lane A-4):
  - First-install guard: loadConfig() check at the top. No brain
    configured = exit silently for --yes / --non-interactive (postinstall
    stays quiet on fresh `bun add gbrain`); explicit message on --list /
    --dry-run.

package.json:
  - New `postinstall` script: gbrain --version >/dev/null 2>&1 && gbrain
    apply-migrations --yes --non-interactive 2>/dev/null || true. The
    --version sanity check guards against a half-written binary (Codex
    review criticism). || true prevents `bun update gbrain` failure
    mid-upgrade.

Manual smoke verified: fresh $HOME with no config → apply-migrations
--yes silently exits 0; --dry-run prints the one-liner "No brain
configured... Nothing to migrate."

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* refactor(commands): extract library-level Core functions that throw not exit

Codex architecture finding #5: reusing CLI entry-point functions as Minions
handler bodies is wrong. If a Minion invokes runExtract / runEmbed /
runBacklinks / runLint and the handler hits a process.exit(1), the ENTIRE
WORKER process dies — killing every other in-flight job. Handlers need
library-level APIs that throw, and the CLI stays a thin wrapper that
catches + exits.

Per-command shape:
  - runXxxCore(opts): throws on validation errors, returns structured
    result. Handler-safe.
  - runXxx(args): arg parser; calls Core; catches; process.exit(1) on
    thrown errors. CLI-safe.

Shipped:
  - runExtractCore({ mode, dir, dryRun?, jsonMode? }) → ExtractResult
  - runEmbedCore({ slug? | slugs? | all? | stale? }) → void
  - runBacklinksCore({ action, dir, dryRun? }) → BacklinksResult
  - runLintCore({ target, fix?, dryRun? }) → LintResult

sync.ts is already correct — performSync throws; runSync wraps. No change.

import.ts deferred to v0.12.0 (its one process.exit fires only on a
missing dir arg; handlers always pass a dir, so worker-kill risk is
zero in practice). Noted in the plan's Out-of-scope.

Smoke verified: all four Core functions throw on invalid mode / missing
dir / not-found target instead of exiting the process.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* feat(jobs): Tier 1 handlers + autopilot-cycle (the killer handler)

registerBuiltinHandlers now handlers every operation autopilot needs to
dispatch via Minions + the single autopilot-cycle handler the autopilot
loop actually submits each interval.

Existing handlers (sync, embed, lint) rewired to call library-level Core
functions directly instead of the CLI wrappers. CLI wrappers call
process.exit(1) on validation errors; if a worker claimed a badly-formed
job, the WORKER PROCESS would die — killing every in-flight job. Cores
throw, so one bad job fails one job.

New handlers:
  - extract  → runExtractCore (mode: links|timeline|all, dir)
  - backlinks → runBacklinksCore (action: check|fix, dir)
  - autopilot-cycle → THE killer handler. Runs sync → extract → embed →
    backlinks inline. Each step wrapped in try/catch; returns
    { partial: true, failed_steps: [...] } when any step fails. Does NOT
    throw on partial failure — that would trigger Minion retry, and an
    intermittent extract bug would block every future cycle. Replaces
    the 4-job parent-child DAG proposed in early plan drafts (Codex
    H3/H4: parent/child is NOT a depends_on primitive in Minions).

import.ts handler still uses the CLI wrapper (runImport) — import's one
process.exit fires only on a missing dir arg and the handler always
passes a dir; Core extraction deferred to v0.12.0 when Tier 2 refactors
happen.

registerBuiltinHandlers promoted from private to exported for testability.

test/handlers.test.ts: 4 tests. Asserts every expected handler name
registers. Asserts autopilot-cycle against a nonexistent repo returns
{ partial: true, failed_steps: ['sync', 'extract', 'backlinks'] } — does
NOT throw. Asserts autopilot-cycle against an empty (but real) git repo
returns a result with a steps map, never throws.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* feat(autopilot): Minions dispatch + worker spawn supervisor + async shutdown

Autopilot now dispatches each cycle as a single `autopilot-cycle` Minion
job (with idempotency_key on the cycle slot) instead of running steps
inline. A forked `gbrain jobs work` child drains the queue durably,
supervised by autopilot. The user runs ONE install step
(`gbrain autopilot --install`) and gets sync + extract + embed + backlinks
+ durable job processing, with no separate worker daemon to manage.

Mode selection:
  - minion_mode=always OR pain_triggered (default), engine=postgres →
    Minions dispatch. Spawn child, submit autopilot-cycle each interval.
  - minion_mode=off, OR engine=pglite, OR `--inline` flag → run steps
    inline in-process, same as pre-v0.11.1. PGLite has an exclusive file
    lock that blocks a second worker process, so the inline path is the
    only path that works there.

Worker supervision:
  - spawn(resolveGbrainCliPath(), ['jobs', 'work'], { stdio: 'inherit' }).
    stdio:'inherit' avoids pipe-buffer blocking (Codex architecture #2).
  - On worker exit: 10s backoff + restart. Crash counter caps at 5 →
    autopilot stops with a clear error.
  - resolveGbrainCliPath() prefers argv[1] (cli.ts / /gbrain), then
    process.execPath (compiled binary suffix check), then `which gbrain`
    (installed to $PATH). NEVER blindly uses process.execPath, which on
    source installs is the Bun runtime, not `gbrain` (Codex architecture
    #1).

Shutdown:
  - Async SIGTERM/SIGINT handler: sends SIGTERM to worker, awaits its
    exit for up to 35s (the worker's own drain is 30s; we add buffer for
    signal-delivery latency), then SIGKILL if still alive.
  - Drops the old `process.on('exit')` lock-cleanup handler — its
    callback runs synchronously and can't wait for the worker drain.
    Lock file cleanup moved inside the async shutdown.

Lock-file mtime refresh every cycle (Codex C) so a long-lived autopilot
doesn't get declared "stale" by the next cron-fired invocation after 10
minutes.

Inline fallback path calls the new Core fns (runExtractCore, runEmbedCore)
instead of the CLI wrappers. That way a bad arg from inside the loop
can't process.exit() the autopilot itself (matches Codex #5).

test/autopilot-resolve-cli.test.ts: 3 tests covering argv[1]-as-gbrain,
argv[1]-as-cli.ts, and graceful error when no path resolves.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* feat(autopilot): env-aware install + OpenClaw bootstrap injection

Expand installDaemon from 2 targets (macOS launchd, Linux crontab) to 4:

  - macos              → launchd plist (unchanged)
  - linux-systemd      → ~/.config/systemd/user/gbrain-autopilot.service
                         with Restart=on-failure, RestartSec=30, and an
                         is-system-running probe to confirm the user bus
                         actually works (Codex architecture #7 hardened —
                         the naive /run/systemd/system existence check was
                         a false-positive magnet)
  - ephemeral-container → detects RENDER / RAILWAY_ENVIRONMENT /
                          FLY_APP_NAME / /.dockerenv. Crontab is unreliable
                          here (wiped on deploy), so we write
                          ~/.gbrain/start-autopilot.sh and tell the user
                          to source it from their agent's bootstrap
  - linux-cron         → existing crontab path (unchanged)

detectInstallTarget() + --target flag for explicit override. Also:
  - --inject-bootstrap / --no-inject control OpenClaw ensure-services.sh
    auto-injection. Default is ON when OpenClaw is detected (OPENCLAW_HOME
    env var, openclaw.json in CWD or $HOME, or an ensure-services.sh
    found). Injection adds ONE line with a `# gbrain:autopilot v0.11.0`
    marker and writes .bak.<ISO-timestamp> before touching the file.
    Idempotent — the marker check prevents double injection.

uninstallDaemon mirrors all four targets. A user can now run
`gbrain autopilot --uninstall` after moving hosts (macOS laptop → Linux
server) and the uninstall will find + remove every artifact.

writeWrapperScript now uses resolveGbrainCliPath() instead of blindly
baking process.execPath into the wrapper script — on source installs
that path is the Bun runtime, not gbrain (Codex architecture #1 fix
propagated to the install path too).

test/autopilot-install.test.ts: 4 tests covering detectInstallTarget's
platform + env-var branches. Deeper E2E coverage (systemd unit file
contents, ephemeral start-script contents + exec bit, OpenClaw marker
injection + .bak) lives in Task 14's E2E fixture test.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* feat(migrations): v0.11.0 orchestrator — phases A through G, full implementation

Replaces the stub from commit de027ce. The orchestrator runs all seven
phases of the v0.11.0 Minions adoption migration idempotently, resumable
from any prior status:"partial" run (the stopgap bash script writes
those).

Phases:
  A. Schema  — `gbrain init --migrate-only` (NEVER bare `gbrain init`,
               which defaults to PGLite and clobbers existing configs —
               Codex H1 show-stopper).
  B. Smoke   — `gbrain jobs smoke`. Abort loudly on non-zero.
  C. Mode    — --mode flag wins. Preserved from prefs on resume. Non-TTY
               or --yes defaults pain_triggered with explicit print.
               Interactive: numbered 1/2/3 menu via shared promptLine.
  D. Prefs   — savePreferences({minion_mode, set_at, set_in_version}).
  E. Host    — AGENTS.md marker injection + cron manifest rewrites. For
               cron entries whose skill matches a gbrain builtin
               (sync/embed/lint/import/extract/backlinks/autopilot-cycle)
               rewrites kind:agentTurn → kind:shell with a
               gbrain jobs submit command. PGLite branch keeps --follow
               (inline execution, the only path that works without a
               worker daemon); Postgres branch drops --follow + adds
               --idempotency-key ${handler}:${slot} so long cron jobs
               don't stack up (same Codex fix as the autopilot-cycle
               dispatch). For non-builtin handlers (host-specific, like
               ea-inbox-sweep, frameio-scan, x-dm-triage) emits a
               structured TODO row to
               ~/.gbrain/migrations/pending-host-work.jsonl so the host
               agent can walk through plugin-contract work per
               skills/migrations/v0.11.0.md.
  F. Install — `gbrain autopilot --install --yes`. Best-effort (failure
               doesn't abort; user can run manually).
  G. Record  — append to completed.jsonl. status:"complete" unless
               pending_host_work > 0, in which case status:"partial" +
               apply_migrations_pending: true.

Safety guards (Codex code-quality tension #3: strict-skip, no rollback):
  - Scope: $HOME/.claude + $HOME/.openclaw only by default. --host-dir
    must be explicit to include $PWD or any other path.
  - Symlink escape: SKIP if the resolved target leaves the scoped root.
  - >1 MB files: SKIP with warning.
  - Permission denied: SKIP with warning; other files continue.
  - Malformed JSON manifest: SKIP with parse error logged; continue.
  - mtime re-check right before write: bail the file if changed between
    read + write; other files continue.
  - Every edit writes a .bak.<ISO-timestamp> sibling first (second-
    precision so two same-day runs don't collide).
  - Idempotency: `_gbrain_migrated_by: "v0.11.0"` JSON property marker
    on each rewritten cron entry (JSON can't have comments — Codex G);
    AGENTS.md marker `<!-- gbrain:subagent-routing v0.11.0 -->`.
  - TODO dedupe: JSONL appends deduped by (handler, manifest_path) so
    reruns don't grow the file.

Post-run summary: when pending_host_work > 0, prints a one-liner
pointing the user at the JSONL path + the v0.11.0 skill file. The skill
(Lane C-3 / C-4) is the host-agent instruction manual.

test/migrations-v0_11_0.test.ts: 18 tests covering:
  - AGENTS.md injection: happy path, .bak creation, idempotent rerun,
    --dry-run no-op, symlink-escape SKIP, >1MB SKIP.
  - Cron rewrite: builtin handlers rewrite to shell+gbrain jobs submit,
    non-builtins emit JSONL TODOs without touching the manifest, mixed
    manifests get both treatments in one pass, idempotent rerun, TODO
    dedupe, malformed JSON SKIP, no-entries-array SKIP, --dry-run no-op.
  - findAgentsMdFiles + findCronManifests: scoped walk to $HOME/.claude +
    $HOME/.openclaw, --host-dir opt-in for $PWD.
  - BUILTIN_HANDLERS frozen at the canonical 7 names.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* feat(skill): port skillify from Wintermute, pair with check-resolvable

Skillify is the "meta skill": turn any raw feature or script into a
properly-skilled, tested, resolvable, evaled unit of agent-visible
capability. Proven in production on Wintermute; paired with gbrain's
existing `check-resolvable` it becomes a user-controllable equivalent of
Hermes' auto-skill-creation — you decide when and what, the tooling
keeps the checklist honest.

Shipped:
  - skills/skillify/SKILL.md — ported from ~/git/wintermute/workspace/
    skills/skillify/SKILL.md. Genericized:
      * /data/.openclaw/workspace → \${PROJECT_ROOT} (runtime-detected).
      * services/voice-agent/__tests__/ → test/ (detected from repo).
      * Manual `grep skills/... AGENTS.md` replaced with a reference to
        `gbrain check-resolvable`, which does reachability + MECE + DRY
        + gap detection properly instead of grep-matching a path string.
  - scripts/skillify-check.ts — ported from
    ~/git/wintermute/workspace/scripts/skillify-check.mjs. Preserves the
    --recent flag and --json output shape. Detects project root via
    package.json walkup; detects test dir (test/ → __tests__/ → tests/
    → spec/). Runs the 10-item checklist per target and exits non-zero
    if any required item is missing.
  - test/skillify-check.test.ts — 4 CLI tests: happy-path against
    publish.ts (known-skilled), --json shape + schema, --recent smoke,
    bogus-target exit code.
  - skills/RESOLVER.md — adds the trigger row ("Skillify this", "is
    this a skill?", "make this proper") → skills/skillify/SKILL.md.
  - skills/manifest.json — adds the skillify entry so the conformance
    test passes.

Why the pair:
  * Hermes auto-creates skills in the background. Fine until you don't
    know what the agent shipped — checklists decay silently.
  * gbrain ships the same capability as two user-controlled tools:
    /skillify builds the checklist, gbrain check-resolvable validates
    reachability + MECE + DRY across the whole skill tree.
  * Human keeps judgment. Tooling keeps the checklist honest.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* docs(v0.11.1): cron-via-minions convention, plugin-handlers guide, minions-fix, skill updates

New reference docs:
  - skills/conventions/cron-via-minions.md — the rewrite convention for
    cron manifests. Shows the Postgres (fire-and-forget + idempotency-
    key) vs PGLite (--follow inline) branch; explains why builtin-only
    auto-rewrite is safe + how host-specific handlers get the plugin
    contract.
  - docs/guides/plugin-handlers.md — the plugin contract for host-
    specific Minion handlers. Code-level registration via import +
    worker.register(), not a data file (Codex D: handlers.json was an
    RCE surface). Concrete TypeScript skeleton + handler contract
    (ctx.data, ctx.signal, ctx.inbox) + full migration flow from TODO
    JSONL to a rewritten cron entry.
  - docs/guides/minions-fix.md — user-facing troubleshooting for
    half-migrated v0.11.0 installs. Paste-one-liner for the stopgap,
    gbrain apply-migrations path for v0.11.1+, verification commands,
    failure-mode recipes.

Rewrites + updates:
  - skills/migrations/v0.11.0.md — body restored as the host-agent
    instruction manual. Audience is the host agent reading
    ~/.gbrain/migrations/pending-host-work.jsonl after the CLI
    orchestrator has done the mechanical phases. Walks each TODO type
    through the 10-item skillify checklist (plugin contract, ship
    bootstrap, unit tests, integration tests, LLM evals, resolver
    trigger, trigger eval, E2E smoke, brain filing, check-resolvable).
    Reverses the earlier "delete the body" decision (1B) because the
    body serves a different audience now — host-agent, not CLI
    documentation.
  - skills/cron-scheduler/SKILL.md — Phase 4 ("Register with host
    scheduler") now references cron-via-minions + plugin-handlers.
  - skills/maintain/SKILL.md — new "Fix a half-migrated install"
    section with the apply-migrations recipe.
  - skills/setup/SKILL.md — new Phase C.5 "One-step autopilot +
    Minions install (v0.11.1+)" explaining the four install targets
    + the OpenClaw auto-injection default.
  - docs/GBRAIN_SKILLPACK.md — Operations section adds the three new
    guides + the subagent-routing and cron-routing SKILLPACK notes
    (v0.11.0+).

All 167 related tests (conformance + resolver + skillify-check + v0_11_0
orchestrator) stay green.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* feat(v0.11.1): stopgap script + CLAUDE.md directive + README + CHANGELOG + version bump

scripts/fix-v0.11.0.sh — the paste-command for broken-v0.11.0 installs.
Released on the v0.11.1 tag so:
  curl -fsSL https://raw.githubusercontent.com/garrytan/gbrain/v0.11.1/scripts/fix-v0.11.0.sh | bash
always works (master branch could be renamed). 8 steps: schema apply,
smoke, mode prompt (non-TTY defaults pain_triggered), atomic write of
preferences.json (0o600), append completed.jsonl with status:"partial"
and apply_migrations_pending:true so the v0.11.1 apply-migrations run
resumes correctly (does NOT poison the permanent migration path —
Codex H2 avoidance), AGENTS.md + cron/jobs.json detection with guidance
printed as text only (never auto-edits from a curl-piped script), and a
closing line telling the user to run `gbrain autopilot --install` as the
one-stop finisher.

CLAUDE.md — new "Migration is canonical, not advisory" section pinning
the design principle. Any host-repo change (AGENTS.md, cron manifests,
launchctl units) is GBrain's responsibility via the migration; the
exception is host-specific handler registration, which goes via the
code-level plugin contract in docs/guides/plugin-handlers.md.

README.md — new sections:
  - "v0.11.0 migration didn't fire on your upgrade?" with both repair
    paths (v0.11.1 binary and pre-v0.11.1 stopgap).
  - "Skillify + check-resolvable: user-controllable auto-skill-creation"
    explaining why the user-controlled pair beats Hermes-style auto
    generation. Includes the scripts/skillify-check.ts invocation.

CHANGELOG.md — v0.11.1 entry (per CLAUDE.md voice: lead with what the
user can now do that they couldn't before; frame as benefits, not files
changed). Covers: mega-bug fix + apply-migrations + postinstall +
stopgap, autopilot-supervises-worker + single-install-step + env-aware
targets, Core fn extraction so handlers don't kill workers, skillify +
check-resolvable pair, host-agnostic plugin contract replacing
handlers.json (RCE concern), gbrain init --migrate-only, TS migration
registry + H8/H9 diff-rule fixes, CLAUDE.md directive. All Codex hard
blockers (H1, H3/H4, H5, H6, H7, H8, H9, K) + architecture issues
(#1/#2/#4/#5/#7) resolved.

package.json — version bump 0.11.0 → 0.11.1.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* test(e2e): migration-flow E2E against live Postgres + Bun env quirk fix

Ships test/e2e/migration-flow.test.ts — the end-to-end integration test
for the v0.11.0 orchestrator. Spins up against a live Postgres (gated
on DATABASE_URL per CLAUDE.md lifecycle) and exercises four scenarios:

  - Fresh install: schema apply (Phase A via `gbrain init --migrate-only`)
    → smoke (Phase B) → mode resolution (C) → prefs (D) → host rewrite
    (E, empty fixture) → record (G). Asserts preferences.json exists with
    0o600, completed.jsonl has a v0.11.0 entry, autopilot install was
    skipped per --no-autopilot-install.
  - Idempotent rerun: second orchestrator invocation on a completed
    install doesn't blow up; mode stays stable.
  - Host rewrite mixed manifest: 4-entry cron/jobs.json with 2 gbrain-
    builtin handlers (sync, embed) + 2 non-builtin (ea-inbox-sweep,
    morning-briefing). Asserts builtins rewrite to `gbrain jobs submit`
    kind:shell, non-builtins are LEFT on kind:agentTurn, and 2 JSONL
    TODOs are emitted with correct shape. AGENTS.md gets the marker
    injected. Status is "partial" because pending-host-work > 0.
  - Resumable: stopgap writes a partial completed.jsonl row first;
    orchestrator re-runs successfully against it and appends a new
    post-orchestrator entry. 1 partial + 1 complete = 2 rows total.

Critical fix surfaced by the E2E: src/commands/migrations/v0_11_0.ts's
three execSync calls (gbrain init --migrate-only, gbrain jobs smoke,
gbrain autopilot --install) now explicitly pass `env: process.env`.
Bun's execSync default does NOT propagate post-start `process.env.PATH`
mutations to subprocesses — only the initial PATH snapshot. Without the
explicit env, any user-side env tweak (e.g. setting GBRAIN_DATABASE_URL
in a script before calling the orchestrator) would be invisible to the
orchestrator's subprocesses. This is also the reason the E2E needs a
PATH shim installed at module-load time to expose the `gbrain` command.

test/init-migrate-only.test.ts: subprocess env now strips DATABASE_URL
and GBRAIN_DATABASE_URL. The "no config" error-path tests need
loadConfig() to return null, which it won't if the env-var fallback at
src/core/config.ts:30 fires. Before this fix, running the unit tests
with DATABASE_URL set (e.g. during an E2E run) caused false failures
because `gbrain init --migrate-only` saw the env var and succeeded.

Full test totals with live Postgres: 1265 pass, 0 fail, 3497 expect
calls, 67 files, ~95s.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* chore: bump VERSION file to 0.11.1

Commit 5c4cf1d bumped package.json version to 0.11.1 but missed the
root VERSION file. src/version.ts reads from package.json so
`gbrain --version` prints 0.11.1 correctly, but any tool or script
that reads the VERSION file directly (like /ship's idempotency check)
saw the stale 0.11.0.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* feat(v0.11.1): doctor self-heal check + skillpack-check command for cron health reports

Closes the discoverability hole from the v0.11.0 mega-bug: once a user is
on v0.11.1 (or later), every `gbrain doctor` invocation immediately
surfaces a half-migrated state, and `gbrain skillpack-check` gives host
agents (Wintermute's morning-briefing, any OpenClaw cron) a single
exit-coded JSON pipe to check from their own skills.

gbrain doctor — two new checks:
  1. Filesystem-only (fires on every `doctor` invocation, even --fast):
     if `~/.gbrain/migrations/completed.jsonl` has any status:"partial"
     entry with no matching status:"complete" for the same version, print
     `MINIONS HALF-INSTALLED (partial migration: vX.Y.Z). Run: gbrain
     apply-migrations --yes`. Typical cause is the stopgap wrote a
     partial record but nobody ran `apply-migrations` afterward.
  2. DB-path: if schema version is v7+ (Minions present) AND
     `~/.gbrain/preferences.json` is missing, print the same banner.
     Catches installs that never ran the stopgap or apply-migrations at
     all — the classic v0.11.0 "upgrade landed, migration never fired"
     state.

Both checks status:"fail" so doctor exits non-zero when either fires.
Test `test/doctor-minions-check.test.ts` pins the five branches
(partial present → FAIL, partial+complete → quiet, no-jsonl → quiet,
multiple versions named correctly, human-readable banner contains the
exact "MINIONS HALF-INSTALLED" phrase Wintermute's cron can grep for).

gbrain skillpack-check — new command + skill:
  - `src/commands/skillpack-check.ts` wraps `doctor --fast --json` +
    `apply-migrations --list` into one JSON report with `{healthy,
    summary, actions[], doctor, migrations}`. Exit 0 on healthy, 1 on
    action-needed, 2 on determine-failure. `--quiet` flag for cron
    pipes that want exit-code-only behavior.
  - `actions[]` is the remediation list. Doctor messages of the form
    `... Run: <cmd>` get their command extracted (regex fixed to match
    the full remainder of the line, not just the first word). Pending
    or partial migrations push `gbrain apply-migrations --yes` to the
    front of actions[].
  - `gbrainSpawn()` helper resolves the gbrain invocation correctly on
    compiled binary installs (`argv[1] = /usr/local/bin/gbrain`) AND
    source installs (`argv[1] = src/cli.ts`, prefix with `bun run`).
    Same Codex #1 fix pattern as autopilot's resolveGbrainCliPath.
  - `skills/skillpack-check/SKILL.md` teaches agents when to run it,
    what to do with the output, and anti-patterns (don't run without
    --quiet in a cron that emails; don't ignore exit 2).
  - Registered in skills/RESOLVER.md and skills/manifest.json.

Test `test/skillpack-check.test.ts` (5 tests) covers healthy fresh
install, half-migrated exit-1 with apply-migrations in actions[],
--quiet suppresses stdout in both states, --help prints usage, summary
includes top action when multiple are present.

1192 unit tests pass (+15 new). The 38 failing tests are all
DATABASE_URL E2Es — same pre-existing pattern, unchanged by this
commit.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* doc(v0.11.1): reframe README + minions-fix — v0.11.0 was never released

v0.11.0 was cut but never released publicly. v0.11.1 is the first
public Minions ship, and fixes the upgrade-migration mega-bug so it
self-heals on every future `gbrain upgrade` + `bun update gbrain`.
The README was wrongly framing the fix as a retrospective for v0.11.0
users — none exist, so remove it.

README changes:
  - Delete the "v0.11.0 migration didn't fire on your upgrade?" section.
    Replace with "Health check and self-heal": the `gbrain doctor`,
    `gbrain skillpack-check --quiet`, and `gbrain skillpack-check | jq`
    recipes that ship in v0.11.1. Still links to docs/guides/minions-fix.md
    for deeper troubleshooting.
  - Promote the production benchmark to top billing. The previous section
    led with the lab benchmark (same LLM, localhost) and buried the
    production data point as a single follow-up sentence. Real deployment
    numbers are the stronger signal:
      * 753ms vs >10s gateway timeout (sub-agent couldn't even spawn)
      * $0.00 vs ~$0.03 per run
      * 100% vs 0% success rate under 19-cron production load
      * 36-month tweet backfill: 19,240 tweets, ~15 min, $0.00
    Lab numbers stay (separate table, labeled "controlled environment")
    so readers can see both layers.
  - Add the "The routing rule" closer: Deterministic → Minions, Judgment
    → Sub-agents. This is the clearest framing in the production
    benchmark doc and belongs in the README so readers leave with the
    right mental model. `minion_mode: pain_triggered` automates it.

docs/guides/minions-fix.md rewrite:
  - Reframe as: v0.11.0 never released, v0.11.1 is the first ship,
    `gbrain apply-migrations --yes` is canonical. Stopgap stays
    documented for pre-v0.11.1 branch builds (e.g. Wintermute's
    minions-jobs checkout before v0.11.1 tags).
  - Add the detection + verification commands (doctor + skillpack-check)
    at the top.
  - Cross-reference skills/skillpack-check/SKILL.md as the agent-facing
    health-check pattern.

Zero lingering "v0.11.0 released" references in README or minions-fix.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* fix(doctor): remove "schema v7+ no prefs → FAIL" check (too aggressive)

CI failure in Tier 1 Mechanical E2E:
  (fail) E2E: Doctor Command > gbrain doctor exits 0 on healthy DB

Root cause: the doctor half-migration detection added two checks. The
second check (`schema v7+ AND ~/.gbrain/preferences.json missing →
minions_config FAIL`) was too aggressive. It treated a valid fresh-
install state as broken.

`gbrain init` against Postgres applies schema v7 but doesn't write
preferences.json — that's the migration orchestrator's Phase D, which
only runs via `apply-migrations`. Between `init` finishing and the user
running `apply-migrations`, the install is legitimately in a
"schema-applied, no prefs" state. Doctor was exiting 1 on this valid
state, breaking the pre-existing CI test that init's + docters a
healthy DB.

Fix: drop the check. The filesystem check (step 3 — partial-completed
without a matching complete) is sufficient signal for genuine half-
migration. Added a regression test pinning the exact CI scenario: no
completed.jsonl present, no preferences.json, doctor must not fail any
minions_* check.

Also removes the now-unused `preferencesPaths` import.

Verified against live Postgres: CI-equivalent `gbrain doctor` + `gbrain
doctor --json` both pass. Full suite: 1281/1281 tests pass.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* doc(readme): Minions section — lead with the story, compress the rest

The previous section opened with "six daily pains" as a numbered list
before the hook, buried the production numbers halfway down, and had
a table explaining how each pain gets fixed. Fine for a spec doc;
wrong for a README that needs to land the impact fast.

Rewrite:
  - Lead with "your sub-agents won't drop work anymore" — the reason
    a reader is here.
  - Production numbers promoted, framed as a story: "Here's my
    personal OpenClaw deployment: one Render container, Supabase
    Postgres holding a 45,000-page brain, 19 cron jobs firing on
    schedule, the X Enterprise API on the wire..." Gives the reader
    the setup before the punchline.
  - The routing rule (deterministic → Minions, judgment → sub-agents)
    survives unchanged. It's the clearest framing in the whole section.
  - Lose the "how each pain gets fixed" table. Compress the six pains
    + their fixes into one paragraph that names the primitives by
    name (max_children, timeout_ms, child_done inbox, cascade cancel,
    idempotency keys, attachment validation). Readers who want depth
    click through to skills/minion-orchestrator/SKILL.md.
  - Close with "not incrementally better — categorically different"
    and the three headline numbers.
  - Drop the separate Lab Numbers table; the production numbers are
    stronger and the lab data is one click away via the link.

Lines: 75 → 42. Same signal, less scroll.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* doc: scrub X Enterprise API + @garrytan references from user-facing docs

User feedback: shouldn't name the specific enterprise-tier API product
or the account in the README or benchmark docs. Genericize:

  - "X Enterprise API on the wire" → drop entirely; the 19-cron load
    story carries the setup without naming the vendor
  - "X Enterprise API ($50K/mo firehose)" → "external API"
  - "@garrytan tweets" → "my social posts"
  - "Pull ~100 @garrytan tweets" → "Pull ~100 of my social posts"
  - "X Enterprise API (full-archive)" env var comment → "external API
    bearer token"

Scope:
  - README.md — the Minions production story line + scaling callout
  - docs/benchmarks/2026-04-18-minions-vs-openclaw-production.md
  - docs/benchmarks/2026-04-18-tweet-ingestion.md

Plain "X API" references in the tweet-ingestion methodology stay —
those describe which public HTTP endpoint was called, not the
enterprise-tier product. Benchmark doc filenames (tweet-ingestion.md)
stay to preserve inbound links; content is genericized.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* doc(readme): Skillify section — match Minions energy, land the category shift

The previous section was competent but undersold what skillify actually
is. Rewrite matches the Minions section's shape: lead with the hook,
tell the story, land the punchline.

Key changes:
  - Title: "your skills tree stops being a black box." Names the thing
    skillify actually solves.
  - Open with the problem: Hermes auto-creates skills as a background
    behavior. Six months later you have an opaque pile nobody's read
    or tested. Make the liability concrete.
  - Promote the 10 items by name (SKILL.md + script + unit tests +
    integration tests + LLM evals + resolver trigger + trigger eval +
    E2E + brain filing + check-resolvable audit). Showing the list
    makes the scope of the unlock visible.
  - New subsection "Why this is the right answer for OpenClaw" names
    the debugging-the-black-box pain directly. Skillify makes the tree
    legible: when something breaks, you know which layer (contract,
    test, eval, trigger, or route) to inspect. When anything goes
    stale, check-resolvable flags it.
  - Close with "compounding quality instead of compounding entropy" +
    "not a nice-to-have. It's the piece that makes the skills tree
    survive six months."
  - Expand the code block to include `gbrain check-resolvable` (the
    other half of the pair) so readers see the whole workflow.

Length goes from 17 to 34 lines — still shorter than Minions, still
one section. Worth the space because this is a category shift for
how agent skills get built, not a feature.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

---------

Co-authored-by: Claude Opus 4.6 (1M context) <noreply@anthropic.com>
Co-authored-by: root <root@localhost>
