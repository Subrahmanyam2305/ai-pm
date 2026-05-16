---
title: >-
  can we continue to optimze the gauss-points optimization process?  use
  mask/weight to repalce add/remove, because if the tensor all in GPU memory,
  the time is fixed.
type: issue
tags:
  - issue
---
# can we continue to optimze the gauss-points optimization process?  use mask/weight to repalce add/remove, because if the tensor all in GPU memory, the time is fixed.

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 1

high freq  tensor create/destroy for add/remove, maybe is not a good way.
just my personal viewpoint. 
we can optimize it by some engenering tricks. 
