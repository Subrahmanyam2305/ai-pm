---
title: 'Feature: Configurable DIR_PATTERN for link routing'
type: issue
tags:
  - issue
---
# Feature: Configurable DIR_PATTERN for link routing

**State**: closed | **Labels**: none
**Author**: lylaserviceagent | **Comments**: 1

## Problem

`src/core/link-extraction.ts:47` has a hardcoded regex for directory-based slug routing:

```typescript
const DIR_PATTERN = '(?:people|companies|meetings|concepts|deal|civic|project|projects|source|media|yc|tech|finance|personal|openclaw|entities)';
```

Users with custom directory structures (e.g. `agents/`, `team/`, `cron/`, `domains/`) cannot add these without modifying the source.

## Proposed Solution

Add a config option in `gbrain.yml`:

```yaml
routing:
  dir_pattern: "people|companies|meetings|concepts|agents|team|cron|domains"
```

Fall back to the current hardcoded default if not set. This lets users extend routing without forking.

## Current Workaround

We patch `link-extraction.ts` locally to add `agents|team|cron|domains` to the regex, but this breaks on `git pull` updates.

## Environment
- gbrain v0.28.7
- Bun runtime
- PGLite backend

