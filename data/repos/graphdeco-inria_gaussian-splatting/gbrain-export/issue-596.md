---
title: Backward gradient formulation mistake?
type: issue
tags:
  - issue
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
