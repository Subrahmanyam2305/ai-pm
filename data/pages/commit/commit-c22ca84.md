---
title: >-
  feat: v0.13 frontmatter relationship indexing — YAML becomes typed graph edges
  (#231)
type: commit
slug: commit-c22ca84
createdAt: '2026-04-19T23:05:27Z'
sha: c22ca847721e00d0a10c000412723a2fbcee195d
short_sha: c22ca84
author: garrytan
date: '2026-04-19T23:05:27Z'
message: >-
  feat: v0.13 frontmatter relationship indexing — YAML becomes typed graph edges
  (#231)


  * feat(schema): links provenance + engine plumbing (v0.13)


  Adds link_source, origin_page_id, origin_field columns with

  UNIQUE NULLS NOT DISTINCT constraint + CHECK constraint. New indexes

  on link_source + origin_page_id.


  migrate.ts v11 handles idempotent upgrade path for existing brains.

  Both engines: addLink/addLinksBatch threads new columns (4→7 col

  unnest). removeLink gains linkSource filter. getLinks/getBacklinks

  return new columns.


  New engine method findByTitleFuzzy(name, dirPrefix?, minSim?) uses

  pg_trgm % operator + similarity(). Drives the v0.13 resolver's

  fuzzy-match step with zero LLM/embedding cost.


  * feat(graph): frontmatter edge extraction + slug resolver (v0.13)


  Canonical FRONTMATTER_LINK_MAP: field → type + direction + dir-hint

  for 10 frontmatter patterns (company/companies, key_people, investors,

  attendees, partner, lead, founded, sources, source, related/see_also).


  Direction semantics: "incoming" means resolved value is the FROM side

  so subject-of-verb reads naturally (pedro → meeting, not backwards).


  makeResolver(engine, {mode}) — two-mode resolver:
    batch (migration): slug → dir-hint → pg_trgm. NEVER hits search.
    live (put_page):   + optional search fallback with expand=false
                       (dodges hidden Haiku per operations-query learning).
  Per-run cache: same name → single DB lookup.


  extractFrontmatterLinks handles arrays-of-objects (investors:

  [{name: 'Sequoia', role: 'lead'}]), skips bad types silently,

  tracks unresolved names for the summary report.


  extractPageLinks is now async. LinkCandidate gains fromSlug,

  linkSource, originSlug, originField. Returns {candidates, unresolved}.


  22 new tests: field-map coverage, direction semantics, source vs

  sources, resolver fallback chain (batch + live), cache hit, bad

  types skipped, context enrichment, FRONTMATTER_LINK_MAP integrity.


  * feat(auto-link): bidirectional reconciliation + unresolved response


  put_page auto-link post-hook now handles incoming-direction frontmatter

  edges. Reconciliation splits candidates into out (fromSlug === slug)

  and in (fromSlug !== slug — frontmatter fields like key_people on a

  company page emit person → company edges).


  Safe reconciliation via origin_page_id scoping: we only touch

  link_source='frontmatter' edges where origin_slug = the page being

  written. Markdown + manual edges survive untouched. Edges created

  by OTHER pages' frontmatter also survive.


  put_page response extends auto_links with unresolved: Array<{field,

  name}>. Agents writing attendees: [Pedro, Alex] where Alex doesn't

  resolve see it in the response and can queue for enrichment.

  Additive — existing agents unaffected.


  extract.ts: delete the local 5-field extractFrontmatterLinks + local

  inferLinkType. FS-source now calls canonical link-extraction.ts via

  a synthetic resolver backed by the allSlugs Set. --include-frontmatter

  flag (default OFF in v0.13 for back-compat; migration explicitly

  enables for the one-time backfill). Top-20 unresolved names summary

  when active.


  * feat(migration): v0.13.0 orchestrator


  3-phase orchestrator (schema → backfill → verify → record) follows

  the v0_12_2.ts pattern. Phase A triggers migrate.ts v11 via

  gbrain init --migrate-only. Phase B runs:

    gbrain extract links --source db --include-frontmatter

  to backfill frontmatter edges for every existing page. Uses the

  batch-mode resolver (pg_trgm only, no LLM calls, zero API cost).

  Ignores auto_link=false config — migration is canonical, the

  auto_link flag controls per-write post-hook not one-time schema

  work.


  Idempotent + resumable via ON CONFLICT DO NOTHING + origin_page_id

  scoping. Wall-clock budget: 2-5 min on 46K-page brains.


  Registered in migrations/index.ts. apply-migrations test updated

  to include v0.13.0 in skippedFuture for older installed versions.


  * feat(release): upgrade-errors.jsonl trail + doctor surfacing


  upgrade.ts catches post-upgrade subprocess failures as best-effort

  today (line 65 comment: "post-upgrade is best-effort, don't fail

  the upgrade"). When that chain silently fails, users end up with

  half-upgraded brains and no signal.


  v0.13: on post-upgrade failure, append a structured record to

  ~/.gbrain/upgrade-errors.jsonl with ts, phase, versions, error

  message, and a paste-ready recovery hint.


  doctor.ts reads the jsonl and surfaces the latest entry with a

  warn-status check. User runs gbrain doctor, sees exactly what

  failed, pastes the recovery command, files an issue if needed.


  Applies to every future release — doctor grows with the codebase

  without per-release edits. The CHANGELOG pattern ("To take advantage

  of v[version]" block) mirrors this in user-facing form.


  * chore: bump version and changelog (v0.13.0)


  v0.13.0 — Frontmatter Relationship Indexing.


  Adds the "To take advantage of v[version]" block pattern to

  CHANGELOG format (CLAUDE.md documents the requirement going

  forward). Pairs with the upgrade-errors.jsonl + doctor surfacing

  to close the "half-upgraded brain, no signal" loop.


  UPGRADING_DOWNSTREAM_AGENTS.md gets a v0.13 section: no-action-

  required verdict for most skills, optional diffs for meeting-

  ingestion / enrich / idea-ingest if they want to consume

  auto_links.unresolved.


  skills/migrations/v0.13.0.md is the user-facing upgrade skill.


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  * fix(v0.13): adversarial review P0s


  Codex + Claude adversarial review caught 4 critical issues in the

  v0.13 implementation. Fixing before ship.


  1. findByTitleFuzzy SET LOCAL was a no-op. postgres.js auto-commits
     each sql`` so SET LOCAL pg_trgm.similarity_threshold committed
     before the `%` operator ran against it. Resolver used server
     default (0.3, not 0.55) → way too many fuzzy matches, wrong
     links on a 46K-page brain. Switched to inline
     `similarity(title, $1) >= $N` which has no transaction scoping.
     Added `ORDER BY sim DESC, slug ASC` for deterministic
     tie-breaking (prevents reconciliation churn on re-runs).

  2. v11 migration now checks Postgres ≥ 15 before applying
     UNIQUE NULLS NOT DISTINCT. Old Supabase projects on PG14 would
     have dropped the old unique constraint and failed to add the
     new one, corrupting the uniqueness invariant. The check raises
     a clear error with the actual PG version, leaving the old
     constraint in place.

  3. v11 migration now backfills NULL link_source → 'markdown' for
     pre-v0.13 legacy rows. Without this, reconciliation's existKey
     comparison treats NULL and 'markdown' as equivalent but the
     unique constraint sees them as distinct (NULLS NOT DISTINCT
     only collapses NULL with NULL, not NULL with 'markdown'). Result
     was duplicate edges accumulating forever. Treating legacy as
     markdown is the accurate best-guess — pre-v0.13 auto-link only
     emitted markdown edges.

  4. v0_13_0.ts orchestrator now uses process.execPath, not a bare
     `gbrain` on PATH. After `gbrain upgrade` rewrites the binary,
     alias shadowing / PATH caching / multiple installs could
     resolve a stale `gbrain` binary. process.execPath is always
     the binary that loaded this migration module.

  Phase C verify clarified: reports page + link counts and points to

  Phase B's own stdout as the authoritative signal for backfill

  results (extract.ts already prints `Links: created N from M pages`).


  * docs: scrub real names from public docs + add privacy rule to CLAUDE.md


  Public artifacts (CHANGELOG, skills, docs) should never reveal real

  contacts, companies, funds, or private agent-fork names from any

  user's brain. When a doc copies a query like `gbrain graph diana-hu`

  or names a fork like `Wintermute`, that real name gets indexed,

  cross-referenced, and distributed with every release.


  CLAUDE.md gains a "Privacy rule: scrub real names from public docs"

  section with:

  - What counts as public (CHANGELOG, README, docs/, skills/, PR bodies,
    commit messages, code comments)
  - Name mapping table (agent forks → your agent fork; example person →
    alice-example; example fund → fund-a; etc.)
  - Distinction between illustrative API examples with household brands
    (Stripe, Brex) and queries that reveal real relationships

  Applied the rule to v0.13 scope:

  - CHANGELOG v0.13 entry: Pedro/Diana/Wintermute/Sequoia/Benchmark/a16z
    all replaced with alice/charlie/fund-a/acme/agent-fork placeholders
  - skills/migrations/v0.13.0.md: same

  - docs/UPGRADING_DOWNSTREAM_AGENTS.md: Wintermute references scrubbed
    throughout (pre-v0.13 and v0.13 sections)
  - CLAUDE.md: "Brain skills (from Wintermute)" → "(ported from an
    upstream agent fork)", internal Wintermute provenance notes
    genericized, "Garry finds fragile upgrade paths" → "the gbrain
    maintainers find fragile upgrade paths" in the template

  Pre-v0.13 historical CHANGELOG entries (v0.10-v0.12) left alone —

  those are shipped releases; rewriting changes public history.


  ---------


  Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/c22ca847721e00d0a10c000412723a2fbcee195d
---
# feat: v0.13 frontmatter relationship indexing — YAML becomes typed graph edges (#231)

**Author**: Garry Tan
**Date**: 2026-04-19T23:05:27Z
**SHA**: c22ca847721e00d0a10c000412723a2fbcee195d


* feat(schema): links provenance + engine plumbing (v0.13)

Adds link_source, origin_page_id, origin_field columns with
UNIQUE NULLS NOT DISTINCT constraint + CHECK constraint. New indexes
on link_source + origin_page_id.

migrate.ts v11 handles idempotent upgrade path for existing brains.
Both engines: addLink/addLinksBatch threads new columns (4→7 col
unnest). removeLink gains linkSource filter. getLinks/getBacklinks
return new columns.

New engine method findByTitleFuzzy(name, dirPrefix?, minSim?) uses
pg_trgm % operator + similarity(). Drives the v0.13 resolver's
fuzzy-match step with zero LLM/embedding cost.

* feat(graph): frontmatter edge extraction + slug resolver (v0.13)

Canonical FRONTMATTER_LINK_MAP: field → type + direction + dir-hint
for 10 frontmatter patterns (company/companies, key_people, investors,
attendees, partner, lead, founded, sources, source, related/see_also).

Direction semantics: "incoming" means resolved value is the FROM side
so subject-of-verb reads naturally (pedro → meeting, not backwards).

makeResolver(engine, {mode}) — two-mode resolver:
  batch (migration): slug → dir-hint → pg_trgm. NEVER hits search.
  live (put_page):   + optional search fallback with expand=false
                     (dodges hidden Haiku per operations-query learning).
Per-run cache: same name → single DB lookup.

extractFrontmatterLinks handles arrays-of-objects (investors:
[{name: 'Sequoia', role: 'lead'}]), skips bad types silently,
tracks unresolved names for the summary report.

extractPageLinks is now async. LinkCandidate gains fromSlug,
linkSource, originSlug, originField. Returns {candidates, unresolved}.

22 new tests: field-map coverage, direction semantics, source vs
sources, resolver fallback chain (batch + live), cache hit, bad
types skipped, context enrichment, FRONTMATTER_LINK_MAP integrity.

* feat(auto-link): bidirectional reconciliation + unresolved response

put_page auto-link post-hook now handles incoming-direction frontmatter
edges. Reconciliation splits candidates into out (fromSlug === slug)
and in (fromSlug !== slug — frontmatter fields like key_people on a
company page emit person → company edges).

Safe reconciliation via origin_page_id scoping: we only touch
link_source='frontmatter' edges where origin_slug = the page being
written. Markdown + manual edges survive untouched. Edges created
by OTHER pages' frontmatter also survive.

put_page response extends auto_links with unresolved: Array<{field,
name}>. Agents writing attendees: [Pedro, Alex] where Alex doesn't
resolve see it in the response and can queue for enrichment.
Additive — existing agents unaffected.

extract.ts: delete the local 5-field extractFrontmatterLinks + local
inferLinkType. FS-source now calls canonical link-extraction.ts via
a synthetic resolver backed by the allSlugs Set. --include-frontmatter
flag (default OFF in v0.13 for back-compat; migration explicitly
enables for the one-time backfill). Top-20 unresolved names summary
when active.

* feat(migration): v0.13.0 orchestrator

3-phase orchestrator (schema → backfill → verify → record) follows
the v0_12_2.ts pattern. Phase A triggers migrate.ts v11 via
gbrain init --migrate-only. Phase B runs:

  gbrain extract links --source db --include-frontmatter

to backfill frontmatter edges for every existing page. Uses the
batch-mode resolver (pg_trgm only, no LLM calls, zero API cost).
Ignores auto_link=false config — migration is canonical, the
auto_link flag controls per-write post-hook not one-time schema
work.

Idempotent + resumable via ON CONFLICT DO NOTHING + origin_page_id
scoping. Wall-clock budget: 2-5 min on 46K-page brains.

Registered in migrations/index.ts. apply-migrations test updated
to include v0.13.0 in skippedFuture for older installed versions.

* feat(release): upgrade-errors.jsonl trail + doctor surfacing

upgrade.ts catches post-upgrade subprocess failures as best-effort
today (line 65 comment: "post-upgrade is best-effort, don't fail
the upgrade"). When that chain silently fails, users end up with
half-upgraded brains and no signal.

v0.13: on post-upgrade failure, append a structured record to
~/.gbrain/upgrade-errors.jsonl with ts, phase, versions, error
message, and a paste-ready recovery hint.

doctor.ts reads the jsonl and surfaces the latest entry with a
warn-status check. User runs gbrain doctor, sees exactly what
failed, pastes the recovery command, files an issue if needed.

Applies to every future release — doctor grows with the codebase
without per-release edits. The CHANGELOG pattern ("To take advantage
of v[version]" block) mirrors this in user-facing form.

* chore: bump version and changelog (v0.13.0)

v0.13.0 — Frontmatter Relationship Indexing.

Adds the "To take advantage of v[version]" block pattern to
CHANGELOG format (CLAUDE.md documents the requirement going
forward). Pairs with the upgrade-errors.jsonl + doctor surfacing
to close the "half-upgraded brain, no signal" loop.

UPGRADING_DOWNSTREAM_AGENTS.md gets a v0.13 section: no-action-
required verdict for most skills, optional diffs for meeting-
ingestion / enrich / idea-ingest if they want to consume
auto_links.unresolved.

skills/migrations/v0.13.0.md is the user-facing upgrade skill.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* fix(v0.13): adversarial review P0s

Codex + Claude adversarial review caught 4 critical issues in the
v0.13 implementation. Fixing before ship.

1. findByTitleFuzzy SET LOCAL was a no-op. postgres.js auto-commits
   each sql`` so SET LOCAL pg_trgm.similarity_threshold committed
   before the `%` operator ran against it. Resolver used server
   default (0.3, not 0.55) → way too many fuzzy matches, wrong
   links on a 46K-page brain. Switched to inline
   `similarity(title, $1) >= $N` which has no transaction scoping.
   Added `ORDER BY sim DESC, slug ASC` for deterministic
   tie-breaking (prevents reconciliation churn on re-runs).

2. v11 migration now checks Postgres ≥ 15 before applying
   UNIQUE NULLS NOT DISTINCT. Old Supabase projects on PG14 would
   have dropped the old unique constraint and failed to add the
   new one, corrupting the uniqueness invariant. The check raises
   a clear error with the actual PG version, leaving the old
   constraint in place.

3. v11 migration now backfills NULL link_source → 'markdown' for
   pre-v0.13 legacy rows. Without this, reconciliation's existKey
   comparison treats NULL and 'markdown' as equivalent but the
   unique constraint sees them as distinct (NULLS NOT DISTINCT
   only collapses NULL with NULL, not NULL with 'markdown'). Result
   was duplicate edges accumulating forever. Treating legacy as
   markdown is the accurate best-guess — pre-v0.13 auto-link only
   emitted markdown edges.

4. v0_13_0.ts orchestrator now uses process.execPath, not a bare
   `gbrain` on PATH. After `gbrain upgrade` rewrites the binary,
   alias shadowing / PATH caching / multiple installs could
   resolve a stale `gbrain` binary. process.execPath is always
   the binary that loaded this migration module.

Phase C verify clarified: reports page + link counts and points to
Phase B's own stdout as the authoritative signal for backfill
results (extract.ts already prints `Links: created N from M pages`).

* docs: scrub real names from public docs + add privacy rule to CLAUDE.md

Public artifacts (CHANGELOG, skills, docs) should never reveal real
contacts, companies, funds, or private agent-fork names from any
user's brain. When a doc copies a query like `gbrain graph diana-hu`
or names a fork like `Wintermute`, that real name gets indexed,
cross-referenced, and distributed with every release.

CLAUDE.md gains a "Privacy rule: scrub real names from public docs"
section with:
- What counts as public (CHANGELOG, README, docs/, skills/, PR bodies,
  commit messages, code comments)
- Name mapping table (agent forks → your agent fork; example person →
  alice-example; example fund → fund-a; etc.)
- Distinction between illustrative API examples with household brands
  (Stripe, Brex) and queries that reveal real relationships

Applied the rule to v0.13 scope:
- CHANGELOG v0.13 entry: Pedro/Diana/Wintermute/Sequoia/Benchmark/a16z
  all replaced with alice/charlie/fund-a/acme/agent-fork placeholders
- skills/migrations/v0.13.0.md: same
- docs/UPGRADING_DOWNSTREAM_AGENTS.md: Wintermute references scrubbed
  throughout (pre-v0.13 and v0.13 sections)
- CLAUDE.md: "Brain skills (from Wintermute)" → "(ported from an
  upstream agent fork)", internal Wintermute provenance notes
  genericized, "Garry finds fragile upgrade paths" → "the gbrain
  maintainers find fragile upgrade paths" in the template

Pre-v0.13 historical CHANGELOG entries (v0.10-v0.12) left alone —
those are shipped releases; rewriting changes public history.

---------

Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
