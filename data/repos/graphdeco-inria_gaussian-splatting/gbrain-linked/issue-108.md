---
title: OOM with only 14k points
type: issue
tags:
  - issue
---
# OOM with only 14k points

**State**: closed | **Labels**: none
**Author**: rohitrango | **Comments**: 11

I'm initializing a point cloud of around 14k points. I'm not sure why but the kernel tries to allocate 87000GB of memory. I'm suspecting something is wrong with the projective transform, but I used the `getProjectionMatrix` function.

What could be going wrong? I can share the dump if needed.
