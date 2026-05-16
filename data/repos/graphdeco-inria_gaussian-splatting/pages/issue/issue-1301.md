---
title: >-
  Implementation of `densify_and_clone()` differs from what is mentioned in the
  paper.
type: issue
slug: issue-1301
createdAt: '2025-12-23T09:28:30Z'
number: 1301
state: open
labels: []
author: pgarun
assignees: []
comments: 0
created_at: '2025-12-23T09:28:30Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1301'
---
# Implementation of `densify_and_clone()` differs from what is mentioned in the paper.

**State**: open | **Labels**: none
**Author**: pgarun | **Comments**: 0

In **Section 5.2 - Adaptive Control of Gaussians**, it is mentioned, "_For small Gaussians that are in under-reconstructed regions, we need to cover the new geometry that must be created. For this, it is preferable to clone the Gaussians, by simply creating a copy of the same size, and moving it in the direction of the positional gradient._"

The implementation however, does not move the cloned Gaussians in the direction of their positional gradient. Is there a specific reason for this change in the implementation?
