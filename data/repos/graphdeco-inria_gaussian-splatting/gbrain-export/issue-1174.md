---
title: How to input stereo camera parameters
type: issue
tags:
  - issue
---
# How to input stereo camera parameters

**State**: open | **Labels**: none
**Author**: zhuchi1121 | **Comments**: 0

I have two sets of images. One set can be sparsely reconstructed using COLMAP, while the other set fails due to insufficient feature points caused by camera characteristics. I plan to use the COLMAP output of the first set as input for 3D Gaussian Splatting .

Additionally, I know the intrinsic and relative extrinsic parameters of both cameras. My question is, if I modify the COLMAP output of the first camera to match the intrinsic and extrinsic parameters of the second camera, can I use this as input for 3DGS for the second camera?

I modified the `cameras.bin` and` images.bin` files, but the results seem to be quite poor.
