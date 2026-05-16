---
title: About the J matrix and projection matrix
type: issue
slug: issue-870
createdAt: '2024-07-01T15:23:15Z'
number: 870
state: closed
labels: []
author: yyyykf
assignees: []
comments: 0
created_at: '2024-07-01T15:23:15Z'
closed_at: '2024-07-03T05:29:47Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/870'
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
