---
title: 'GFPGAN memory usage, no GPU mem clears in between -n param'
type: issue
tags:
  - issue
---
# GFPGAN memory usage, no GPU mem clears in between -n param

**State**: open | **Labels**: none
**Author**: smoke2007 | **Comments**: 0

I read about GFPGAN needing more GPU memory, however I always manage to get it working with 1 generation for example for img2img, it produces a double resolution correctly, however if I used -n2 or anything higher, the next generation fails due to a Out of memory error. Is it possible to clear the memory between generations as for example the 3060 ti seems to be able to always execute it correctly for only 1 image but not in batch?

Thank you, awesome project with insanely fast developments !!
