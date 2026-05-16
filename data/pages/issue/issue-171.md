---
title: >-
  Trigger functions `update_page_search_vector*` have mutable `search_path`
  (Supabase linter WARN)
type: issue
slug: issue-171
createdAt: '2026-04-17T03:41:19Z'
number: 171
state: open
labels: []
author: notjbg
assignees: []
comments: 0
created_at: '2026-04-17T03:41:19Z'
url: 'https://github.com/garrytan/gbrain/issues/171'
---
# Trigger functions `update_page_search_vector*` have mutable `search_path` (Supabase linter WARN)

**State**: open | **Labels**: none
**Author**: notjbg | **Comments**: 0

## Environment

- gbrain 0.10.1
- Postgres engine on Supabase
- Flagged by Supabase's security advisor (lint `0011_function_search_path_mutable`)

## Symptom

`get_advisors(security)` returns (level: WARN, category: SECURITY):

```
Function `public.update_page_search_vector` has a role mutable search_path
Function `public.update_page_search_vector_from_timeline` has a role mutable search_path
```

Remediation ref: https://supabase.com/docs/guides/database/database-linter?lint=0011_function_search_path_mutable

## Why it matters

Both functions run at the page-write trigger and touch `timeline_entries` / `pages` with unqualified references. Without an explicit `search_path`, a user or role that can create objects in any schema earlier on the caller's search_path can hijack the resolution (classic Postgres supply-chain risk — especially relevant in Supabase because the `public` schema is user-owned by default).

## Root cause

`src/schema.sql:204, 232`:

```sql
CREATE OR REPLACE FUNCTION update_page_search_vector() RETURNS trigger AS $$
DECLARE
  timeline_text TEXT;
BEGIN
  SELECT coalesce(string_agg(summary || ' ' || detail, ' '), '')
  INTO timeline_text
  FROM timeline_entries        -- ← unqualified
  WHERE page_id = NEW.id;
  ...
END;
$$ LANGUAGE plpgsql;           -- ← no SET search_path
```

Same shape for `update_page_search_vector_from_timeline` which does `UPDATE pages ...`.

## Fix

Minimal — add `SET search_path = public, pg_catalog` to the function definitions:

```sql
CREATE OR REPLACE FUNCTION update_page_search_vector() RETURNS trigger
LANGUAGE plpgsql
SET search_path = public, pg_catalog   -- ← add this
AS $$ ... $$;
```

Applied locally via `ALTER FUNCTION ... SET search_path = public, pg_catalog;` — advisor WARN cleared on next run, triggers still fire correctly.

Alternative (more invasive): rewrite the functions to fully qualify every reference (`public.timeline_entries`, `public.pages`, `pg_catalog.to_tsvector`, etc.) and then `SET search_path = ''`.
