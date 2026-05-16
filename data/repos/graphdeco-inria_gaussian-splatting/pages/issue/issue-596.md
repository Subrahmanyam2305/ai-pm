---
title: Backward gradient formulation mistake?
type: issue
slug: issue-596
createdAt: '2024-01-05T07:22:12Z'
number: 596
state: closed
labels: []
author: liquorleaf
assignees: []
comments: 6
created_at: '2024-01-05T07:22:12Z'
closed_at: '2024-02-06T13:00:33Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/596'
---
# Backward gradient formulation mistake?

**State**: closed | **Labels**: none
**Author**: liquorleaf | **Comments**: 6

In https://github.com/graphdeco-inria/diff-gaussian-rasterization/blob/main/cuda_rasterizer/backward.cu, line 550,
Update gradients w.r.t. 2D covariance (2x2 matrix, symmetric)
```c++
atomicAdd(&dL_dconic2D[global_id].y, -0.5f * gdx * d.y * dL_dG);
``` 
I draw that the second item of the conic matrx should have a twice coefficient. Why this is not
```c++
atomicAdd(&dL_dconic2D[global_id].y, -gdx * d.y * dL_dG);
``` 
?
