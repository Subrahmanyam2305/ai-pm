---
title: Questions on backward.cu
type: issue
tags:
  - issue
---
# Questions on backward.cu

**State**: closed | **Labels**: none
**Author**: AmeYatoro | **Comments**: 1

I've noticed that backward.cu implemented the computation of gradients, while it is not used in class GaussianRasterizer, does this mean it is actually useless and the backprop of 3DGS depends completely on pytorch autograd system as loss.backward()?
