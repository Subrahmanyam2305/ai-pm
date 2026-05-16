---
title: what is the better viewer?
type: issue
slug: issue-340
createdAt: '2023-10-19T02:27:28Z'
number: 340
state: closed
labels: []
author: yuedajiong
assignees: []
comments: 3
created_at: '2023-10-19T02:27:28Z'
closed_at: '2023-10-21T14:45:04Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/340'
---
# what is the better viewer?

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 3

1. algorithm output and viewer input:  the final result of this algorithm is .ply   (from a small 'input.ply' splat to a bigger output 'point_cloud.ply')
2. view methods:   
    a)modified SIBR, windows-ONLY, CUDA needed !!!
    b)a special gauss-splat branch in NerfStudio
    x)can not directly view by common .ply tool.    (right?)
3. what is the better viewer?
    a) is the max-iteration best? maybe not.
    b) if my understanding to 2.x is right, can we export training PC to a public .ply that can be loaded by common .ply tool，and without information loss.

anyway，continue to learn， rewrite a simpler version.
    
