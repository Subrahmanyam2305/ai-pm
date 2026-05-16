---
title: about the projection matrix
type: issue
tags:
  - issue
---
# about the projection matrix

**State**: closed | **Labels**: none
**Author**: willer94 | **Comments**: 4

Hi, I think there is a small bug about the projection matrix at     
[P[2, 2] = z_sign * zfar / (zfar - znear))](https://github.com/graphdeco-inria/gaussian-splatting/blob/f11001b46c5c73a0a7d553353c898efd68412abe/utils/graphics_utils.py#L69)

It should be P[2, 2] = z_sign *(zfar + znear) / (zfar - znear)).

When zfar is larger enough than zfar, the both computation results can be very close.

Please refer to http://www.songho.ca/opengl/gl_projectionmatrix.html
