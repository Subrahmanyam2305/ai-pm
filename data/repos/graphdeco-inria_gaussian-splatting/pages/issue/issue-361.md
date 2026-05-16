---
title: >-
  can we continue to optimze the gauss-points optimization process?  use
  mask/weight to repalce add/remove, because if the tensor all in GPU memory,
  the time is fixed.
type: issue
slug: issue-361
createdAt: '2023-10-21T13:00:16Z'
number: 361
state: closed
labels: []
author: yuedajiong
assignees: []
comments: 1
created_at: '2023-10-21T13:00:16Z'
closed_at: '2023-10-21T14:43:18Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/361'
---
# can we continue to optimze the gauss-points optimization process?  use mask/weight to repalce add/remove, because if the tensor all in GPU memory, the time is fixed.

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 1

high freq  tensor create/destroy for add/remove, maybe is not a good way.
just my personal viewpoint. 
we can optimize it by some engenering tricks. 
