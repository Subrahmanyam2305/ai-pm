---
title: >-
  How to use render.py to generate a set of rendered images in provided path by
  myself?
type: issue
slug: issue-479
createdAt: '2023-11-18T01:27:50Z'
number: 479
state: open
labels: []
author: ThePassedWind
assignees: []
comments: 11
created_at: '2023-11-18T01:27:50Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/479'
---
# How to use render.py to generate a set of rendered images in provided path by myself?

**State**: open | **Labels**: none
**Author**: ThePassedWind | **Comments**: 11

I have found that images.bin and cameras.bin (COLMAP type) are extrinsics and intrinsics of cameras respectively.
And we can use `read_extrinsics_binary` and `read_intrinsics_binary` to read them.
By default, cameras.bin(intrinsics) is a dict just like:
```python
id:  1
model:  PINHOLE
width:  1912
height:  1075
params:  [ 994.91473032 1035.45535543  956.          537.5       ]
```
By default, images.bin(intrinsics) is a list whose dict quantity is as same as the quantity of input images, a dict just like:
```python
id:  1
qvec:  [ 9.87182098e-01  4.67789801e-04 -1.59166096e-01 -1.17234620e-02]
tvec:  [ 0.71418639 -0.12678332  2.64190678]
camera_id:  1
name:  frame_0.png
xys:  [[1.00696456e+03 4.94545990e-02]
 [1.02521076e+03 3.03924482e-01]
 [1.14496957e+03 6.49794588e-01]
 ...
 [7.69126962e+02 5.17357767e+02]
 [1.19740032e+03 2.12154789e+02]
 [1.36614270e+03 6.43028234e+02]]
# xys.shape: (8807, 2)
point3D_ids:  [-1 -1 -1 ... -1 -1 -1]
# len(point3D_ids): 8807
#
```
If I provide a specific path by myself, I have to change `images.bin`. But I don't know how to edit `xys` and `point3D_ids` when the viewpoint is not in the viewpoints of my input images.
