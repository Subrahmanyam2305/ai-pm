---
title: gbrain dream --dry-run --json writes non-JSON to stdout before the report
type: issue
slug: issue-367
createdAt: '2026-04-23T17:20:37Z'
number: 367
state: closed
labels: []
author: alexputici
assignees: []
comments: 1
created_at: '2026-04-23T17:20:37Z'
closed_at: '2026-05-10T03:35:58Z'
url: 'https://github.com/garrytan/gbrain/issues/367'
---
# gbrain dream --dry-run --json writes non-JSON to stdout before the report

**State**: closed | **Labels**: none
**Author**: alexputici | **Comments**: 1

## Summary

`gbrain dream --dry-run --json` writes a human-readable line to stdout before the JSON report, which breaks JSON consumers.

## Reproduction

```bash
gbrain dream --dry-run --json > dream.json
head -5 dream.json
```

Observed stdout starts with a line like:

```text
[dry-run] Would embed 0 chunks across 2293 pages
```

and only then emits the JSON object.

## Expected

When `--json` is set, stdout should contain only the JSON report. Human progress or diagnostic lines should stay off stdout.

## Actual

A non-JSON line is emitted to stdout before the JSON payload, so `jq`, `JSON.parse`, and other machine consumers fail unless they add custom scrubbing.

## Why this matters

The v0.17 `dream` flow is explicitly positioned as agent-readable and cron-friendly. Mixed stdout makes the contract fragile for agents and scripts.

