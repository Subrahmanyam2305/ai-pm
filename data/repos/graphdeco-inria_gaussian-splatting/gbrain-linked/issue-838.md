---
title: Non uniform image as background
type: issue
tags:
  - issue
---
# Non uniform image as background

**State**: open | **Labels**: none
**Author**: MatteoMarengo | **Comments**: 4

Hi !

How to optimize the gaussians in the render process whilehaving a non uniform background such as an image ?

I mean should I modify this part in the cuda_rasterizer ?
https://github.com/graphdeco-inria/diff-gaussian-rasterization/blob/59f5f77e3ddbac3ed9db93ec2cfe99ed6c5d121d/cuda_rasterizer/backward.cu#L530-L534

Does anyone has an idea ?

Thank you
