---
title: >-
  `put_page` silently corrupts mixed-case slugs: page row created with
  lowercased slug, but `upsertChunks` queries with the original case and throws
  `Page not found`
type: issue
slug: issue-430
createdAt: '2026-04-25T21:40:32Z'
number: 430
state: open
labels: []
author: berncode
assignees: []
comments: 0
created_at: '2026-04-25T21:40:32Z'
url: 'https://github.com/garrytan/gbrain/issues/430'
---
# `put_page` silently corrupts mixed-case slugs: page row created with lowercased slug, but `upsertChunks` queries with the original case and throws `Page not found`

**State**: open | **Labels**: none
**Author**: berncode | **Comments**: 0

### Summary

`put_page` fails when given a slug containing uppercase characters. The page row is created with the lowercased slug (via `validateSlug`), but the chunk-upsert step in the same transaction queries by the original mixed-case slug, returns 0 rows, and throws `Page not found: <originalSlug>`. The transaction rolls back. From the caller's perspective, a `put_page` call returns a `Page not found` error, which is misleading — the operation is a write, and the page row was created (and rolled back) inside the same transaction.

### Reproduction

```bash
curl -s -X POST http://localhost:8000/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  --data '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"put_page","arguments":{"slug":"Test/Mixed-Case-Slug","content":"---\ntype: note\ntitle: t\n---\n\nbody"}}}'
```

**Expected:** page is created (and chunked) at the canonical lowercased slug.

**Actual:**

```
{"result":{"content":[{"type":"text","text":"Error: Page not found: Test/Mixed-Case-Slug"}],"isError":true},"jsonrpc":"2.0","id":1}
```

A subsequent `list_pages` shows no `test/mixed-case-slug` page either — the row was created and rolled back, not persisted.

### Root cause

Inside one `importFromContent` transaction, `putPage` and `upsertChunks` handle the slug differently:

- `src/core/utils.ts:8-13` — `validateSlug(slug)` returns `slug.toLowerCase()`.
- `src/core/postgres-engine.ts:131-132` — `putPage` calls `slug = validateSlug(slug)` before the INSERT.
- `src/core/postgres-engine.ts:393-399` — `upsertChunks` does **not** call `validateSlug`. It runs `SELECT id FROM pages WHERE slug = ${slug}` against the caller-supplied (mixed-case) slug.
- `src/core/import-file.ts:269-296` — `importFromContent` calls `tx.putPage(slug, ...)` and then `tx.upsertChunks(slug, chunks)` with the same `slug` variable, never lowercased at the importer level.

The same pattern exists in `src/core/pglite-engine.ts` (`putPage` validates, `upsertChunks` doesn't).

**Suggested fix**

Lowercase consistently. Three options, in order of strictness:

1. **Mirror `validateSlug` in `upsertChunks`** so it queries with the same canonical form `putPage` writes. Smallest change.
2. **Push slug-validation up into the importer/transaction wrapper** so all engine ops see the canonical form.
3. **Reject mixed-case slugs at the API surface** with `invalid_slug` instead of silently lowercasing. Catches the bug at the boundary; surfaces it loudly to clients that may be silently mutating their slugs today.

Option 1 is non-breaking and the smallest diff. Option 3 is the strictest and most useful for downstream consumers — silent slug mutation can hide real client-side bugs.

**Test sketch**

```ts
test('put_page accepts a mixed-case slug and persists chunks', async () => {
  const result = await put_page({
    slug: 'TestNamespace/Page-Name',
    content: '---\ntype: note\ntitle: t\n---\n\nbody text',
  });
  expect(result.status).not.toBe('failed');

  const page = await get_page({ slug: 'testnamespace/page-name' });
  expect(page).toBeTruthy();

  const chunks = await get_chunks({ slug: 'testnamespace/page-name' });
  expect(chunks.length).toBeGreaterThan(0);
});
```

**Why this is easy to miss**

The MCP error response carries `isError: true` inside `result.content`, separate from the JSON-RPC `error` envelope. Clients that only inspect the JSON-RPC envelope treat the failure as a successful response and read the error text as data. A discardable caller (`_ = await client.put_page(...)`) sees no exception, no error code, and no log line — the silent failure surface depends entirely on whether the client checks `result.isError`.
