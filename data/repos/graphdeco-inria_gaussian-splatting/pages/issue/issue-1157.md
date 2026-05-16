---
title: GLFW not loading
type: issue
slug: issue-1157
createdAt: '2025-02-08T21:04:39Z'
number: 1157
state: open
labels: []
author: bridgebrain
assignees: []
comments: 1
created_at: '2025-02-08T21:04:39Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1157'
---
# GLFW not loading

**State**: open | **Labels**: none
**Author**: bridgebrain | **Comments**: 1

I got my custom training set to run, and am ready to view it with the SIBR real-time viewer, but when I run the prompt `sibr_viewers/bin/SIBR_remoteGaussian_app.exe -m output\test1 --iteration 30000`, `I get [SIBR] --  INFOS  --:   Initialization of GLFW`, and then nothing. No window, no error message, nothing about opengl, just the terminal ready to run another command. 
I tried testing some flags, such as gldebug, -s to the input source, no_interop, even --help and nothing seems to trigger any other behavior. I feel like I'm missing something obvious, but I can't figure it out.

Windows 10, downloaded sibr binaries instead of from source
