---
title: ' X11: The DISPLAY environment variable is missing, when using SIBR_viewers'
type: issue
tags:
  - issue
---
#  X11: The DISPLAY environment variable is missing, when using SIBR_viewers

**State**: open | **Labels**: none
**Author**: nnanhuang | **Comments**: 4

[SIBR] --  INFOS  --:   Initialization of GLFW
[SIBR] ##  ERROR  ##:   FILE /data1/hn/gaussian/gaussian-splatting/SIBR_viewers/src/core/graphics/Window.cpp
                        LINE 30, FUNC glfwErrorCallback
                        X11: The DISPLAY environment variable is missing
terminate called after throwing an instance of 'std::runtime_error'
  what():  See log for message errors
Aborted (core dumped)
When I run SIBR_viewers, I got this problem. How can I fix this ?
