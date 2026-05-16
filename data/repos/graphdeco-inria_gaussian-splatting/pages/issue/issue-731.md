---
title: '[SIBR Viewer] GLX: Failed to create context: GLXBadFBConfig'
type: issue
slug: issue-731
createdAt: '2024-03-30T06:28:57Z'
number: 731
state: open
labels: []
author: cs-mshah
assignees: []
comments: 3
created_at: '2024-03-30T06:28:57Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/731'
---
# [SIBR Viewer] GLX: Failed to create context: GLXBadFBConfig

**State**: open | **Labels**: none
**Author**: cs-mshah | **Comments**: 3

I am facing the following error upon running the SIBR Viewer:
```shell
./SIBR_gaussianViewer_app -m /<path_to_output>/output/mipnerf360/room/
[SIBR] --  INFOS  --:	Initialization of GLFW
[SIBR] ##  ERROR  ##:	FILE /raid/ankit/manan/gaussian-splatting/SIBR_viewers/src/core/graphics/Window.cpp
			LINE 30, FUNC glfwErrorCallback
			GLX: Failed to create context: GLXBadFBConfig
terminate called after throwing an instance of 'std::runtime_error'
  what():  See log for message errors
[1]    1453319 abort (core dumped)  ./SIBR_gaussianViewer_app -m
```

I have done X11 forwarding by using the `-X` flag while connecting to the remote server which has ubuntu 20.04. The SIBR installation was successful.
I have also tried setting `export LIBGL_ALWAYS_SOFTWARE=1` as suggested in https://github.com/graphdeco-inria/gaussian-splatting/issues/665

I'm running on ubuntu 22.04. Can someone please guide on using the SIBR viewer and running it to view the final `.ply` files?
