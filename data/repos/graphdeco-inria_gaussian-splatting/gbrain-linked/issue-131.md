---
title: How to contribute to SIBR_viewers?
type: issue
tags:
  - issue
---
# How to contribute to SIBR_viewers?

**State**: open | **Labels**: none
**Author**: JayFoxRox | **Comments**: 2

Hi, I have a couple of changes for https://gitlab.inria.fr/sibr/sibr_core/-/tree/develop, but I'm not able to register and would also prefer to work on GitHub.

Could that repository be moved here or could someone invite me to that server?
Is there another way to contribute?

Specifically I have these changes mostly finished (only needing more testing, cleanup and review):

- macOS support for the non-CUDA debug renderers
- Lowering OpenGL requirements from 4.5 to 4.2ish although it might even work with OpenGL 3.x
    - I did this by implementing some "emulation" in shaders.cpp and doing minimal changes
- Port to ffmpeg 6.x
- Port to embree 4.x
- Removed some dead code / simplified some parts / fixed some bugs
