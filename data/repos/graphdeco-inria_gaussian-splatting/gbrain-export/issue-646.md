---
title: Train with a batch size
type: issue
tags:
  - issue
---
# Train with a batch size

**State**: closed | **Labels**: none
**Author**: LoickCh | **Comments**: 2

Hey,

If I've understood the code and the method correctly, the images are processed one by one and the Gaussian optimisations are processed iteratively. Is it conceptually possible to perform gaussian splatting with a batch of images and gaussians?
If so, would a lot of code have to be changed?

I imagine that the merging/splitting part of the gaussians has to be synchronised between GPUs, but are there any other constraints?

Thank you in advance
