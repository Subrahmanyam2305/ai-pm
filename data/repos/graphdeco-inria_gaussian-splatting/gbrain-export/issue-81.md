---
title: CUDA error in backward.
type: issue
tags:
  - issue
---
# CUDA error in backward.

**State**: open | **Labels**: none
**Author**: HatsuneMiku888 | **Comments**: 14

Hi, 
I experienced `RuntimeError: an illegal memory access was encountered` when I train 3d gaussian on the T&T dataset. It seems to happen in backpropagation. [Here](https://drive.google.com/file/d/1BN_M84afO6SWgqTa4vbd3QiqGeLzsI9k/view?usp=sharing) is the input of the backward function. 

And the error disappeared when I commented out https://github.com/graphdeco-inria/diff-gaussian-rasterization/blob/main/cuda_rasterizer/backward.cu#L503. I have no idea about why this line would cause illegal memory access.
