---
title: Gradient error in backpropagation
type: issue
tags:
  - issue
---
# Gradient error in backpropagation

**State**: closed | **Labels**: none
**Author**: AuroraRyan0301 | **Comments**: 4

https://github.com/graphdeco-inria/diff-gaussian-rasterization/blob/59f5f77e3ddbac3ed9db93ec2cfe99ed6c5d121d/cuda_rasterizer/backward.cu#L550
It seems that coeffcient here should be -1 instead of -0.5 from chain rule.
![compute_gaussian_derivative](https://github.com/graphdeco-inria/gaussian-splatting/assets/138105825/e9cd40c1-7ab1-4136-a58c-4698ad3d21a0)

