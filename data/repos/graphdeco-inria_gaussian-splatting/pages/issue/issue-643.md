---
title: Bug or feature? culling gaussians with large footprint in viewspace
type: issue
slug: issue-643
createdAt: '2024-01-31T05:32:44Z'
number: 643
state: closed
labels: []
author: hanyanghyhyhy
assignees: []
comments: 1
created_at: '2024-01-31T05:32:44Z'
closed_at: '2024-02-09T21:55:36Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/643'
---
# Bug or feature? culling gaussians with large footprint in viewspace

**State**: closed | **Labels**: none
**Author**: hanyanghyhyhy | **Comments**: 1

one interesting thing I found is that trying to cull gaussians with large footprint in viewspace does not work, since in function `densify_and_split` and `densify_and_clone`, the  `densification_postfix` will be called and thus `max_radii2D` will be set to all zero before the culling precedure.
