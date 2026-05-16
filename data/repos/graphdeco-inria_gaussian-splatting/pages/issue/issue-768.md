---
title: Rasterization - radii meaning
type: issue
slug: issue-768
createdAt: '2024-04-21T14:04:13Z'
number: 768
state: closed
labels: []
author: robofar
assignees: []
comments: 1
created_at: '2024-04-21T14:04:13Z'
closed_at: '2024-05-01T20:43:24Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/768'
---
# Rasterization - radii meaning

**State**: closed | **Labels**: none
**Author**: robofar | **Comments**: 1

Hello. I have one question related to `radii`. These represent radius for each Gaussian. So, if Gaussians are non-isotropic, so this `radii` is some approximation right? And can you tell me, what unit does value in tensor `radii` is (I see they are integers)? Is it value in pixel or meters or else? And for Gaussians that are not visible from viewpoint, returned value for `radii` is 0?
