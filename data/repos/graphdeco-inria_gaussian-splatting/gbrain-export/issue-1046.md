---
title: Problematic `clamp`
type: issue
tags:
  - issue
---
# Problematic `clamp`

**State**: open | **Labels**: none
**Author**: kevintsq | **Comments**: 1

https://github.com/graphdeco-inria/gaussian-splatting/blob/54c035f7834b564019656c3e3fcc3646292f727d/gaussian_renderer/__init__.py#L119

When the GS module is attached to other modules, this `clamp` can cause the system to fail to learn.

p.s. There are also unnecessary `clamp`s in the code that may affect performance.
