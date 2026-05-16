---
title: >-
  Add regression and end-to-end tests for the playbook-first intelligence
  projection
type: issue
tags:
  - issue
---
# Add regression and end-to-end tests for the playbook-first intelligence projection

**State**: closed | **Labels**: none
**Author**: 0xSparta | **Comments**: 1

## What to build

Add regression and end-to-end test coverage for the new playbook-first intelligence projection so future renderer changes do not silently regress operator readability, trust signaling, compression behavior, or deterministic fallback behavior.

This slice should build on the existing intelligence test patterns and verify external behavior rather than implementation details.

## Acceptance criteria

- [ ] Tests verify the top-level markdown is more compact and less duplicative for playbook-oriented intelligence objects
- [ ] Tests verify explicit phase rendering, cleaned-up state binding presentation, compressed experiment summaries, and evidence-class trust signaling
- [ ] Tests verify detailed machine-readable sidecar outputs remain available and compatible
- [ ] Tests verify deterministic fallback behavior is preserved when model-assisted synthesis is unavailable

## Blocked by

- Blocked by #311
- Blocked by #312
- Blocked by #313
- Blocked by #314
- Blocked by #315



---

## Related

- [[issue-311]]
- [[issue-312]]
- [[issue-313]]
- [[issue-314]]
- [[issue-315]]
