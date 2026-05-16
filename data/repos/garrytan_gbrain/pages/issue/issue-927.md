---
title: >-
  bug: v0.32.2 facts migration dirty-checks unrelated sources before no-op
  detection
type: issue
slug: issue-927
createdAt: '2026-05-12T19:50:47Z'
number: 927
state: open
labels: []
author: 100yenadmin
assignees: []
comments: 0
created_at: '2026-05-12T19:50:47Z'
url: 'https://github.com/garrytan/gbrain/issues/927'
---
# bug: v0.32.2 facts migration dirty-checks unrelated sources before no-op detection

**State**: open | **Labels**: none
**Author**: 100yenadmin | **Comments**: 0

## TL;DR

Migration `v0.32.2` can fail before doing any useful work because Phase B dirty-checks every registered source before it knows whether any legacy fact rows actually need fenced writes. A dirty, unrelated source can block a no-op migration or a migration whose writes touch only a different source.

```mermaid
flowchart TD
  A["apply migration v0.32.2"] --> B["Phase B: fence legacy facts"]
  B --> C["Current: load all sources"]
  C --> D["dirty-check every local_path"]
  D --> E["fail if any source is dirty"]
  E --> F["even when legacy facts = 0\nor dirty source has no writes"]

  B --> G["Safer order"]
  G --> H["query legacy facts first"]
  H --> I{"any fenceable groups?"}
  I -->|"no"| J["complete no-op"]
  I -->|"yes"| K["dirty-check only sources that will be written"]
  K --> L["write fenced facts safely"]
```

## Why This Matters

This is a migration reliability issue, not a feature request. A user can have a healthy database and no legacy facts to migrate, but the migration still reports failed because an unrelated registered source has uncommitted work. That leaves the install in a confusing partial/wedged state and makes doctor output harder to interpret.

The dirty-tree refusal is the right safety behavior before writing markdown. The bug is scope and timing: refusal should apply only when the migration will actually write into that source.

## Related Issue

This complements #921. #921 covers the poor CLI error surface when v0.32.2 fails. This issue covers one concrete false-failure path that should not fail in the first place.

## Root Cause

Phase B currently does this order:

1. load all sources
2. dirty-check every `local_path`
3. query legacy facts
4. group facts into fenced writes

That order means unrelated source state can block a no-op migration.

## Acceptance Criteria

- If no legacy facts need fencing, Phase B completes without dirty-checking unrelated source directories.
- If legacy facts exist but none are fenceable, Phase B completes without refusing dirty unrelated source directories.
- If fenceable facts target source A, Phase B dirty-checks source A before writing.
- If source B is dirty but has no fenceable writes in this migration, source B does not block source A.
- Unexpected git probe errors fail closed; only known "not a git repo" / `git` unavailable cases are treated as not dirty.
- Tests cover no-op, unfenceable-only, unrelated dirty source, and targeted dirty source refusal.

## Agent Implementation Notes

Keep the implementation inside `src/commands/migrations/v0_32_2.ts`:

- query legacy rows before loading/dirty-checking sources
- early-return complete for `legacy.length === 0`
- build `(source_id, entity_slug)` groups before deciding which source IDs need dirty checks
- dirty-check only grouped source IDs with pending writes
- keep the existing refusal behavior for targeted dirty sources

Do not weaken the dirty-tree guard. Narrow it to the sources that would be mutated.

