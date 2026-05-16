---
title: 'fix: community fix wave — 9 PRs, 8 contributors (v0.6.1) (#38)'
type: commit
slug: commit-8de04d3
createdAt: '2026-04-11T05:34:01Z'
sha: 8de04d3827a025f4126bb7c10b6aa58c5b56f69b
short_sha: 8de04d3
author: garrytan
date: '2026-04-11T05:34:01Z'
message: >-
  fix: community fix wave — 9 PRs, 8 contributors (v0.6.1) (#38)


  * fix: validateSlug accepts ellipsis filenames, rejects only real path
  traversal


  Changed regex from /\.\./ to /(^|\/)\.\.($|\/)/ so filenames with "..." (like

  YouTube transcripts, TED talks, podcast titles) are no longer falsely
  rejected.

  The old regex matched ".." anywhere as a substring. The new one only matches
  ".."

  as a complete path component (e.g., ../foo, foo/../bar, bare ..).


  Fixes 1.2% silent data loss on real-world import corpora.


  Co-Authored-By: orendi84 <orendi84@users.noreply.github.com>

  Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>


  * fix: import walker skips node_modules, handles broken symlinks, supports
  .mdx


  Three improvements to the file walker:

  - Skip node_modules directories (prevents crashes importing JS/TS projects)

  - try/catch around statSync for broken symlinks (warns and continues)

  - Accept .mdx files alongside .md (extends to slugifyPath and isSyncable)


  Co-Authored-By: mattbratos <mattbratos@users.noreply.github.com>

  Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>


  * fix: init exits cleanly, auto-creates pgvector, updates Supabase UI hint


  Three init improvements:

  - process.stdin.pause() after reading URL input (prevents event loop hang)

  - Auto-run CREATE EXTENSION IF NOT EXISTS vector with fallback message

  - Update Supabase session pooler navigation hint to match current dashboard UI


  Co-Authored-By: changergosum <changergosum@users.noreply.github.com>

  Co-Authored-By: eric-hth <eric-hth@users.noreply.github.com>

  Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>


  * perf: parallelize keyword search with embedding pipeline


  Run keyword search concurrently with the embed+vector pipeline instead of

  sequentially. Keyword search has no embedding dependency so it can overlap

  with the OpenAI API call, saving ~200-500ms per search.


  Co-Authored-By: irresi <irresi@users.noreply.github.com>

  Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>


  * fix: update Hermes Agent link to NousResearch GitHub repo


  Co-Authored-By: howardpen9 <howardpen9@users.noreply.github.com>

  Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>


  * docs: add community PR wave process to CLAUDE.md


  Documents the fix wave workflow: categorize, deduplicate, collector branch,

  test, close with context, ship as one PR with attribution.


  Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>


  * chore: bump version and changelog (v0.6.1)


  Community fix wave: 9 PRs re-implemented with full test coverage.

  6 bug fixes, 1 perf improvement, 2 feature additions, 8 contributors.


  Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>


  * chore: migrate gstack from vendored to team mode


  Remove vendored .claude/skills/gstack/ from git tracking. The global install

  at ~/.claude/skills/gstack/ is the source of truth. Each developer runs

  `cd ~/.claude/skills/gstack && ./setup` to set up symlink stubs locally.


  Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>


  * chore: untrack skill symlink stubs


  These are generated locally by gstack's ./setup script. Not project code.


  Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>


  * docs: credit community contributors in CHANGELOG


  Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>


  * fix: update OpenClaw links from .com to .ai


  openclaw.com is a parked page. openclaw.ai is the real product.


  Co-Authored-By: joshua-morris <joshua-morris@users.noreply.github.com>

  Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>


  ---------


  Co-authored-by: orendi84 <orendi84@users.noreply.github.com>

  Co-authored-by: Claude Opus 4.6 <noreply@anthropic.com>

  Co-authored-by: mattbratos <mattbratos@users.noreply.github.com>

  Co-authored-by: changergosum <changergosum@users.noreply.github.com>

  Co-authored-by: eric-hth <eric-hth@users.noreply.github.com>

  Co-authored-by: irresi <irresi@users.noreply.github.com>

  Co-authored-by: howardpen9 <howardpen9@users.noreply.github.com>

  Co-authored-by: joshua-morris <joshua-morris@users.noreply.github.com>
url: >-
  https://github.com/garrytan/gbrain/commit/8de04d3827a025f4126bb7c10b6aa58c5b56f69b
---
# fix: community fix wave — 9 PRs, 8 contributors (v0.6.1) (#38)

**Author**: Garry Tan
**Date**: 2026-04-11T05:34:01Z
**SHA**: 8de04d3827a025f4126bb7c10b6aa58c5b56f69b


* fix: validateSlug accepts ellipsis filenames, rejects only real path traversal

Changed regex from /\.\./ to /(^|\/)\.\.($|\/)/ so filenames with "..." (like
YouTube transcripts, TED talks, podcast titles) are no longer falsely rejected.
The old regex matched ".." anywhere as a substring. The new one only matches ".."
as a complete path component (e.g., ../foo, foo/../bar, bare ..).

Fixes 1.2% silent data loss on real-world import corpora.

Co-Authored-By: orendi84 <orendi84@users.noreply.github.com>
Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>

* fix: import walker skips node_modules, handles broken symlinks, supports .mdx

Three improvements to the file walker:
- Skip node_modules directories (prevents crashes importing JS/TS projects)
- try/catch around statSync for broken symlinks (warns and continues)
- Accept .mdx files alongside .md (extends to slugifyPath and isSyncable)

Co-Authored-By: mattbratos <mattbratos@users.noreply.github.com>
Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>

* fix: init exits cleanly, auto-creates pgvector, updates Supabase UI hint

Three init improvements:
- process.stdin.pause() after reading URL input (prevents event loop hang)
- Auto-run CREATE EXTENSION IF NOT EXISTS vector with fallback message
- Update Supabase session pooler navigation hint to match current dashboard UI

Co-Authored-By: changergosum <changergosum@users.noreply.github.com>
Co-Authored-By: eric-hth <eric-hth@users.noreply.github.com>
Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>

* perf: parallelize keyword search with embedding pipeline

Run keyword search concurrently with the embed+vector pipeline instead of
sequentially. Keyword search has no embedding dependency so it can overlap
with the OpenAI API call, saving ~200-500ms per search.

Co-Authored-By: irresi <irresi@users.noreply.github.com>
Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>

* fix: update Hermes Agent link to NousResearch GitHub repo

Co-Authored-By: howardpen9 <howardpen9@users.noreply.github.com>
Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>

* docs: add community PR wave process to CLAUDE.md

Documents the fix wave workflow: categorize, deduplicate, collector branch,
test, close with context, ship as one PR with attribution.

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>

* chore: bump version and changelog (v0.6.1)

Community fix wave: 9 PRs re-implemented with full test coverage.
6 bug fixes, 1 perf improvement, 2 feature additions, 8 contributors.

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>

* chore: migrate gstack from vendored to team mode

Remove vendored .claude/skills/gstack/ from git tracking. The global install
at ~/.claude/skills/gstack/ is the source of truth. Each developer runs
`cd ~/.claude/skills/gstack && ./setup` to set up symlink stubs locally.

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>

* chore: untrack skill symlink stubs

These are generated locally by gstack's ./setup script. Not project code.

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>

* docs: credit community contributors in CHANGELOG

Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>

* fix: update OpenClaw links from .com to .ai

openclaw.com is a parked page. openclaw.ai is the real product.

Co-Authored-By: joshua-morris <joshua-morris@users.noreply.github.com>
Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>

---------

Co-authored-by: orendi84 <orendi84@users.noreply.github.com>
Co-authored-by: Claude Opus 4.6 <noreply@anthropic.com>
Co-authored-by: mattbratos <mattbratos@users.noreply.github.com>
Co-authored-by: changergosum <changergosum@users.noreply.github.com>
Co-authored-by: eric-hth <eric-hth@users.noreply.github.com>
Co-authored-by: irresi <irresi@users.noreply.github.com>
Co-authored-by: howardpen9 <howardpen9@users.noreply.github.com>
Co-authored-by: joshua-morris <joshua-morris@users.noreply.github.com>
