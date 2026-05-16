---
title: >-
  orphans: soft-deleted pages still counted in orphan scan, inflating orphan
  count
type: issue
slug: issue-1021
createdAt: '2026-05-15T12:45:40Z'
number: 1021
state: open
labels: []
author: Simona-digital-ops
assignees: []
comments: 1
created_at: '2026-05-15T12:45:40Z'
url: 'https://github.com/garrytan/gbrain/issues/1021'
---
# orphans: soft-deleted pages still counted in orphan scan, inflating orphan count

**State**: open | **Labels**: none
**Author**: Simona-digital-ops | **Comments**: 1

## Bug Report

**gbrain version:** 0.33.1.0  
**Engine:** PGLite

### Problem

`gbrain orphans` counts soft-deleted pages in its orphan scan. When you soft-delete a page with `gbrain delete <slug>`, the row remains in the `pages` table (recoverable for 72h), and the orphan query:

```sql
SELECT p.slug, ...
FROM pages p
WHERE NOT EXISTS (
  SELECT 1 FROM links l WHERE l.to_page_id = p.id
)
```

...does not filter out soft-deleted rows (`p.deleted_at IS NULL` missing). This means:

1. Soft-deleted orphan pages still inflate the orphan count.
2. Soft-deleting pages that *linked to other pages* can cause previously non-orphaned pages to appear orphaned (their inbound links disappear).

### Reproduction

```bash
# Create a page and link it to another
gbrain put test-page < <(echo '# Test')
gbrain link test-page some-other-page

# Orphan count — some-other-page should not be orphaned (has inbound link)
gbrain orphans --count  # e.g., 100

# Soft-delete test-page
gbrain delete test-page

# Orphan count — some-other-page is now orphaned (inbound link gone)
# AND deleted test-page is still counted as orphan
gbrain orphans --count  # e.g., 101 or higher
```

### Expected Behavior

`gbrain orphans` should filter out soft-deleted pages:
```sql
WHERE p.deleted_at IS NULL
AND NOT EXISTS (SELECT 1 FROM links l WHERE l.to_page_id = p.id)
```

### Impact

In multi-source setups where the same page slugs exist in both `default` and another source (e.g., after `gbrain sync --repo` imports into `default` while the same files are also managed by a named source), soft-deleting the duplicates to clean up does not reduce the orphan count until the 72h hard-purge window expires. The doctor's `sources purge-orphan-clones` command (tracked for v0.32.0) would help here.

### Workaround

Wait 72h for the autopilot hard-purge phase to remove soft-deleted rows. No immediate fix available.
