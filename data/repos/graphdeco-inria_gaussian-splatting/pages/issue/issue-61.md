---
title: Accessing SIBR Viewer through X11 on Mac or XMing on Windows
type: issue
slug: issue-61
createdAt: '2023-07-26T18:49:13Z'
number: 61
state: closed
labels: []
author: ShehriyarShariq
assignees: []
comments: 24
created_at: '2023-07-26T18:49:13Z'
closed_at: '2023-08-21T09:00:31Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/61'
---
# Accessing SIBR Viewer through X11 on Mac or XMing on Windows

**State**: closed | **Labels**: none
**Author**: ShehriyarShariq | **Comments**: 24

Hi. I have the SIBR Viewer setup on an Ubuntu 22.04 machine which fully satisfies the mentioned requirements (hardware and software). The required dependencies for the SIBR viewer are there and the build finished successfully. 

In order to run the GUI-based Remote Gaussian SIBR Viewer, I SSH'ed into my server using X11 on MacOS and XMing (with PuTTY) on Windows with the -X flag in the ssh command and ensured that the DISPLAY env variable is properly configured.

Upon running the following command: **./SIBR_remoteGaussian_app** command, I get the following output:

MacOS
```
[SIBR] --  INFOS  --:   Initialization of GLFW
libGL error: No matching fbConfigs or visuals found
libGL error: failed to load driver: swrast
[SIBR] ##  ERROR  ##:	FILE /home/paperspace/gaussian-splatting/SIBR_viewers/src/core/graphics/Window.cpp
			LINE 30, FUNC glfwErrorCallback
			GLX: An OpenGL profile requested but GLX_ARB_create_context_profile is unavailable
terminate called after throwing an instance of 'std::runtime_error'
```

Window
```
[SIBR] --  INFOS  --:   Initialization of GLFW
[SIBR] ##  ERROR  ##:	FILE /home/paperspace/gaussian-splatting/SIBR_viewers/src/core/graphics/Window.cpp
			LINE 30, FUNC glfwErrorCallback
			GLX: GLX version 1.3 is required
terminate called after throwing an instance of 'std::runtime_error'
```

Server Specifications:
```
OS: Ubuntu 22.04
GPU: A100
```


