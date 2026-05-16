---
title: Rasterization - radii meaning
type: issue
tags:
  - issue
---
# Rasterization - radii meaning

**State**: closed | **Labels**: none
**Author**: robofar | **Comments**: 1

Hello. I have one question related to `radii`. These represent radius for each Gaussian. So, if Gaussians are non-isotropic, so this `radii` is some approximation right? And can you tell me, what unit does value in tensor `radii` is (I see they are integers)? Is it value in pixel or meters or else? And for Gaussians that are not visible from viewpoint, returned value for `radii` is 0?
