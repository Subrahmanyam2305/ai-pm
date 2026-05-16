---
title: Gradient error in backpropagation
type: issue
slug: issue-551
createdAt: '2023-12-14T11:07:49Z'
number: 551
state: closed
labels: []
author: AuroraRyan0301
assignees: []
comments: 4
created_at: '2023-12-14T11:07:49Z'
closed_at: '2024-01-23T19:38:32Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/551'
---
# Gradient error in backpropagation

**State**: closed | **Labels**: none
**Author**: AuroraRyan0301 | **Comments**: 4

https://github.com/graphdeco-inria/diff-gaussian-rasterization/blob/59f5f77e3ddbac3ed9db93ec2cfe99ed6c5d121d/cuda_rasterizer/backward.cu#L550
It seems that coeffcient here should be -1 instead of -0.5 from chain rule.
![compute_gaussian_derivative](https://github.com/graphdeco-inria/gaussian-splatting/assets/138105825/e9cd40c1-7ab1-4136-a58c-4698ad3d21a0)

