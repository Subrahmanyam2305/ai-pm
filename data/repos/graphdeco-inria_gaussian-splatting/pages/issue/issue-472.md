---
title: >-
  sometimes, bug:  RuntimeError: Function _GaussRasterizerFunctionBackward
  returned an invalid gradient at index 3 - got [0, 0, 3] but expected shape
  compatible with [0, 16, 3]
type: issue
slug: issue-472
createdAt: '2023-11-15T23:53:03Z'
number: 472
state: open
labels: []
author: yuedajiong
assignees: []
comments: 5
created_at: '2023-11-15T23:53:03Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/472'
---
# sometimes, bug:  RuntimeError: Function _GaussRasterizerFunctionBackward returned an invalid gradient at index 3 - got [0, 0, 3] but expected shape compatible with [0, 16, 3]

**State**: open | **Labels**: none
**Author**: yuedajiong | **Comments**: 5

error:  
    RuntimeError: Function _GaussRasterizerFunctionBackward returned an invalid gradient at index 3 - got [0, 0, 3] but expected shape compatible with [0, 16, 3]

why?
   while optiomization, in loop:
   >> if max_screen_size:
   >> big_points_vs   OR   big_points_ws, especial big_points_ws 
   >> prune_mask contains all gauss-points:    scaling.max  > 0.1 * extent
   so,  the points reduce to 'zeor',  no data in forward()  but still called in backward() in .cu
