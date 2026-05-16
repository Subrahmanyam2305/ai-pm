---
title: Transform Matrix from World Space ( Sparse Cloud ) to Splats space.
type: issue
tags:
  - issue
---
# Transform Matrix from World Space ( Sparse Cloud ) to Splats space.

**State**: open | **Labels**: none
**Author**: oneStopAiNz | **Comments**: 0

I am trying to feed the process with custom Camera positions for two use cases: 
1 . Build a custom dataset without using COLMAP, since I have a higher accuracy solve. 
2. "Load Path" accepts .out Bundle file, which I am trying to use for a custom camera animation. 

In both use cases, It seems there are transforms applied when the cameras are loaded in training and when the "load path" parses the bundle file. I have the sparse cloud visually accessible to me in Maya, but when I look at the result in SIBL viewer there is some sort of offset and maybe a scale factor. ( In efforts of normalization of the 3D space? )

Would you kindly spell out those transforms? That would be really beneficial !!
Thank you very much for the elegant implementation of a very clever idea. 
