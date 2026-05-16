---
title: >-
  v0.32.7 feat: CJK fix wave — 6 layers from one root cause (closes vinsew +
  313094319-sudo PRs) (#898)
type: commit
slug: commit-c965244
createdAt: '2026-05-12T05:54:35Z'
sha: c9652443cf1606bce85f6f1e5024857ba43f885b
short_sha: c965244
author: garrytan
date: '2026-05-12T05:54:35Z'
message: "v0.32.7 feat: CJK fix wave — 6 layers from one root cause (closes vinsew + 313094319-sudo PRs) (#898)\n\n* feat: shared CJK detection module (cjk.ts)\n\nFoundation for the CJK fix wave. Single source of truth for CJK ranges\n(Han, Hiragana, Katakana, Hangul Syllables), the slug-char string used\nby adjacent validators, sentence + clause delimiter sets, the 30%\ndensity threshold for word counting, and a LIKE-pattern escape helper.\n\nReplaces the inline hasCJK regex at expansion.ts:58 so four-place\ndrift becomes impossible. countCJKAwareWords uses density threshold\n(per codex outside-voice C13) so a long English doc with one Japanese\nterm stays whitespace-tokenized, not char-split.\n\nCo-Authored-By: vinsew <vinsew@users.noreply.github.com>\n\n* feat: migration v51 + pages.chunker_version/source_path columns\n\nSchema-level support for the v0.32.7 CJK wave. Two new columns on pages:\n\n  - chunker_version SMALLINT NOT NULL DEFAULT 1 — bumped to\n    MARKDOWN_CHUNKER_VERSION (2) on every new import. The post-upgrade\n    gbrain reindex --markdown sweep walks chunker_version < 2 to find\n    pre-bump rows and rebuilds them.\n\n  - source_path TEXT — captures the repo-relative path at import time\n    so sync's delete/rename code can resolve frontmatter-fallback\n    slugs (CJK / emoji / exotic-script files where the path itself\n    doesn't derive a slug).\n\nBoth columns plumbed through PageInput, partial indexes scoped to\nmarkdown-only / non-null. PGLite + Postgres parity via the standard\nALTER TABLE ... IF NOT EXISTS shape.\n\nReplaces the original PR #599 plan of folding MARKDOWN_CHUNKER_VERSION\ninto content_hash. Codex outside-voice C2 caught that as a no-op:\nperformSync gates on actual file change, not hash-would-differ, so\nthe fold never reached existing pages. Column + sweep is the real fix.\n\nCo-Authored-By: vinsew <vinsew@users.noreply.github.com>\n\n* feat: CJK-aware slugify + SLUG_SEGMENT_PATTERN + adjacent validators\n\nslugifySegment now preserves Han / Hiragana / Katakana / Hangul Syllables\nwith NFC re-normalization after the NFD-strip-accents pass so Hangul\nJamo recomposes back into precomposed syllables that fall inside the\nwhitelist. café still slugifies to cafe (regression preserved — iron\nrule).\n\nSLUG_SEGMENT_PATTERN (consumed by takes-holder validation) extended\nwith CJK_SLUG_CHARS in the same commit so CJK slugs aren't rejected by\nadjacent validators downstream. Codex outside-voice C4 caught this\nexact half-fix in the original plan — leaving the pattern ASCII-only\nwould have shipped a feature where the slugify produced 品牌圣经 but\nadjacent validators flagged it.\n\nsrc/core/operations.ts: validatePageSlug + validateFilename also\nextended with CJK ranges. matchesSlugAllowList is unchanged (works on\nstring prefixes, no character class).\n\nCo-Authored-By: vinsew <vinsew@users.noreply.github.com>\n\n* feat: recursive chunker — MARKDOWN_CHUNKER_VERSION + CJK splitting + maxChars cap\n\nFour coordinated chunker changes for the v0.32.7 wave:\n\n  - MARKDOWN_CHUNKER_VERSION = 2 exported. Folded into pages.chunker_version\n    so the post-upgrade reindex sweep can find pre-bump pages.\n\n  - countWords delegated to countCJKAwareWords from cjk.ts (30% density\n    threshold). Below threshold: whitespace-token count (English-dominant\n    docs stay tokenized). At/above: char count (Chinese paragraphs actually\n    split instead of being treated as one 8192-token-overflowing word).\n\n  - DELIMITERS extends L2 (sentences) with 。！？ and L3 (clauses) with\n    ；：，、. CJK punctuation now produces real chunk boundaries.\n\n  - maxChars hard cap (default 6000) with sliding-window splitByChars and\n    500-char overlap. Catches pathological whitespace-less inputs that the\n    word-level pipeline can't bound (pure-Han paragraphs, base64 blobs,\n    long URLs). Applied to both single-short-chunk and merged-chunks\n    paths.\n\n  - splitOnWhitespace falls through to char-slice when ANY single \"word\"\n    exceeds target chars (the greedy /\\S+/g regex returns a whole CJK\n    paragraph as one \"word\"; without this, the L4 fallback produces one\n    huge piece). Pre-fix this was the silent-failure path.\n\nTests in test/chunkers/recursive.test.ts: 9 new cases — pure Chinese,\nJapanese + 。, Korean Hangul, mixed CJK+English, 20KB CJK with overlap,\nsingle-short-chunk maxChars edge, pure-English regression.\n\nCo-Authored-By: vinsew <vinsew@users.noreply.github.com>\n\n* feat: PGLite CJK keyword fallback + engine chunker_version/source_path passthrough\n\nPGLite uses websearch_to_tsquery('english') over to_tsvector('english'),\nwhich can't tokenize CJK. Pre-fix, CJK queries returned empty results\non PGLite brains even with proper embeddings.\n\nsearchKeyword + searchKeywordChunks now branch on hasCJK(query):\n\n  - ASCII path: unchanged. websearch_to_tsquery('english') continues\n    to drive FTS. No regression risk.\n\n  - CJK path: switches to ILIKE '%' || $qLike || '%' ESCAPE '\\\\' over\n    chunk_text with two distinct param bindings ($qLike escaped for\n    the ILIKE clause, $qRaw raw for the ranking arithmetic). Empty\n    $qRaw guard bails before binding. Bigram-frequency-count ranking\n    via (LENGTH(chunk_text) - LENGTH(REPLACE(chunk_text, $qRaw, ''))) /\n    LENGTH($qRaw) approximates ts_rank semantics; position-in-chunk\n    tiebreaker so earlier matches outrank later ones at the same\n    occurrence count.\n\nCodex outside-voice C8 caught the original plan's one-param shortcut\n(escaped chars can't be reused as ranking substrings) + missing\nESCAPE clause + asymmetric whitespace strip. C9 corrected the FTS\ndialect (websearch_to_tsquery, not to_tsvector('simple')).\n\nSource-boost CASE, hard-exclude clause, visibility clause, and the\nDISTINCT ON (slug) page-dedup all survive on both branches. Postgres\nengine path stays untouched (multi-tenant Postgres deployments can\ninstall pgroonga / zhparser for CJK; out of scope for this wave).\n\nPostgres + PGLite putPage both extended to write chunker_version\nand source_path columns (with COALESCE(EXCLUDED.x, pages.x) so\nauto-link / code-reindex callers that don't supply them don't blank\nexisting values).\n\nTests: 8 new cases covering Chinese / Japanese / Korean substring\nsearch, bigram ranking (3-hit > 1-hit), LIKE-meta-char escape\n(literal % does not wildcard), English query stays on FTS path.\n\nCo-Authored-By: vinsew <vinsew@users.noreply.github.com>\nCo-Authored-By: 313094319-sudo <313094319-sudo@users.noreply.github.com>\n\n* feat: import-file frontmatter-slug fallback + audit JSONL\n\nimportFromFile gains a fallback branch: when slugifyPath returns\nempty (emoji / Thai / Arabic / exotic-script filename — including\npost-CJK-wave files that still don't slugify) AND the frontmatter\ndeclares a slug, the frontmatter slug becomes authoritative.\n\nAnti-spoof rule preserved unchanged: when slugifyPath produces a\nnon-empty path slug AND the frontmatter slug claims a different one,\nthe file is still rejected. notes/random.md cannot impersonate\npeople/elon via frontmatter.\n\nD6=B error string when both path slug AND frontmatter slug are empty:\n\"Filename produces no usable slug. Add a 'slug:' to the frontmatter,\nor rename the file to use ASCII / Chinese / Japanese / Korean\ncharacters.\" Honest about the actually-supported scripts.\n\nEvery import now populates pages.chunker_version (set to\nMARKDOWN_CHUNKER_VERSION) and pages.source_path (repo-relative). These\ndrive the post-upgrade reindex sweep + sync's delete/rename slug\nresolution.\n\nNEW src/core/audit-slug-fallback.ts — weekly ISO-week-rotated JSONL\nat ~/.gbrain/audit/slug-fallback-YYYY-Www.jsonl. Per codex C7, info\nevents don't belong in sync-failures.jsonl (which gates bookmark\nadvancement); separate audit surface keeps the failure-handling code\nunchanged. logSlugFallback emits a stderr line AND appends to the\naudit file (D7=D dual logging).\n\nTests: 5 new import-file cases (小米 with no frontmatter slug, \U0001F680.md\nwith frontmatter fallback, \U0001F31F\U0001F680.md friendly D6=B error, anti-spoof\nregression, chunker_version + source_path populated). 6 new audit\ncases covering write, weekly rotation, 7-day window, corrupt-row\ntolerance.\n\nCo-Authored-By: vinsew <vinsew@users.noreply.github.com>\n\n* feat: git() helper hardening + core.quotepath=false for CJK paths\n\ngit CLI emits CJK paths as quoted octal escapes (\\345\\223\\201 ...) by\ndefault in diff --name-status output. Pre-fix, buildSyncManifest\nsilently dropped these paths because downstream filesystem lookups\nsaw the literal escape string. gbrain sync reported added=0 while\ngit had the file committed.\n\ngit() helper refactored:\n  - New signature: git(repoPath, args: string[], configs?: string[])\n  - Config flags emit BEFORE -C and BEFORE the subcommand (git CLI\n    requires this order)\n  - core.quotepath=false always prepended\n  - Future callers needing extra -c config pass configs:[]; no more\n    inlining -c into args (the silent-future-drift footgun codex C12\n    flagged as a related concern)\n\nNew invariant test in test/sync.test.ts pins the emit order.\n\nNEW test/e2e/sync-cjk-git.test.ts — real-git E2E in a tmpdir. Spawns\nreal git via execFileSync, commits a Chinese-named markdown file,\ndrives the helper through buildSyncManifest, asserts the manifest\ncontains the UTF-8 path (not the octal-escape form). Closes the\nreal-CLI-behavior gap that unit tests can't cover (the helper builds\nthe right args; only an E2E proves git actually emits UTF-8 under\nthe flag).\n\nCo-Authored-By: vinsew <vinsew@users.noreply.github.com>\n\n* feat: gbrain reindex --markdown sweep command\n\nNEW src/commands/reindex.ts — operator-facing markdown re-chunk\nsweep. Walks SELECT slug, source_path FROM pages WHERE\npage_kind = 'markdown' AND chunker_version < MARKDOWN_CHUNKER_VERSION\nin 100-row batches, ordered by id ASC so partial-completion re-runs\npick up where they left off.\n\nFor rows with non-null source_path: re-imports via importFromFile\nwhen the file exists on disk. For rows without (legacy pre-migration\nbackfill): fallback to importFromContent using the stored markdown\nbody.\n\nFlags: --markdown (target selector), --limit N, --dry-run, --json,\n--no-embed (offline / CI / test path that lets the chunker run\nwithout a configured AI gateway), --repo PATH.\n\nWired into src/cli.ts dispatch table. Will also be invoked\nautomatically by gbrain upgrade's post-upgrade hook (next commit) so\nchunker-version bumps reach existing markdown pages without an\nexplicit operator action.\n\nTests in test/reindex.test.ts: 5 cases covering dry-run, actual\nsweep, idempotent re-run, --limit cap, skipped-already-at-current.\n\nCo-Authored-By: vinsew <vinsew@users.noreply.github.com>\nCo-Authored-By: 313094319-sudo <313094319-sudo@users.noreply.github.com>\n\n* feat: post-upgrade chunker-bump cost prompt + auto-reindex sweep\n\nWires the chunker-version bump into gbrain upgrade so existing brains\nheal automatically. Three new pieces:\n\nNEW src/core/embedding-pricing.ts — EMBEDDING_PRICING map keyed\nprovider:model (OpenAI text-embedding-3-large + 3-small + ada-002,\nVoyage 3-large + 3). lookupEmbeddingPrice returns 'known' or\n'unknown' shape so the cost-estimate prompt can degrade gracefully\nfor unknown providers rather than fabricate numbers (codex C3).\nestimateCostFromChars uses 3.5 chars/token approximation.\n\nNEW src/core/post-upgrade-reembed.ts — pure-ish functions for the\ncost-estimate prompt:\n  - computeReembedEstimate: real SQL against\n    COUNT(*) + COALESCE(SUM(LENGTH(compiled_truth)) + SUM(LENGTH(timeline))\n    on the chunker_version-filtered query. No phantom markdown_body\n    column (codex C3 caught the original plan referencing nonexistent\n    schema fields).\n  - formatReembedPrompt: pure string formatter for the stderr line.\n  - runPostUpgradeReembedPrompt: orchestrates the prompt + 10-second\n    Ctrl-C window. TTY-only wait so non-TTY upgrades (CI, cron-driven,\n    headless) don't hang. GBRAIN_NO_REEMBED=1 bails out entirely\n    with a doctor-warning marker; GBRAIN_REEMBED_GRACE_SECONDS=0\n    skips the wait.\n\nsrc/commands/upgrade.ts: after apply-migrations runs, the new prompt\nfires through the gateway's configured embedding model, then invokes\ngbrain reindex --markdown automatically if the user proceeds.\nWrapped in try-catch so a reindex failure is non-fatal — the user\ncan re-run manually.\n\nTests in test/upgrade-reembed-prompt.test.ts: 11 cases covering real\nSQL counts, unknown-provider fallback, TTY / non-TTY paths,\nGBRAIN_NO_REEMBED bail-out, GBRAIN_REEMBED_GRACE_SECONDS=0 skip-wait.\n\nCodex outside-voice C2 caught the original plan as a no-op\n(performSync doesn't re-import unchanged files just because\ncontent_hash would differ). The migration v51 column + this sweep\n+ this prompt is the real fix that actually reaches existing pages.\n\nCo-Authored-By: vinsew <vinsew@users.noreply.github.com>\n\n* feat: doctor slug_fallback_audit check + CJK roundtrip E2E\n\ngbrain doctor learns a new slug_fallback_audit check (v0.32.7).\nReads the latest week of ~/.gbrain/audit/slug-fallback-*.jsonl,\ncounts info-severity entries from the last 7 days, surfaces the\ntotal as an ok-status line. No health-score docking; no warning.\n\nsync-failures.jsonl (which gates bookmark advancement) stays\nuntouched — info events live in their own surface per codex C7.\n\nNEW test/e2e/cjk-roundtrip.test.ts — proves the wave delivers end-\nto-end. PGLite-in-memory fixture with Chinese / Japanese / Korean\ncontent. Each page: importFromContent → chunkText (CJK-aware) →\nsearchKeyword (LIKE-branch with bigram count). Asserts every CJK\nquery lands on its source page. ASCII regression: an English query\nstill uses the FTS path on the same brain. Vector path skips\ngracefully without OPENAI_API_KEY.\n\nCo-Authored-By: vinsew <vinsew@users.noreply.github.com>\n\n* chore: bump version and changelog (v0.32.7)\n\nCJK fix wave — six layers from one root cause. Three originating PRs\nfrom @vinsew and one extracted from @313094319-sudo's #765 land\ntogether as a coherent collector. Codex outside-voice review on the\nplan caught four critical bugs the eng review missed (no-op\nre-embed, SLUG_SEGMENT_PATTERN half-fix, LIKE SQL needing two\ndistinct param bindings, countCJKAwareWords over-splitting on\nEnglish+1-CJK-term docs). All four addressed in the implementation.\n\nTODOS.md: resolved the v0.32.x PGLite CJK keyword fallback entry;\nfiled five v0.33+ follow-ups (Postgres CJK FTS via pgroonga / wider\nUnicode property escapes / -z NUL git framing / CJK overlap context /\nother non-Latin scripts / embedding pricing refresh mechanism).\n\nCo-Authored-By: vinsew <vinsew@users.noreply.github.com>\nCo-Authored-By: 313094319-sudo <313094319-sudo@users.noreply.github.com>\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\n\n* fix: review findings — forceRechunk + source_path lookup (codex post-merge)\n\nTwo critical issues caught by codex adversarial on the post-merge tree:\n\nF1 — Reindex sweep was a no-op on unchanged-source pages. importFromContent\nshort-circuits on existing.content_hash === hash BEFORE the chunker runs,\nso the v0.32.7 MARKDOWN_CHUNKER_VERSION bump (and master's v0.32.2\nstripFactsFence privacy strip) never reached pages whose markdown body\nhadn't been edited.\n\nFix: new `forceRechunk?: boolean` option on importFromContent + importFromFile.\nWhen set, the hash short-circuit is bypassed and the page re-runs the full\nchunk + write pipeline. `gbrain reindex --markdown` now passes forceRechunk:\ntrue on every row. This means:\n  - The CJK chunker bump actually reaches existing markdown pages.\n  - Master's v0.32.2 stripFactsFence applies retroactively too — any\n    pre-strip private fact bytes lingering in content_chunks get cleared\n    when the v0.32.7 post-upgrade sweep runs.\n\nNew test in test/reindex.test.ts seeds a page, runs the sweep, mocks a\nstale chunker_version=1 without changing compiled_truth, runs the sweep\nagain, asserts chunker_version is bumped despite hash match.\n\nF4 — Sync delete/rename still used resolveSlugForPath(path) only, ignoring\nthe new pages.source_path column added in v52. Frontmatter-fallback pages\n(emoji-only / Thai / Arabic filenames where slugifyPath returns empty and\nthe slug came from the markdown frontmatter) would orphan on delete or\nrename because the path-derived slug doesn't match the stored slug.\n\nFix: new exported helper resolveSlugByPathOrSourcePath(engine, path,\nsourceId?) queries pages.source_path first, falls back to\nresolveSlugForPath when no row matches. Threaded into 3 call sites in\nsync.ts (un-syncable modified cleanup at :531, deletes at :603, rename\noldSlug at :622). Best-effort: query errors fall through to the legacy\npath so pre-migration brains still work.\n\n3 new test cases in test/sync.test.ts cover: stored-slug lookup hits,\nfallback when no source_path row exists, and source_id scoping when two\nsources have the same source_path value.\n\nCodex finding #3 (reindex not in CLI_ONLY) was verified as a false\npositive — CLI_ONLY is the set that doesn't need an engine; reindex\ncorrectly belongs to the engine-backed dispatch.\n\n302 wave tests pass / 0 fail. bun run verify green.\n\n* docs: update CLAUDE.md + llms-full.txt for v0.32.7 CJK fix wave\n\nCLAUDE.md Key Files: added entries for the five new modules introduced by\nthe wave — src/core/cjk.ts (shared detection + delimiters + density\nthreshold), src/core/audit-slug-fallback.ts (weekly JSONL),\nsrc/core/embedding-pricing.ts (post-upgrade cost lookup table),\nsrc/core/post-upgrade-reembed.ts (prompt + grace window), and\nsrc/commands/reindex.ts (chunker_version sweep with forceRechunk).\n\nAlso noted src/commands/sync.ts:resolveSlugByPathOrSourcePath — the\nF4 codex post-merge fix that wires the new pages.source_path column\ninto sync delete/rename so frontmatter-fallback pages don't orphan.\n\nCLAUDE.md Commands: added a v0.32.7 section covering `gbrain reindex\n--markdown`, the new doctor slug_fallback_audit check, PGLite CJK\nkeyword fallback in `gbrain search`, and the post-upgrade\nchunker-bump cost prompt with its env-var overrides.\n\nllms-full.txt: regenerated via bun run build:llms (CI gate runs the\ngenerator on every release; commit must include the bundle).\n\nREADME.md: no changes needed — v0.32.7 is internal correctness\nacross the existing pipeline, not a new skill or setup story.\n\nCo-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>\n\n---------\n\nCo-authored-by: vinsew <vinsew@users.noreply.github.com>\nCo-authored-by: 313094319-sudo <313094319-sudo@users.noreply.github.com>\nCo-authored-by: Claude Opus 4.7 <noreply@anthropic.com>"
url: >-
  https://github.com/garrytan/gbrain/commit/c9652443cf1606bce85f6f1e5024857ba43f885b
---
# v0.32.7 feat: CJK fix wave — 6 layers from one root cause (closes vinsew + 313094319-sudo PRs) (#898)

**Author**: Garry Tan
**Date**: 2026-05-12T05:54:35Z
**SHA**: c9652443cf1606bce85f6f1e5024857ba43f885b


* feat: shared CJK detection module (cjk.ts)

Foundation for the CJK fix wave. Single source of truth for CJK ranges
(Han, Hiragana, Katakana, Hangul Syllables), the slug-char string used
by adjacent validators, sentence + clause delimiter sets, the 30%
density threshold for word counting, and a LIKE-pattern escape helper.

Replaces the inline hasCJK regex at expansion.ts:58 so four-place
drift becomes impossible. countCJKAwareWords uses density threshold
(per codex outside-voice C13) so a long English doc with one Japanese
term stays whitespace-tokenized, not char-split.

Co-Authored-By: vinsew <vinsew@users.noreply.github.com>

* feat: migration v51 + pages.chunker_version/source_path columns

Schema-level support for the v0.32.7 CJK wave. Two new columns on pages:

  - chunker_version SMALLINT NOT NULL DEFAULT 1 — bumped to
    MARKDOWN_CHUNKER_VERSION (2) on every new import. The post-upgrade
    gbrain reindex --markdown sweep walks chunker_version < 2 to find
    pre-bump rows and rebuilds them.

  - source_path TEXT — captures the repo-relative path at import time
    so sync's delete/rename code can resolve frontmatter-fallback
    slugs (CJK / emoji / exotic-script files where the path itself
    doesn't derive a slug).

Both columns plumbed through PageInput, partial indexes scoped to
markdown-only / non-null. PGLite + Postgres parity via the standard
ALTER TABLE ... IF NOT EXISTS shape.

Replaces the original PR #599 plan of folding MARKDOWN_CHUNKER_VERSION
into content_hash. Codex outside-voice C2 caught that as a no-op:
performSync gates on actual file change, not hash-would-differ, so
the fold never reached existing pages. Column + sweep is the real fix.

Co-Authored-By: vinsew <vinsew@users.noreply.github.com>

* feat: CJK-aware slugify + SLUG_SEGMENT_PATTERN + adjacent validators

slugifySegment now preserves Han / Hiragana / Katakana / Hangul Syllables
with NFC re-normalization after the NFD-strip-accents pass so Hangul
Jamo recomposes back into precomposed syllables that fall inside the
whitelist. café still slugifies to cafe (regression preserved — iron
rule).

SLUG_SEGMENT_PATTERN (consumed by takes-holder validation) extended
with CJK_SLUG_CHARS in the same commit so CJK slugs aren't rejected by
adjacent validators downstream. Codex outside-voice C4 caught this
exact half-fix in the original plan — leaving the pattern ASCII-only
would have shipped a feature where the slugify produced 品牌圣经 but
adjacent validators flagged it.

src/core/operations.ts: validatePageSlug + validateFilename also
extended with CJK ranges. matchesSlugAllowList is unchanged (works on
string prefixes, no character class).

Co-Authored-By: vinsew <vinsew@users.noreply.github.com>

* feat: recursive chunker — MARKDOWN_CHUNKER_VERSION + CJK splitting + maxChars cap

Four coordinated chunker changes for the v0.32.7 wave:

  - MARKDOWN_CHUNKER_VERSION = 2 exported. Folded into pages.chunker_version
    so the post-upgrade reindex sweep can find pre-bump pages.

  - countWords delegated to countCJKAwareWords from cjk.ts (30% density
    threshold). Below threshold: whitespace-token count (English-dominant
    docs stay tokenized). At/above: char count (Chinese paragraphs actually
    split instead of being treated as one 8192-token-overflowing word).

  - DELIMITERS extends L2 (sentences) with 。！？ and L3 (clauses) with
    ；：，、. CJK punctuation now produces real chunk boundaries.

  - maxChars hard cap (default 6000) with sliding-window splitByChars and
    500-char overlap. Catches pathological whitespace-less inputs that the
    word-level pipeline can't bound (pure-Han paragraphs, base64 blobs,
    long URLs). Applied to both single-short-chunk and merged-chunks
    paths.

  - splitOnWhitespace falls through to char-slice when ANY single "word"
    exceeds target chars (the greedy /\S+/g regex returns a whole CJK
    paragraph as one "word"; without this, the L4 fallback produces one
    huge piece). Pre-fix this was the silent-failure path.

Tests in test/chunkers/recursive.test.ts: 9 new cases — pure Chinese,
Japanese + 。, Korean Hangul, mixed CJK+English, 20KB CJK with overlap,
single-short-chunk maxChars edge, pure-English regression.

Co-Authored-By: vinsew <vinsew@users.noreply.github.com>

* feat: PGLite CJK keyword fallback + engine chunker_version/source_path passthrough

PGLite uses websearch_to_tsquery('english') over to_tsvector('english'),
which can't tokenize CJK. Pre-fix, CJK queries returned empty results
on PGLite brains even with proper embeddings.

searchKeyword + searchKeywordChunks now branch on hasCJK(query):

  - ASCII path: unchanged. websearch_to_tsquery('english') continues
    to drive FTS. No regression risk.

  - CJK path: switches to ILIKE '%' || $qLike || '%' ESCAPE '\\' over
    chunk_text with two distinct param bindings ($qLike escaped for
    the ILIKE clause, $qRaw raw for the ranking arithmetic). Empty
    $qRaw guard bails before binding. Bigram-frequency-count ranking
    via (LENGTH(chunk_text) - LENGTH(REPLACE(chunk_text, $qRaw, ''))) /
    LENGTH($qRaw) approximates ts_rank semantics; position-in-chunk
    tiebreaker so earlier matches outrank later ones at the same
    occurrence count.

Codex outside-voice C8 caught the original plan's one-param shortcut
(escaped chars can't be reused as ranking substrings) + missing
ESCAPE clause + asymmetric whitespace strip. C9 corrected the FTS
dialect (websearch_to_tsquery, not to_tsvector('simple')).

Source-boost CASE, hard-exclude clause, visibility clause, and the
DISTINCT ON (slug) page-dedup all survive on both branches. Postgres
engine path stays untouched (multi-tenant Postgres deployments can
install pgroonga / zhparser for CJK; out of scope for this wave).

Postgres + PGLite putPage both extended to write chunker_version
and source_path columns (with COALESCE(EXCLUDED.x, pages.x) so
auto-link / code-reindex callers that don't supply them don't blank
existing values).

Tests: 8 new cases covering Chinese / Japanese / Korean substring
search, bigram ranking (3-hit > 1-hit), LIKE-meta-char escape
(literal % does not wildcard), English query stays on FTS path.

Co-Authored-By: vinsew <vinsew@users.noreply.github.com>
Co-Authored-By: 313094319-sudo <313094319-sudo@users.noreply.github.com>

* feat: import-file frontmatter-slug fallback + audit JSONL

importFromFile gains a fallback branch: when slugifyPath returns
empty (emoji / Thai / Arabic / exotic-script filename — including
post-CJK-wave files that still don't slugify) AND the frontmatter
declares a slug, the frontmatter slug becomes authoritative.

Anti-spoof rule preserved unchanged: when slugifyPath produces a
non-empty path slug AND the frontmatter slug claims a different one,
the file is still rejected. notes/random.md cannot impersonate
people/elon via frontmatter.

D6=B error string when both path slug AND frontmatter slug are empty:
"Filename produces no usable slug. Add a 'slug:' to the frontmatter,
or rename the file to use ASCII / Chinese / Japanese / Korean
characters." Honest about the actually-supported scripts.

Every import now populates pages.chunker_version (set to
MARKDOWN_CHUNKER_VERSION) and pages.source_path (repo-relative). These
drive the post-upgrade reindex sweep + sync's delete/rename slug
resolution.

NEW src/core/audit-slug-fallback.ts — weekly ISO-week-rotated JSONL
at ~/.gbrain/audit/slug-fallback-YYYY-Www.jsonl. Per codex C7, info
events don't belong in sync-failures.jsonl (which gates bookmark
advancement); separate audit surface keeps the failure-handling code
unchanged. logSlugFallback emits a stderr line AND appends to the
audit file (D7=D dual logging).

Tests: 5 new import-file cases (小米 with no frontmatter slug, 🚀.md
with frontmatter fallback, 🌟🚀.md friendly D6=B error, anti-spoof
regression, chunker_version + source_path populated). 6 new audit
cases covering write, weekly rotation, 7-day window, corrupt-row
tolerance.

Co-Authored-By: vinsew <vinsew@users.noreply.github.com>

* feat: git() helper hardening + core.quotepath=false for CJK paths

git CLI emits CJK paths as quoted octal escapes (\345\223\201 ...) by
default in diff --name-status output. Pre-fix, buildSyncManifest
silently dropped these paths because downstream filesystem lookups
saw the literal escape string. gbrain sync reported added=0 while
git had the file committed.

git() helper refactored:
  - New signature: git(repoPath, args: string[], configs?: string[])
  - Config flags emit BEFORE -C and BEFORE the subcommand (git CLI
    requires this order)
  - core.quotepath=false always prepended
  - Future callers needing extra -c config pass configs:[]; no more
    inlining -c into args (the silent-future-drift footgun codex C12
    flagged as a related concern)

New invariant test in test/sync.test.ts pins the emit order.

NEW test/e2e/sync-cjk-git.test.ts — real-git E2E in a tmpdir. Spawns
real git via execFileSync, commits a Chinese-named markdown file,
drives the helper through buildSyncManifest, asserts the manifest
contains the UTF-8 path (not the octal-escape form). Closes the
real-CLI-behavior gap that unit tests can't cover (the helper builds
the right args; only an E2E proves git actually emits UTF-8 under
the flag).

Co-Authored-By: vinsew <vinsew@users.noreply.github.com>

* feat: gbrain reindex --markdown sweep command

NEW src/commands/reindex.ts — operator-facing markdown re-chunk
sweep. Walks SELECT slug, source_path FROM pages WHERE
page_kind = 'markdown' AND chunker_version < MARKDOWN_CHUNKER_VERSION
in 100-row batches, ordered by id ASC so partial-completion re-runs
pick up where they left off.

For rows with non-null source_path: re-imports via importFromFile
when the file exists on disk. For rows without (legacy pre-migration
backfill): fallback to importFromContent using the stored markdown
body.

Flags: --markdown (target selector), --limit N, --dry-run, --json,
--no-embed (offline / CI / test path that lets the chunker run
without a configured AI gateway), --repo PATH.

Wired into src/cli.ts dispatch table. Will also be invoked
automatically by gbrain upgrade's post-upgrade hook (next commit) so
chunker-version bumps reach existing markdown pages without an
explicit operator action.

Tests in test/reindex.test.ts: 5 cases covering dry-run, actual
sweep, idempotent re-run, --limit cap, skipped-already-at-current.

Co-Authored-By: vinsew <vinsew@users.noreply.github.com>
Co-Authored-By: 313094319-sudo <313094319-sudo@users.noreply.github.com>

* feat: post-upgrade chunker-bump cost prompt + auto-reindex sweep

Wires the chunker-version bump into gbrain upgrade so existing brains
heal automatically. Three new pieces:

NEW src/core/embedding-pricing.ts — EMBEDDING_PRICING map keyed
provider:model (OpenAI text-embedding-3-large + 3-small + ada-002,
Voyage 3-large + 3). lookupEmbeddingPrice returns 'known' or
'unknown' shape so the cost-estimate prompt can degrade gracefully
for unknown providers rather than fabricate numbers (codex C3).
estimateCostFromChars uses 3.5 chars/token approximation.

NEW src/core/post-upgrade-reembed.ts — pure-ish functions for the
cost-estimate prompt:
  - computeReembedEstimate: real SQL against
    COUNT(*) + COALESCE(SUM(LENGTH(compiled_truth)) + SUM(LENGTH(timeline))
    on the chunker_version-filtered query. No phantom markdown_body
    column (codex C3 caught the original plan referencing nonexistent
    schema fields).
  - formatReembedPrompt: pure string formatter for the stderr line.
  - runPostUpgradeReembedPrompt: orchestrates the prompt + 10-second
    Ctrl-C window. TTY-only wait so non-TTY upgrades (CI, cron-driven,
    headless) don't hang. GBRAIN_NO_REEMBED=1 bails out entirely
    with a doctor-warning marker; GBRAIN_REEMBED_GRACE_SECONDS=0
    skips the wait.

src/commands/upgrade.ts: after apply-migrations runs, the new prompt
fires through the gateway's configured embedding model, then invokes
gbrain reindex --markdown automatically if the user proceeds.
Wrapped in try-catch so a reindex failure is non-fatal — the user
can re-run manually.

Tests in test/upgrade-reembed-prompt.test.ts: 11 cases covering real
SQL counts, unknown-provider fallback, TTY / non-TTY paths,
GBRAIN_NO_REEMBED bail-out, GBRAIN_REEMBED_GRACE_SECONDS=0 skip-wait.

Codex outside-voice C2 caught the original plan as a no-op
(performSync doesn't re-import unchanged files just because
content_hash would differ). The migration v51 column + this sweep
+ this prompt is the real fix that actually reaches existing pages.

Co-Authored-By: vinsew <vinsew@users.noreply.github.com>

* feat: doctor slug_fallback_audit check + CJK roundtrip E2E

gbrain doctor learns a new slug_fallback_audit check (v0.32.7).
Reads the latest week of ~/.gbrain/audit/slug-fallback-*.jsonl,
counts info-severity entries from the last 7 days, surfaces the
total as an ok-status line. No health-score docking; no warning.

sync-failures.jsonl (which gates bookmark advancement) stays
untouched — info events live in their own surface per codex C7.

NEW test/e2e/cjk-roundtrip.test.ts — proves the wave delivers end-
to-end. PGLite-in-memory fixture with Chinese / Japanese / Korean
content. Each page: importFromContent → chunkText (CJK-aware) →
searchKeyword (LIKE-branch with bigram count). Asserts every CJK
query lands on its source page. ASCII regression: an English query
still uses the FTS path on the same brain. Vector path skips
gracefully without OPENAI_API_KEY.

Co-Authored-By: vinsew <vinsew@users.noreply.github.com>

* chore: bump version and changelog (v0.32.7)

CJK fix wave — six layers from one root cause. Three originating PRs
from @vinsew and one extracted from @313094319-sudo's #765 land
together as a coherent collector. Codex outside-voice review on the
plan caught four critical bugs the eng review missed (no-op
re-embed, SLUG_SEGMENT_PATTERN half-fix, LIKE SQL needing two
distinct param bindings, countCJKAwareWords over-splitting on
English+1-CJK-term docs). All four addressed in the implementation.

TODOS.md: resolved the v0.32.x PGLite CJK keyword fallback entry;
filed five v0.33+ follow-ups (Postgres CJK FTS via pgroonga / wider
Unicode property escapes / -z NUL git framing / CJK overlap context /
other non-Latin scripts / embedding pricing refresh mechanism).

Co-Authored-By: vinsew <vinsew@users.noreply.github.com>
Co-Authored-By: 313094319-sudo <313094319-sudo@users.noreply.github.com>
Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

* fix: review findings — forceRechunk + source_path lookup (codex post-merge)

Two critical issues caught by codex adversarial on the post-merge tree:

F1 — Reindex sweep was a no-op on unchanged-source pages. importFromContent
short-circuits on existing.content_hash === hash BEFORE the chunker runs,
so the v0.32.7 MARKDOWN_CHUNKER_VERSION bump (and master's v0.32.2
stripFactsFence privacy strip) never reached pages whose markdown body
hadn't been edited.

Fix: new `forceRechunk?: boolean` option on importFromContent + importFromFile.
When set, the hash short-circuit is bypassed and the page re-runs the full
chunk + write pipeline. `gbrain reindex --markdown` now passes forceRechunk:
true on every row. This means:
  - The CJK chunker bump actually reaches existing markdown pages.
  - Master's v0.32.2 stripFactsFence applies retroactively too — any
    pre-strip private fact bytes lingering in content_chunks get cleared
    when the v0.32.7 post-upgrade sweep runs.

New test in test/reindex.test.ts seeds a page, runs the sweep, mocks a
stale chunker_version=1 without changing compiled_truth, runs the sweep
again, asserts chunker_version is bumped despite hash match.

F4 — Sync delete/rename still used resolveSlugForPath(path) only, ignoring
the new pages.source_path column added in v52. Frontmatter-fallback pages
(emoji-only / Thai / Arabic filenames where slugifyPath returns empty and
the slug came from the markdown frontmatter) would orphan on delete or
rename because the path-derived slug doesn't match the stored slug.

Fix: new exported helper resolveSlugByPathOrSourcePath(engine, path,
sourceId?) queries pages.source_path first, falls back to
resolveSlugForPath when no row matches. Threaded into 3 call sites in
sync.ts (un-syncable modified cleanup at :531, deletes at :603, rename
oldSlug at :622). Best-effort: query errors fall through to the legacy
path so pre-migration brains still work.

3 new test cases in test/sync.test.ts cover: stored-slug lookup hits,
fallback when no source_path row exists, and source_id scoping when two
sources have the same source_path value.

Codex finding #3 (reindex not in CLI_ONLY) was verified as a false
positive — CLI_ONLY is the set that doesn't need an engine; reindex
correctly belongs to the engine-backed dispatch.

302 wave tests pass / 0 fail. bun run verify green.

* docs: update CLAUDE.md + llms-full.txt for v0.32.7 CJK fix wave

CLAUDE.md Key Files: added entries for the five new modules introduced by
the wave — src/core/cjk.ts (shared detection + delimiters + density
threshold), src/core/audit-slug-fallback.ts (weekly JSONL),
src/core/embedding-pricing.ts (post-upgrade cost lookup table),
src/core/post-upgrade-reembed.ts (prompt + grace window), and
src/commands/reindex.ts (chunker_version sweep with forceRechunk).

Also noted src/commands/sync.ts:resolveSlugByPathOrSourcePath — the
F4 codex post-merge fix that wires the new pages.source_path column
into sync delete/rename so frontmatter-fallback pages don't orphan.

CLAUDE.md Commands: added a v0.32.7 section covering `gbrain reindex
--markdown`, the new doctor slug_fallback_audit check, PGLite CJK
keyword fallback in `gbrain search`, and the post-upgrade
chunker-bump cost prompt with its env-var overrides.

llms-full.txt: regenerated via bun run build:llms (CI gate runs the
generator on every release; commit must include the bundle).

README.md: no changes needed — v0.32.7 is internal correctness
across the existing pipeline, not a new skill or setup story.

Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>

---------

Co-authored-by: vinsew <vinsew@users.noreply.github.com>
Co-authored-by: 313094319-sudo <313094319-sudo@users.noreply.github.com>
Co-authored-by: Claude Opus 4.7 <noreply@anthropic.com>
