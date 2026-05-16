---
title: >-
  gbrain init --pglite times out waiting for PGLite lock on macOS arm64 even on
  fresh repo
type: issue
slug: issue-81
createdAt: '2026-04-12T18:43:22Z'
number: 81
state: closed
labels:
  - bug
author: ethanbeard
assignees: []
comments: 2
created_at: '2026-04-12T18:43:22Z'
closed_at: '2026-05-10T03:34:38Z'
url: 'https://github.com/garrytan/gbrain/issues/81'
---
# gbrain init --pglite times out waiting for PGLite lock on macOS arm64 even on fresh repo

**State**: closed | **Labels**: bug
**Author**: ethanbeard | **Comments**: 2

I’m hitting a reproducible failure with local PGLite init on macOS arm64.

Environment

• macOS arm64
• Bun 1.3.12
• GBrain from fresh clone of https://github.com/garrytan/gbrain
• repo HEAD: 784b582c6da499eed9cd5857df8a586a4dbb8376

Repro
```
git clone https://github.com/garrytan/gbrain.git
cd gbrain
bun install
bun run src/cli.ts init --pglite --path /tmp/gbrain-test/brain.pglite --json
```

Actual
gbrain init prints:

Setting up local brain with PGLite (no server needed)...
GBrain: Timed out waiting for PGLite lock.

What I checked

• Same failure from globally installed gbrain and from a fresh clone
• Same failure with a brand new custom path in /tmp
• No obvious stale ~/.gbrain state or live gbrain process
• Raw PGlite works on the same machine with the same dependency versions:
  • PGlite.create({ dataDir, extensions: { vector, pg_trgm } })
  • query succeeds
  • close succeeds
• GBrain’s own pglite-lock tests pass
• GBrain’s own pglite-engine tests pass

Narrowed down
A standalone script using GBrain’s engine path fails before DB open:

```
const engine = await createEngine({ engine: 'pglite' });
await engine.connect({ database_path: dbPath, engine: 'pglite' });
```

The thrown error points to:

• src/core/pglite-engine.ts calling acquireLock(dataDir)
• src/core/pglite-lock.ts timing out

So this seems specific to the real lock/connect path, not raw PGlite itself.

Happy to test a patch quickly.
