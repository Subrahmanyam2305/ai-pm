---
title: What is the meaning of `add_densification_stats `?
type: issue
slug: issue-582
createdAt: '2023-12-29T06:39:00Z'
number: 582
state: closed
labels: []
author: elenacliu
assignees: []
comments: 3
created_at: '2023-12-29T06:39:00Z'
closed_at: '2024-02-09T23:19:36Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/582'
---
# What is the meaning of `add_densification_stats `?

**State**: closed | **Labels**: none
**Author**: elenacliu | **Comments**: 3

https://github.com/graphdeco-inria/gaussian-splatting/blob/2eee0e26d2d5fd00ec462df47752223952f6bf4e/scene/gaussian_model.py#L405-L407

A little confused about the `xyz_gradient_accum` and `viewspace_point_tensor` variable. What's the meaning of `xyz_gradient_accum`? And I think `xyz` is in world space, but viewspace_point is in 2D screen space, so what's the relation of the two?
