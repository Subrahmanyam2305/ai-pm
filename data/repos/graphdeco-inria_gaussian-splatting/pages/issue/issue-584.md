---
title: >-
  Why are the positional gradients computed in the NDC/view space rather than
  camera or world space?
type: issue
slug: issue-584
createdAt: '2023-12-31T10:51:38Z'
number: 584
state: closed
labels: []
author: ChenYutongTHU
assignees: []
comments: 1
created_at: '2023-12-31T10:51:38Z'
closed_at: '2024-02-09T23:17:54Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/584'
---
# Why are the positional gradients computed in the NDC/view space rather than camera or world space?

**State**: closed | **Labels**: none
**Author**: ChenYutongTHU | **Comments**: 1

Hi authors,

I have a question about the computation of positional gradients which are used to decide whether a gaussian needs to be densified.

From the code and paper, I learn that the viewspace positional gradients are the gradients of loss with respect to the GS's 2D means projected in the NDC normalized space. 

https://github.com/graphdeco-inria/diff-gaussian-rasterization/blob/59f5f77e3ddbac3ed9db93ec2cfe99ed6c5d121d/cuda_rasterizer/backward.cu#L545-L546
https://github.com/graphdeco-inria/diff-gaussian-rasterization/blob/59f5f77e3ddbac3ed9db93ec2cfe99ed6c5d121d/cuda_rasterizer/backward.cu#L461-L462

I wonder why you decide when to densify gaussians based on the gradients of the 2D mean positions in _the NDC space_ rather than the 3D mean positions in _the camera or world space_. 

When you have a training image which captures a far-away gaussian, the world-space 3D mean's gradient of the far-away gaussian should be small because perturbing one unit of the GS in the world space doesn't affect the projected image a lot. However, its NDC-space 2D means' gradients can be large due to the perspective transformation. In this case, the current implementation will unnecessarily split or clone the far-away gaussian, which may not improve the rendering the training image.  

Could you please provide some explanations? Great thanks!




