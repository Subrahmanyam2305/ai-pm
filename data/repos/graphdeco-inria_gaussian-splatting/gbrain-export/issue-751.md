---
title: Training Result Produces White Blobs
type: issue
tags:
  - issue
---
# Training Result Produces White Blobs

**State**: closed | **Labels**: none
**Author**: Aseeef | **Comments**: 4

Colmap initialization appears to be correct. This is the input.ply file visualized:
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/74121396/6878ba0c-f65a-41d6-a6f2-11593dd4b71c)

However, post-training, the results look like this:
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/74121396/98bd7e4b-ecac-4e12-b56f-01cc5b64d7dd)

I'm training on an A40 using the gerrald hall dataset from Colmap (https://colmap.github.io/datasets.html).

I got no complication, installation or training error to indicate any issues.
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/74121396/1eea6a71-abcf-4956-bc21-bb0542e722c8)

What might be causing this?
