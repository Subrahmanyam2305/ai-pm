---
title: Question about in_frustum function
type: issue
slug: issue-916
createdAt: '2024-08-01T04:07:26Z'
number: 916
state: closed
labels: []
author: guwinston
assignees: []
comments: 3
created_at: '2024-08-01T04:07:26Z'
closed_at: '2025-01-18T05:54:33Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/916'
---
# Question about in_frustum function

**State**: closed | **Labels**: none
**Author**: guwinston | **Comments**: 3

In the [`in_frustum`](https://github.com/graphdeco-inria/diff-gaussian-rasterization/blob/59f5f77e3ddbac3ed9db93ec2cfe99ed6c5d121d/cuda_rasterizer/auxiliary.h#L139) function, only `p_view.z` is used for culling. Why not use `p_hom` in the NDC space for culling? From the commented code, it seems that the clipping range is not `[-1, 1]`, but rather `[-1.3, 1.3]`. Is this to account for larger 3D Gaussians, where clipping by their center point may place the center outside the frustum while parts of the ellipsoid remain inside?
