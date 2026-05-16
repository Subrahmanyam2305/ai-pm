---
title: 'SIBR viewer in linux through SSH (X11: Failed to open display)'
type: issue
slug: issue-1011
createdAt: '2024-10-13T16:42:48Z'
number: 1011
state: open
labels: []
author: Golbstein
assignees: []
comments: 1
created_at: '2024-10-13T16:42:48Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1011'
---
# SIBR viewer in linux through SSH (X11: Failed to open display)

**State**: open | **Labels**: none
**Author**: Golbstein | **Comments**: 1

Hello, I'm working on a remote linux machine (ubuntu 20) and have installed SIBR and ran the training.
I'd like to see the results but am getting the following error message:

`./SIBR_viewers/install/bin/SIBR_remoteGaussian_app --port 700`


```
[SIBR] --  INFOS  --:	Initialization of GLFW
[SIBR] ##  ERROR  ##:	FILE /bd-resources/jenia/gaussian-splatting/SIBR_viewers/src/core/graphics/Window.cpp
			LINE 30, FUNC glfwErrorCallback
			X11: Failed to open display :0
terminate called after throwing an instance of 'std::runtime_error'
  what():  See log for message errors
Aborted (core dumped)

```
