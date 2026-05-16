---
title: >-
  v0.32 regression: gbrain sync hard-errors without OPENAI_API_KEY (was
  soft-fail in v0.18)
type: issue
slug: issue-890
createdAt: '2026-05-11T23:51:42Z'
number: 890
state: open
labels: []
author: topcoder1
assignees: []
comments: 0
created_at: '2026-05-11T23:51:42Z'
url: 'https://github.com/garrytan/gbrain/issues/890'
---
# v0.32 regression: gbrain sync hard-errors without OPENAI_API_KEY (was soft-fail in v0.18)

**State**: open | **Labels**: none
**Author**: topcoder1 | **Comments**: 0

## Bug

In gbrain v0.18.x, running `gbrain sync` without `OPENAI_API_KEY` set produced per-chunk warnings (`Error embedding ...: OpenAI embedding requires OPENAI_API_KEY`) but the sync continued, importing pages and creating chunks without embeddings. This left the brain in a usable FTS-only state — `gbrain search` worked on literal terms even without semantic vectors.

In v0.32.0 this graceful fallback is gone. Without `OPENAI_API_KEY`, sync hard-errors and imports zero pages.

## Repro

```bash
unset OPENAI_API_KEY
gbrain sync --source-id <some-source> --full
```

Expected (v0.18 behavior):
```
[import.files] N/N (100%) imported=N skipped=0 errors=0
N pages imported, N chunks created
Embedded 0 chunks (no API key)
```

Actual (v0.32):
```
[import.files] N/N (100%) imported=0 skipped=N errors=N
0 pages imported, N pages skipped (0 unchanged, N errors)
```

## Why this matters

Some content shouldn't ship to OpenAI's embedding API for compliance reasons (employee compensation data, regulated PII, sensitive financial intel). v0.18 let users index those pages locally with FTS-only search as the tradeoff. v0.32 forces the binary choice: install with OpenAI processing, or don't index at all.

A `--no-embed` flag on `sync` (or restoring the soft-fail behavior) would re-enable the FTS-only use case without forcing users back to v0.18.

## Workaround

None currently. Either set `OPENAI_API_KEY` and accept that chunks transit OpenAI, or use `gbrain put` to manually insert pages one at a time (no sync automation).

## Environment

- gbrain 0.32.0 (commit pinned at v0.32 tag)
- macOS 26.3, PGLite engine
- Node/Bun runtime via gstack installer
