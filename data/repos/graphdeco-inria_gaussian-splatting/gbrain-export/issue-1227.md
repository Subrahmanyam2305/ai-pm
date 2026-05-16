---
title: Potential Gradient Indexing Error in `computeCov2DCUDA` (backward.cu)
type: issue
tags:
  - issue
---
# Potential Gradient Indexing Error in `computeCov2DCUDA` (backward.cu)

**State**: open | **Labels**: none
**Author**: zhangtiantians | **Comments**: 0

In `diff-gaussian-rasterization/cuda_rasterizer/backward.cu::computeCov2DCUDA()`, the gradient of the conic matrix (`dL_dconic`) is incorrectly initialized by accessing `float3 dL_dconic = { dL_dconics[4 * idx], dL_dconics[4 * idx + 1], dL_dconics[4 * idx + 3] };` (line 172). 

I think only conic gradients `a, b, c` should be used, excluding opacity. And it corresponding to:
 `float3 dL_dconic = { dL_dconics[4 * idx], dL_dconics[4 * idx + 1], dL_dconics[4 * idx + 2] };`  

Is this the right way to change it? Or is my understanding wrong? Please let me know promptly.
