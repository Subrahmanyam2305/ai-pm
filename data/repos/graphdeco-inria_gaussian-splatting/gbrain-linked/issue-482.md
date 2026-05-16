---
title: Using custom number of points
type: issue
tags:
  - issue
---
# Using custom number of points

**State**: open | **Labels**: none
**Author**: samiragarwala | **Comments**: 15

Hi! I was trying to initialise a custom number of points in the blender dataset reader but found runtime issues on doing the same. In particular, I am seeing issues such as `RuntimeError: Function _RasterizeGaussiansBackward returned an invalid gradient at index 2 - got [0, 0, 3] but expected shape compatible with [0, 16, 3]` when using more than 1 point and ` RuntimeError: Sizes of tensors must match except in dimension 1. Expected size 1 but got size 15 for tensor number 1 in the list.` when using a single point during initialisation. I would appreciate any insight about these issues. Thank you!
