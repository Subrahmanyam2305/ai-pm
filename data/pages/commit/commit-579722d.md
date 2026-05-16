---
title: >-
  v0.23.2 fix(dream): orchestrator-stamped self-consumption marker + verdict
  model tests (#527)
type: commit
slug: commit-579722d
createdAt: '2026-05-01T06:04:47Z'
sha: 579722d9dc78a21c17c1d2561170f597f011ae85
short_sha: 579722d
author: garrytan
date: '2026-05-01T06:04:47Z'
message: >-
  v0.23.2 fix(dream): orchestrator-stamped self-consumption marker + verdict
  model tests (#527)


  * v0.23.1 fix: dream self-consumption guard + configurable verdict model


  Built-in isDreamOutput() guard in transcript-discovery.ts auto-skips

  any transcript whose first 2000 chars contain dream output slug prefixes

  (wiki/personal/reflections/, wiki/originals/ideas/, wiki/personal/patterns/,

  dream-cycle-summaries/). Prevents infinite recursion if dream output is

  ever fed back into the corpus.


  judgeSignificance() now accepts a verdictModel parameter, loaded from

  dream.synthesize.verdict_model config key. Default: claude-haiku-4-5.


  3 new test cases covering the guard.


  * feat(dream): replace content-prefix guard with orchestrator-stamped marker


  The v0.23.1 prefix-string guard had two flaws caught by codex review.

  serializeMarkdown does not embed the page slug into body content, so

  the heuristic could miss real dream output. And real conversation

  transcripts often cite brain slugs ("earlier I wrote about

  wiki/personal/reflections/identity..."), so the heuristic dropped

  legitimate transcripts silently.


  Swap content inference for explicit identity. renderPageToMarkdown and

  writeSummaryPage now stamp `dream_generated: true` + `dream_cycle_date`

  into frontmatter at render time. Guard checks for the marker via

  DREAM_OUTPUT_MARKER_RE (anchored at frontmatter open, BOM/CRLF

  tolerant, scans first 2000 chars, word boundary on `true`). Cannot

  drift, cannot false-positive on user text, cannot miss real output.


  Tests built from a real Page → renderPageToMarkdown → isDreamOutput

  round-trip (codex finding #5 — synthetic strings don't prove the

  guard catches what synthesize actually produces). Coverage: regression

  fixture, false-positive prevention on user transcripts citing slugs,

  CRLF+BOM, whitespace/case variants, anchor-at-byte-0, perf bound,

  bypass plumbing, dream_generatedfoo word-boundary check.


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  * feat(dream): --unsafe-bypass-dream-guard CLI flag


  Explicit opt-in to disable the synthesize self-consumption guard. The

  flag is intentionally NOT tied to --input — codex review caught that

  implicit bypass is a footgun: any caller could synthesize a dream-

  generated page directly via --input, get a cached positive verdict,

  and silently re-trigger the loop bug.


  Plumbing: dream.ts CLI parses the flag → DreamArgs.bypassDreamGuard →

  runCycle({ synthBypassDreamGuard }) → SynthesizePhaseOpts.bypassDreamGuard

  → discoverTranscripts({ bypassGuard }) and readSingleTranscript.

  Loud stderr warning at phase entry when set so the cost is visible.


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  * v0.23.2 chore: bump version + CHANGELOG for corrected guard architecture


  Replaces the v0.23.1 release notes with the v0.23.2 voice describing

  the orchestrator-stamped marker approach and the --unsafe-bypass-dream-guard

  flag.


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  * docs: sync project docs for v0.23.2 marker-based guard


  Update CLAUDE.md Key Files entries for src/core/cycle/synthesize.ts,

  src/core/cycle/transcript-discovery.ts, and src/commands/dream.ts to

  reflect the v0.23.2 dream_generated frontmatter marker that replaces the

  v0.23.1 content-prefix self-consumption guard, plus the new

  --unsafe-bypass-dream-guard CLI flag.


  Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>


  * docs: regenerate llms-full.txt for v0.23.2 CLAUDE.md updates


  CI's `build-llms generator > committed match generator output` guard

  caught drift after the v0.23.2 doc-sync (commit 507edb1e) updated three

  Key Files entries in CLAUDE.md without re-running `bun run build:llms`.


  The llms.txt index didn't drift (no new doc URLs); only the inlined

  llms-full.txt bundle needed refreshing.


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  * test(e2e): round-trip dream-recursion coverage for v0.23.2 marker guard


  Three new PGLite E2E cases exercise the actual production loop scenario

  end-to-end. Unit tests covered the bug class at the function-pair level

  (renderPageToMarkdown → readSingleTranscript). These cover it at the

  phase level: runPhaseSynthesize with a real engine, real putPage, real

  renderPageToMarkdown, real corpus-dir discovery.


  1. Leaked dream output is skipped on next synthesize run. The reflection
     page is inserted, reverse-rendered (which stamps `dream_generated:
     true`), dropped into the corpus dir as .txt, and the next phase run
     reports "no transcripts to process" with a stderr skip log. Verdict
     cache stays untouched so a future legit edit isn't shadowed by a
     stale cached "false".

  2. bypassDreamGuard=true at phase entry re-enables ingestion. Same
     marked file gets discovered through the loud-warning path. Proves
     --unsafe-bypass-dream-guard plumbing reaches discoverTranscripts at
     phase scope.

  3. Mixed corpus (leaked dream output + real conversation transcript)
     discovers exactly the real one. Pins codex finding #1's headline
     false-positive case: a transcript citing wiki/personal/reflections/
     in body must NOT be skipped.

  Stderr capture via process.stderr.write spy with try/finally restore.


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  * fix(test): use valid PageType 'note' in round-trip E2E fixtures


  CI typecheck caught three TS2322 violations in the round-trip E2E

  fixtures: 'reflection' is not a member of PageType. Reflections are

  filed as 'note' in production (renderPageToMarkdown falls back to 'note'

  for unknown types).


  No behavior change — the guard test still exercises the same

  serializeMarkdown → discoverTranscripts loop.


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  * docs(claude): require `bun run typecheck` before push


  The pre-ship section listed `bun test` as the unit-test path but didn't

  flag the trap: `bun test` (the bun runner) does NOT run TypeScript type

  checking. Only `bun run test` (the npm script) does, because it chains

  `bun run typecheck` + the four shell pre-checks before the runner.


  CI on PR #527 caught a `'reflection'` literal that `PageType` doesn't

  admit (PageType is a closed union). The runtime E2E and `bun test`

  both passed locally because the runner doesn't gate on TS. The

  separate typecheck stage in CI rejected it.


  New rule: run `bun run typecheck` (or `bun run test`, which wraps it,

  or `bun run ci:local` for the full gate) before pushing. The runner-

  alone path is for hot-loop test iteration only.


  Also regenerated llms-full.txt for the CLAUDE.md update.


  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>


  ---------


  Co-authored-by: Wintermute <wintermute@garrytan.com>

  Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
url: >-
  https://github.com/garrytan/gbrain/commit/579722d9dc78a21c17c1d2561170f597f011ae85
---
# v0.23.2 fix(dream): orchestrator-stamped self-consumption marker + verdict model tests (#527)

**Author**: Garry Tan
**Date**: 2026-05-01T06:04:47Z
**SHA**: 579722d9dc78a21c17c1d2561170f597f011ae85


* v0.23.1 fix: dream self-consumption guard + configurable verdict model

Built-in isDreamOutput() guard in transcript-discovery.ts auto-skips
any transcript whose first 2000 chars contain dream output slug prefixes
(wiki/personal/reflections/, wiki/originals/ideas/, wiki/personal/patterns/,
dream-cycle-summaries/). Prevents infinite recursion if dream output is
ever fed back into the corpus.

judgeSignificance() now accepts a verdictModel parameter, loaded from
dream.synthesize.verdict_model config key. Default: claude-haiku-4-5.

3 new test cases covering the guard.

* feat(dream): replace content-prefix guard with orchestrator-stamped marker

The v0.23.1 prefix-string guard had two flaws caught by codex review.
serializeMarkdown does not embed the page slug into body content, so
the heuristic could miss real dream output. And real conversation
transcripts often cite brain slugs ("earlier I wrote about
wiki/personal/reflections/identity..."), so the heuristic dropped
legitimate transcripts silently.

Swap content inference for explicit identity. renderPageToMarkdown and
writeSummaryPage now stamp `dream_generated: true` + `dream_cycle_date`
into frontmatter at render time. Guard checks for the marker via
DREAM_OUTPUT_MARKER_RE (anchored at frontmatter open, BOM/CRLF
tolerant, scans first 2000 chars, word boundary on `true`). Cannot
drift, cannot false-positive on user text, cannot miss real output.

Tests built from a real Page → renderPageToMarkdown → isDreamOutput
round-trip (codex finding #5 — synthetic strings don't prove the
guard catches what synthesize actually produces). Coverage: regression
fixture, false-positive prevention on user transcripts citing slugs,
CRLF+BOM, whitespace/case variants, anchor-at-byte-0, perf bound,
bypass plumbing, dream_generatedfoo word-boundary check.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* feat(dream): --unsafe-bypass-dream-guard CLI flag

Explicit opt-in to disable the synthesize self-consumption guard. The
flag is intentionally NOT tied to --input — codex review caught that
implicit bypass is a footgun: any caller could synthesize a dream-
generated page directly via --input, get a cached positive verdict,
and silently re-trigger the loop bug.

Plumbing: dream.ts CLI parses the flag → DreamArgs.bypassDreamGuard →
runCycle({ synthBypassDreamGuard }) → SynthesizePhaseOpts.bypassDreamGuard
→ discoverTranscripts({ bypassGuard }) and readSingleTranscript.
Loud stderr warning at phase entry when set so the cost is visible.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* v0.23.2 chore: bump version + CHANGELOG for corrected guard architecture

Replaces the v0.23.1 release notes with the v0.23.2 voice describing
the orchestrator-stamped marker approach and the --unsafe-bypass-dream-guard
flag.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* docs: sync project docs for v0.23.2 marker-based guard

Update CLAUDE.md Key Files entries for src/core/cycle/synthesize.ts,
src/core/cycle/transcript-discovery.ts, and src/commands/dream.ts to
reflect the v0.23.2 dream_generated frontmatter marker that replaces the
v0.23.1 content-prefix self-consumption guard, plus the new
--unsafe-bypass-dream-guard CLI flag.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

* docs: regenerate llms-full.txt for v0.23.2 CLAUDE.md updates

CI's `build-llms generator > committed match generator output` guard
caught drift after the v0.23.2 doc-sync (commit 507edb1e) updated three
Key Files entries in CLAUDE.md without re-running `bun run build:llms`.

The llms.txt index didn't drift (no new doc URLs); only the inlined
llms-full.txt bundle needed refreshing.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* test(e2e): round-trip dream-recursion coverage for v0.23.2 marker guard

Three new PGLite E2E cases exercise the actual production loop scenario
end-to-end. Unit tests covered the bug class at the function-pair level
(renderPageToMarkdown → readSingleTranscript). These cover it at the
phase level: runPhaseSynthesize with a real engine, real putPage, real
renderPageToMarkdown, real corpus-dir discovery.

1. Leaked dream output is skipped on next synthesize run. The reflection
   page is inserted, reverse-rendered (which stamps `dream_generated:
   true`), dropped into the corpus dir as .txt, and the next phase run
   reports "no transcripts to process" with a stderr skip log. Verdict
   cache stays untouched so a future legit edit isn't shadowed by a
   stale cached "false".

2. bypassDreamGuard=true at phase entry re-enables ingestion. Same
   marked file gets discovered through the loud-warning path. Proves
   --unsafe-bypass-dream-guard plumbing reaches discoverTranscripts at
   phase scope.

3. Mixed corpus (leaked dream output + real conversation transcript)
   discovers exactly the real one. Pins codex finding #1's headline
   false-positive case: a transcript citing wiki/personal/reflections/
   in body must NOT be skipped.

Stderr capture via process.stderr.write spy with try/finally restore.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* fix(test): use valid PageType 'note' in round-trip E2E fixtures

CI typecheck caught three TS2322 violations in the round-trip E2E
fixtures: 'reflection' is not a member of PageType. Reflections are
filed as 'note' in production (renderPageToMarkdown falls back to 'note'
for unknown types).

No behavior change — the guard test still exercises the same
serializeMarkdown → discoverTranscripts loop.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

* docs(claude): require `bun run typecheck` before push

The pre-ship section listed `bun test` as the unit-test path but didn't
flag the trap: `bun test` (the bun runner) does NOT run TypeScript type
checking. Only `bun run test` (the npm script) does, because it chains
`bun run typecheck` + the four shell pre-checks before the runner.

CI on PR #527 caught a `'reflection'` literal that `PageType` doesn't
admit (PageType is a closed union). The runtime E2E and `bun test`
both passed locally because the runner doesn't gate on TS. The
separate typecheck stage in CI rejected it.

New rule: run `bun run typecheck` (or `bun run test`, which wraps it,
or `bun run ci:local` for the full gate) before pushing. The runner-
alone path is for hot-loop test iteration only.

Also regenerated llms-full.txt for the CLAUDE.md update.

Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

---------

Co-authored-by: Wintermute <wintermute@garrytan.com>
Co-authored-by: Claude Opus 4.7 (1M context) <noreply@anthropic.com>
