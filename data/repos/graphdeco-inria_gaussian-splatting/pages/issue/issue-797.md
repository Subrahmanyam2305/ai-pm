---
title: Questions on backward.cu
type: issue
slug: issue-797
createdAt: '2024-05-09T03:05:36Z'
number: 797
state: closed
labels: []
author: AmeYatoro
assignees: []
comments: 1
created_at: '2024-05-09T03:05:36Z'
closed_at: '2024-05-09T07:50:01Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/797'
---
# Questions on backward.cu

**State**: closed | **Labels**: none
**Author**: AmeYatoro | **Comments**: 1

I've noticed that backward.cu implemented the computation of gradients, while it is not used in class GaussianRasterizer, does this mean it is actually useless and the backprop of 3DGS depends completely on pytorch autograd system as loss.backward()?
