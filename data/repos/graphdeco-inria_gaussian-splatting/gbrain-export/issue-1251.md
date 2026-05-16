---
title: Expose splat indices contributing to a pixel
type: issue
tags:
  - issue
---
# Expose splat indices contributing to a pixel

**State**: open | **Labels**: none
**Author**: ali-john | **Comments**: 0

Hi,

I’m working on a project where I need to retrieve the indices of all Gaussians that contribute to a given pixel in the rendered image. For example, for pixel `(10, 10)`, I’d like to obtain a list of all Gaussian indices that affect this pixel.

Ideally, these indices should be consistent with the ordering in GaussianModel, so that I can further process or analyze the contributing Gaussians.

Is there currently a way to achieve this? or any guidance how to implement this?

Thank you!
