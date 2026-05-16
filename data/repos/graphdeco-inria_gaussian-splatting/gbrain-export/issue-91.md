---
title: Some rendering optimization ideas
type: issue
tags:
  - issue
---
# Some rendering optimization ideas

**State**: closed | **Labels**: none
**Author**: dedoubleyou1 | **Comments**: 3

I've been briefly reading through the code and I had some thoughts on potential optimizations when rendering the final scenes. If you chunk ahead of time, into something like a sparse octree, it seems like you could significantly cull the number of splats you have to check every frame. In addition, this potentially opens up another optimization, you can add a gaussian LOD system. Once you have created all your gaussian splats and organized them into your sparse octree, then at each level you simplify all sub-gaussian into a single representative gaussian, creating a meta-gaussian splat. Then when you are rendering, you can drastically reduce the number of gaussians you need to render by checking the size of the node in screen space before deciding whether to go down a level. This also opens up a clean way to make quality/performance tradeoffs at runtime, allowing you to support realtime rendering wider array of devices, and potentially sets you up for streaming data into memory.
