---
title: >-
  /sync-gbrain should add .gbrain-source to .gitignore when registering a code
  source
type: issue
slug: issue-920
createdAt: '2026-05-12T16:17:03Z'
number: 920
state: open
labels: []
author: WilliamCourterWelch
assignees: []
comments: 0
created_at: '2026-05-12T16:17:03Z'
url: 'https://github.com/garrytan/gbrain/issues/920'
---
# /sync-gbrain should add .gbrain-source to .gitignore when registering a code source

**State**: open | **Labels**: none
**Author**: WilliamCourterWelch | **Comments**: 0

## Bug

When `/sync-gbrain` (or `gstack-gbrain-sync.ts`) registers a code source against a git repo, it writes the kubectl-style worktree pin file `.gbrain-source` into the repo root. The file is per-machine (contains a locally-generated source ID like `gstack-code-<hash>-<id>`) and should never be in version control.

But gbrain doesn't add `.gbrain-source` to `.gitignore` when it drops the pin. So:

- `git status` shows it as untracked forever
- It silently fails migration v0.32.2's dirty-tree refusal check (Phase B in `src/commands/migrations/v0_32_2.ts:151`), because that check fires on ANY non-empty `git status --porcelain` output — including untracked files
- New users who run `/sync-gbrain` then `gbrain upgrade` get a wedged migration with no obvious root cause

## Repro

```bash
cd /path/to/some/git/repo
gbrain init --pglite  # or have an existing brain
# Some path that triggers /sync-gbrain to register this repo as a code source
git status --porcelain
# Output: ?? .gbrain-source
```

Then any subsequent migration with a dirty-tree refusal phase will fail.

## Suggested fix

When `sources add` (or wherever the `.gbrain-source` pin gets written) runs, also:

1. Check whether the repo has a `.gitignore`
2. If `.gbrain-source` isn't already in it, append `.gbrain-source` (one line)
3. Surface the change in stdout so the user knows their `.gitignore` was touched (analog of how `gbrain skillpack install` reports managed-block changes)

Idempotency: if `.gbrain-source` is already gitignored, no-op. If `.gitignore` doesn't exist, create it with just that one line. Atomic write via `.tmp` + rename per the existing fence-write pattern in `facts-fence.ts`.

Alternative: don't modify the user's `.gitignore` at all, but ship a `.git/info/exclude`-style worktree-local ignore (no commit needed, fully invisible). Either is fine.

## Env

- macOS 26.3 (Darwin 25.3.0, arm64)
- Bun 1.3.x
- gbrain 0.27.0 → 0.33.0 (upgraded today; behavior was identical on both)
- Discovered while debugging issue #223 fallout. After rebuilding `brain.pglite` cleanly per intenseandnoble's 2026-05-02 comment, migration v0.32.2 still failed silently 3+ times in a row before the dirty-tree check became obvious.
