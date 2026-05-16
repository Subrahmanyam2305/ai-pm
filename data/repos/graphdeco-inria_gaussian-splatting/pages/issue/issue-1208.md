---
title: Gamma vs linear training
type: issue
slug: issue-1208
createdAt: '2025-04-16T10:19:29Z'
number: 1208
state: open
labels: []
author: slimbuck
assignees: []
comments: 0
created_at: '2025-04-16T10:19:29Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1208'
---
# Gamma vs linear training

**State**: open | **Labels**: none
**Author**: slimbuck | **Comments**: 0

Hello,

Is there a reason training is done in gamma/srgb space and not linear space?

Few observations:
- since blending is usually performed on linear space colors, I would expect more accurate/consistent training results using linear-space colors.
- trainer outputs float32 data, so quantizing isn't an issue.
- linear space spherical harmonics would allow us to offer more accurate color adjustments (see [here](https://github.com/playcanvas/supersplat/pull/469))
- dropping bands of spherical harmonics after the fact would presumably be more consistent too.

Thanks!


