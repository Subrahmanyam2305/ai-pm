---
title: About the J matrix and projection matrix
type: issue
tags:
  - issue
---
# About the J matrix and projection matrix

**State**: closed | **Labels**: none
**Author**: yyyykf | **Comments**: 0

In my understanding, the J matrix is the affine approximation of projection matrix.
The projection matrix in the code (graphics_utils.py, getProjectionMatrix) is 
![e238a734a9ffb2c1e1c6fc01c138dcc](https://github.com/graphdeco-inria/gaussian-splatting/assets/38534042/ddf37bbf-ffd0-4032-a50d-f7227c07a5ea)
and the J matrix in forward.cu(computeCov2D) is 
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/38534042/eb5ad93c-231e-4d93-a001-39897ebd485c)
How are they related?
