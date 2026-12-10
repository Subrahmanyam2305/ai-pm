---
title: Why `make_beta_schedule` does not return linear schedule?
type: issue
tags:
  - issue
---
# Why `make_beta_schedule` does not return linear schedule?

**State**: open | **Labels**: none
**Author**: yutoe05 | **Comments**: 4

It seems that the beta schedule returned by `make_beta_schedule("linear",...)`  is not linear but quadratic. Instead, the returned beta is linear when `schedule == "sqrt_linear"`. Why is it implemented in this way?

https://github.com/CompVis/stable-diffusion/blob/69ae4b35e0a0f6ee1af8bb9a5d0016ccb27e36dc/ldm/modules/diffusionmodules/util.py#L21-L43
