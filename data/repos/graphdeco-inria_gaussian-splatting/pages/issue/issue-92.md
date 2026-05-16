---
title: Batch rendering using gaussian rasterizer
type: issue
slug: issue-92
createdAt: '2023-08-15T05:30:23Z'
number: 92
state: closed
labels: []
author: AlleUndKalle
assignees: []
comments: 6
created_at: '2023-08-15T05:30:23Z'
closed_at: '2023-08-24T21:37:19Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/92'
---
# Batch rendering using gaussian rasterizer

**State**: closed | **Labels**: none
**Author**: AlleUndKalle | **Comments**: 6

Hi,

Thanks for open-sourcing this awesome work! I noticed that the differentiable rasterizer only supports single image rendering at a time. I wonder would it be possible to perform batch rendering assuming we have same number of gaussians with different properties for each frame? If not, what would be the required changes to be made? I am willing to work on it if you can give some pointers on how to do that.
