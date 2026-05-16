---
title: Anyway to check the backward implementation of the gaussian rendering?
type: issue
tags:
  - issue
---
# Anyway to check the backward implementation of the gaussian rendering?

**State**: open | **Labels**: none
**Author**: sta105 | **Comments**: 2

Hello,

I am trying to improve the gaussian rendering code. However, when I use the torch.autograd.gradcheck to verify the correctness of the gradient computed by the cuda code, all the analytical gradients are so different from the numerical gradients (the same issue also occurs in the original implementation of diff_gaussian_rasterization). Is it any way to check if the backward part of the gaussian rendering is correct? Any ideas are appreciated.
