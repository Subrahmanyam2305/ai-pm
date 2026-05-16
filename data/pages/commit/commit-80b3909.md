---
title: 'fix: jsonb double-encoding in subagent_tool_executions (#525)'
type: commit
slug: commit-80b3909
createdAt: '2026-04-30T18:14:12Z'
sha: 80b39097020bad1e70eaf2820d2bc1087f87670a
short_sha: 80b3909
author: Wintermute
date: '2026-04-30T18:14:12Z'
message: |-
  fix: jsonb double-encoding in subagent_tool_executions (#525)

  JSON.stringify(input) + ::jsonb cast produced a jsonb string value
  instead of a jsonb object. The postgres library's unsafe() with a
  raw object + ::jsonb correctly stores a jsonb object.

  This caused collectChildPutPageSlugs to return 0 results (can't
  extract ->>'slug' from a jsonb string), making dream synthesize
  report '0 pages written' even though subagents successfully wrote
  16 pages to the database.

  Fix: pass objects as-is to executeRaw, let the postgres driver
  handle serialization. Non-object values wrapped in {_raw: ...}
  as a safety fallback.
url: >-
  https://github.com/garrytan/gbrain/commit/80b39097020bad1e70eaf2820d2bc1087f87670a
---
# fix: jsonb double-encoding in subagent_tool_executions (#525)

**Author**: Wintermute
**Date**: 2026-04-30T18:14:12Z
**SHA**: 80b39097020bad1e70eaf2820d2bc1087f87670a


JSON.stringify(input) + ::jsonb cast produced a jsonb string value
instead of a jsonb object. The postgres library's unsafe() with a
raw object + ::jsonb correctly stores a jsonb object.

This caused collectChildPutPageSlugs to return 0 results (can't
extract ->>'slug' from a jsonb string), making dream synthesize
report '0 pages written' even though subagents successfully wrote
16 pages to the database.

Fix: pass objects as-is to executeRaw, let the postgres driver
handle serialization. Non-object values wrapped in {_raw: ...}
as a safety fallback.
