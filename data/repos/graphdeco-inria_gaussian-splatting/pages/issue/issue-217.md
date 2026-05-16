---
title: operations on small Gaussians
type: issue
slug: issue-217
createdAt: '2023-09-20T07:06:12Z'
number: 217
state: closed
labels: []
author: ian19981210
assignees: []
comments: 3
created_at: '2023-09-20T07:06:12Z'
closed_at: '2023-09-22T01:55:51Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/217'
---
# operations on small Gaussians

**State**: closed | **Labels**: none
**Author**: ian19981210 | **Comments**: 3

In paper you said that
"For small Gaussians that are in under-reconstructed regions, we need to cover the new geometry that must be created. For this, it is preferable to clone the Gaussians, by simply creating a copy of the same size, and **moving it in the direction of the positional gradient**"
but function `densify_and_clone(self, grads, grad_threshold, scene_extent)` in gaussian_model.py only do **copy** not **move** .i want to know where is the implementation of **moving it in the direction of the positional gradient**
