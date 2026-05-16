---
title: >-
  bug: `gbrain config show` prints `[object Object]` for `provider_base_urls`
  field
type: issue
slug: issue-575
createdAt: '2026-05-03T02:45:31Z'
number: 575
state: open
labels: []
author: kengwei
assignees: []
comments: 1
created_at: '2026-05-03T02:45:31Z'
url: 'https://github.com/garrytan/gbrain/issues/575'
---
# bug: `gbrain config show` prints `[object Object]` for `provider_base_urls` field

**State**: open | **Labels**: none
**Author**: kengwei | **Comments**: 1

## Summary

When `provider_base_urls` is set in `~/.gbrain/config.json`, `gbrain config show` prints the literal string `[object Object]` for that field instead of the JSON content. Missing `JSON.stringify()` somewhere in the config-show formatter.

## Repro

```bash
# config.json contains:
# {
#   "provider_base_urls": {
#     "ollama": "http://localhost:11434"
#   }
# }

gbrain config show
```

Output (snippet):
```
provider_base_urls: [object Object]
```

## Expected

```
provider_base_urls: { "ollama": "http://localhost:11434" }
```

or pretty-printed JSON.

## Fix

One-line change — wrap the field's render with `JSON.stringify(value, null, 2)` (or your existing object-render helper). Happy to send a PR if pointed at the relevant printer file.

## Environment

- gbrain v0.27.0
