---
title: >-
  Misleading error: "Page not found" when gbrain put receives a slug with
  uppercase letters
type: issue
slug: issue-200
createdAt: '2026-04-18T16:40:36Z'
number: 200
state: open
labels: []
author: ShadowRaptor
assignees: []
comments: 0
created_at: '2026-04-18T16:40:36Z'
url: 'https://github.com/garrytan/gbrain/issues/200'
---
# Misleading error: "Page not found" when gbrain put receives a slug with uppercase letters

**State**: open | **Labels**: none
**Author**: ShadowRaptor | **Comments**: 0

## Summary

`gbrain put <slug>` rejects slugs containing uppercase letters with the misleading error `Page not found: <slug>`. The actual problem is slug validation (lowercase-only enforcement, presumably from `validateSlug()`), but the error message reads as if the page didn't exist on a `get` — leading to long debugging detours.

## Reproduction

```bash
$ gbrain put "claude-memory/TestUpper/test" --content "$(cat <<EOT
---
name: test upper
description: test
type: concept
---
test content
EOT
)"

# Output:
Page not found: claude-memory/TestUpper/test
```

Same content with all-lowercase slug succeeds:

```bash
$ gbrain put "claude-memory/testlower/test" --content "..."
{
  "slug": "claude-memory/testlower/test",
  "status": "created_or_updated",
  "chunks": 1
}
```

## Why this is misleading

"Page not found" is the SAME error message returned by `gbrain get <nonexistent-slug>`. Users debugging a failing `put` chase paths like:
- "Did the page get deleted?"
- "Is my slug typo'd?"
- "Is the database disconnected?"

…before realizing the actual cause is uppercase characters in the slug.

In our case (a 236-file bulk migration), this caused 30 of the writes to silently fail under several `claude-memory/DogskinMap/*` and `claude-memory/SolarPower/*` slugs. We only diagnosed it after running an A/B test with `TestUpper` vs `testlower`.

## Suggested fix (one of)

1. **Better error message:** `gbrain put` returns something like `Slug must be lowercase letters, digits, hyphens, and forward slashes only. Got: "claude-memory/TestUpper/test"`.
2. **Auto-lowercase slugs in put:** since `gbrain delete claude-memory/TestUpper/test` returned `{"status": "deleted"}` for an entry never successfully created with that exact case, it appears `delete` already auto-lowercases. Symmetrize and have `put` do the same.
3. **Both** (clear error + auto-lowercase + warning log).

Option 1 alone would have saved us ~30 minutes of debugging on a real migration.

## Version

Verified on 0.10.2 and master (`81b3f7a` / 0.10.3 / 0.12.0).

## Related

PR #199 fixes the vector serialization bug that we hit just before this one in the same migration run.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
