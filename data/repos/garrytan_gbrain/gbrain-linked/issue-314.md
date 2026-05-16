---
title: Add evidence-class trust signaling to intelligence markdown
type: issue
tags:
  - issue
---
# Add evidence-class trust signaling to intelligence markdown

**State**: closed | **Labels**: none
**Author**: 0xSparta | **Comments**: 1

## What to build

Add lightweight evidence-class trust signaling to high-value intelligence markdown surfaces so readers can quickly distinguish between official, mixed, operator-derived, and unresolved claims without replacing existing inline citations.

This slice should improve trust calibration for policy-heavy domains by making evidence class legible in the rendered document while preserving the deterministic-first build behavior and bounded synthesis model already in place.

## Acceptance criteria

- [ ] High-value rendered intelligence sections can display evidence-class labels such as `Official`, `Mixed`, `Operator-derived`, and `Unresolved`
- [ ] Trust labeling complements rather than replaces inline source citations
- [ ] The implementation remains deterministic-first and does not require new freeform LLM-driven rendering to function
- [ ] The labeling system can be enabled or scoped without breaking existing intelligence builds

## Blocked by

- Blocked by #310



---

## Related

- [[issue-310]]
