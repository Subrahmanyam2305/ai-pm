---
title: Human-readable state binding presentation for intelligence markdown
type: issue
tags:
  - issue
---
# Human-readable state binding presentation for intelligence markdown

**State**: closed | **Labels**: none
**Author**: 0xSparta | **Comments**: 1

## What to build

Replace awkward bound-state preview rendering in intelligence markdown with a format-aware presentation that reads cleanly to humans while preserving the full structured state in sidecar JSON outputs.

This slice should normalize the markdown projection of text, markdown, and JSON state bindings so they appear as intentional summaries rather than pseudo-serialized output. The goal is to preserve the usefulness of operator/program/asset context without leaking renderer internals into the human-facing document.

## Acceptance criteria

- [ ] Text, markdown, and JSON state bindings render in distinct human-readable formats in `latest.md`
- [ ] JSON state bindings no longer appear as awkward pseudo-bulleted serialized fragments
- [ ] State binding summaries remain concise and readable in the primary markdown read path
- [ ] Full bound state remains preserved in machine-readable outputs

## Blocked by

- Blocked by #310



---

## Related

- [[issue-310]]
