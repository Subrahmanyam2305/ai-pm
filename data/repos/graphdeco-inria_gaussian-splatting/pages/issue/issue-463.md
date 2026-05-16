---
title: >-
  from GS to GS++,  FROM relative-free-Gaussian-points forming a cloud for
  2D-visual-realistic TO regular-flat-Gaussian-points
  point-center-surface-approximation for 3D-physical-precise
type: issue
slug: issue-463
createdAt: '2023-11-12T03:16:19Z'
number: 463
state: closed
labels: []
author: yuedajiong
assignees: []
comments: 3
created_at: '2023-11-12T03:16:19Z'
closed_at: '2024-02-10T00:11:30Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/463'
---
# from GS to GS++,  FROM relative-free-Gaussian-points forming a cloud for 2D-visual-realistic TO regular-flat-Gaussian-points point-center-surface-approximation for 3D-physical-precise

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 3

I added some logics, compute the normals-like data, 1) to regular the GS points to flater, 2) force the points close to 'local implicit surface'.

tested on a flat-grid.

initilized:  (xyz-only here)
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/52232153/85a3f659-e379-4061-bf27-bc77a388ec4d)

optimized:  (xyz-only here)
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/52232153/1ef8232d-a40d-452d-a7d4-d4ebf04bf144)



