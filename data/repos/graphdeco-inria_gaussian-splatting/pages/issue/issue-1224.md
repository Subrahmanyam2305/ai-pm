---
title: antialiasing should use h_var=0.1
type: issue
slug: issue-1224
createdAt: '2025-05-12T15:54:27Z'
number: 1224
state: open
labels: []
author: f-dy
assignees: []
comments: 0
created_at: '2025-05-12T15:54:27Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1224'
---
# antialiasing should use h_var=0.1

**State**: open | **Labels**: none
**Author**: f-dy | **Comments**: 0

Antialiasing was introduced in https://github.com/graphdeco-inria/gaussian-splatting/commit/b4332aae6a77ce57f8834489b1f625a8f5f05c7b and is supposed to use the same filter as [Mip Splatting](https://niujinshuchong.github.io/mip-splatting/). This was also mentionned before the publication of mip-splatting [here](https://github.com/graphdeco-inria/gaussian-splatting/issues/294#issuecomment-1772688093).

However, mip-splatting doesn't use the same variance for the point-spread function as 3DGS:
- 3DGS uses a variance of 0.3, which corresponds to blurring with a Gaussian that has a standard deviation of sigma=sqrt(0.3)=0.54
- mip-splatting uses a variance of 0.1, which corresponds to sigma=sqrt(0.1)=0.32.

The full justification for those values are given here, and I think it makes sense: https://github.com/autonomousvision/mip-splatting/issues/18#issuecomment-1929388931

The current 3DGS code with antialiasing [uses h_var=0.3](https://github.com/graphdeco-inria/diff-gaussian-rasterization/blob/9c5c2028f6fbee2be239bc4c9421ff894fe4fbe0/cuda_rasterizer/forward.cu#L215), and won't produce assets that will be compatible with mip-splatting.

Should h_var be an option, or should it be set to 0.1 when antialiasing is on?

