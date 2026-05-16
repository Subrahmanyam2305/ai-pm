---
title: Segmentation fault (core dumped)
type: issue
slug: issue-501
createdAt: '2023-11-28T12:40:48Z'
number: 501
state: closed
labels: []
author: weihaosky
assignees: []
comments: 5
created_at: '2023-11-28T12:40:48Z'
closed_at: '2024-02-09T23:55:40Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/501'
---
# Segmentation fault (core dumped)

**State**: closed | **Labels**: none
**Author**: weihaosky | **Comments**: 5

Hi, the Network Viewer works well with `./<SIBR install dir>/bin/SIBR_remoteGaussian_app`.
However, when I use the Real-Time Viewer with `./<SIBR install dir>/bin/SIBR_gaussianViewer_app -m <path to trained model>`, the segmentation fault error occurs, as
```
[SIBR] --  INFOS  --:   Initialization of GLFW
[SIBR] --  INFOS  --:   OpenGL Version: 4.6.0 NVIDIA 525.147.05[major: 4, minor: 6]
Number of input Images to read: 185
Number of Cameras set up: 185
[SIBR] --  INFOS  --:   Error: can't load mesh '/home/weihao/disk16/datasets/mip360_v2/garden/sparse/0/points3d.txt.
[SIBR] --  INFOS  --:   Error: can't load mesh '/home/weihao/disk16/datasets/mip360_v2/garden/sparse/0/points3d.ply.
[SIBR] --  INFOS  --:   Error: can't load mesh '/home/weihao/disk16/datasets/mip360_v2/garden/sparse/0/points3d.obj.
LOADSFM: Try to open /home/weihao/disk16/datasets/mip360_v2/garden/sparse/0/points3D.bin
Num 3D pts 138766
[SIBR] --  INFOS  --:   SfM Mesh '/home/weihao/disk16/datasets/mip360_v2/garden/sparse/0/points3d.txt successfully loaded.  (138766) vertices detected. Init GL ...
[SIBR] --  INFOS  --:   Init GL mesh complete 
Segmentation fault (core dumped)
```

Anyone could help me? Many thanks!
