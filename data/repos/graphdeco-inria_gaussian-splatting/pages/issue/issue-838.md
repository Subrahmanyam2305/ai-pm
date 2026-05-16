---
title: Non uniform image as background
type: issue
slug: issue-838
createdAt: '2024-06-05T10:25:50Z'
number: 838
state: open
labels: []
author: MatteoMarengo
assignees: []
comments: 4
created_at: '2024-06-05T10:25:50Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/838'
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
