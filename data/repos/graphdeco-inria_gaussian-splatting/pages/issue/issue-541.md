---
title: 'not issue, info to GS-er:  how to reconstruct ''clean'' object without ''float''.'
type: issue
slug: issue-541
createdAt: '2023-12-11T15:14:03Z'
number: 541
state: closed
labels: []
author: yuedajiong
assignees: []
comments: 5
created_at: '2023-12-11T15:14:03Z'
closed_at: '2024-02-09T23:40:03Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/541'
---
# not issue, info to GS-er:  how to reconstruct 'clean' object without 'float'.

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 5

1.  segment 2D image to generate focus-object and background-mask.
2.  make the best of the ‘background’ parameter in GS.
--- it is ok. ---
[ 3.  I am trying other way(s), still on the way:  use the mask in optimization and cuda-render.  (don't  generate gauss-point(s) and render the pixels for bg-mask pixels.) ] 


very CLEAN for me now:

[ply_029900_o.zip](https://github.com/graphdeco-inria/gaussian-splatting/files/13637324/ply_029900_o.zip)

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/52232153/b6352803-8a06-4483-9f02-516abf8c127b)


你就说，beautiful 不 beautiful？

