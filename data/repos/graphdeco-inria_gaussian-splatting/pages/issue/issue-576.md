---
title: >-
  Shourd the matrix "transformPoint4x4" transform from viewing (camera) space to
  the clipping space?
type: issue
slug: issue-576
createdAt: '2023-12-25T22:53:24Z'
number: 576
state: closed
labels: []
author: Dehaoq
assignees: []
comments: 9
created_at: '2023-12-25T22:53:24Z'
closed_at: '2023-12-26T20:23:13Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/576'
---
# Shourd the matrix "transformPoint4x4" transform from viewing (camera) space to the clipping space?

**State**: closed | **Labels**: none
**Author**: Dehaoq | **Comments**: 9

Hello,

I was checking the Cuda code part. But some space transformation confused me.
Based on the function getProjectionMatrix(znear, zfar, fovX, fovY) from graphics_utils.py, the input projection matrix for "transformPoint4x4" should be a perspective projection matrix. It means that "transformPoint4x4" will transform a point in camera space to clipping space.
However, in your code (forward.cu, and function bool in_frustum), it seems that you directly transform the world space point through "transformPoint4x4". May I kindly know the reason for that? (example code is bleow)

float3 p_orig = { orig_points[3 * idx], orig_points[3 * idx + 1], orig_points[3 * idx + 2] };
float4 p_hom = transformPoint4x4(p_orig, projmatrix);

By the way, for "transformPoint4x3" , it transforms the point from world space to camera space, which follows my assumption. (example code is below.)
p_view = transformPoint4x3(p_orig, viewmatrix);

