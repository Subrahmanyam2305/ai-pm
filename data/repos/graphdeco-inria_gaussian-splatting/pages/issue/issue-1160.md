---
title: paritial derivative of L with respect to mean2D in backward.cu
type: issue
slug: issue-1160
createdAt: '2025-02-11T16:45:13Z'
number: 1160
state: open
labels: []
author: Xusj0w0
assignees: []
comments: 1
created_at: '2025-02-11T16:45:13Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1160'
---
# paritial derivative of L with respect to mean2D in backward.cu

**State**: open | **Labels**: none
**Author**: Xusj0w0 | **Comments**: 1

I would like to ask about the computation of the partial derivative of the loss function `L` with respect to `mean2D` in [`backward.cu`](https://github.com/graphdeco-inria/diff-gaussian-rasterization/blob/main/cuda_rasterizer/backward.cu#L545). There is an additional factor of `0.5W`(`ddelx_dx`)in the computation.
```
atomicAdd(&dL_dmean2D[global_id].x, dL_dG * dG_ddelx * ddelx_dx);
atomicAdd(&dL_dmean2D[global_id].y, dL_dG * dG_ddely * ddely_dy);
```
I assume that if the quadratic form of the ellipse were computed in the NDC coordinate system, then multiplying by `0.5W` would be reasonable. However, the computation above is performed in pixel coordinates, which confuses me.
