---
title: SIBR viewer error when accessed by VNC Viewer
type: issue
slug: issue-115
createdAt: '2023-08-23T18:23:01Z'
number: 115
state: closed
labels: []
author: UranusITS
assignees: []
comments: 3
created_at: '2023-08-23T18:23:01Z'
closed_at: '2023-08-29T11:02:53Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/115'
---
# SIBR viewer error when accessed by VNC Viewer

**State**: closed | **Labels**: none
**Author**: UranusITS | **Comments**: 3

Hi. I have SIBR viewer setup on Ubuntu 20.04 with `fossa_compatibility` and fix bugs mentioned in #80. I run `SIBR_gaussianViewer_app` in RealVNC Viewer but get this output

```
[SIBR] --  INFOS  --:	Initialization of GLFW
[SIBR] ##  ERROR  ##:	FILE <repo dir>/SIBR_viewers/src/core/graphics/Window.cpp
			LINE 30, FUNC glfwErrorCallback
			GLX: Failed to create context: GLXBadFBConfig
terminate called after throwing an instance of 'std::runtime_error'
  what():  See log for message errors
[1]    909394 abort (core dumped)  ./SIBR_viewers/install/bin/SIBR_gaussianViewer_app -m 
```

I've checked issue #61 but the error code is different. And I don't know if it's Ubuntu version issue or remote connection issue.

OpenGL version should be fine with

```
> glxinfo | grep -e "OpenGL version" -e "Core" -e "Compatible"

OpenGL core profile version string: 4.5 (Core Profile) Mesa 21.2.6
OpenGL version string: 3.1 Mesa 21.2.6
```

I also tried to configure `GLFW_CONTEXT_VERSION` to `3` but it gives the same output.
