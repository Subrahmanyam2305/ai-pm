---
title: Question about `reset_opacity()`
type: issue
tags:
  - issue
---
# Question about `reset_opacity()`

**State**: closed | **Labels**: none
**Author**: KosukeFukazawa | **Comments**: 4

Hi, I couldn't find any of explanation of `reset_opacity()` in the paper.
In this repositry, the function appears to be called during optimization to force an opacity greater than 0.01 to 0.01.
https://github.com/graphdeco-inria/gaussian-splatting/blob/2eee0e26d2d5fd00ec462df47752223952f6bf4e/train.py#L123
https://github.com/graphdeco-inria/gaussian-splatting/blob/2eee0e26d2d5fd00ec462df47752223952f6bf4e/scene/gaussian_model.py#L210
What effect does this function have in optimization?
