---
title: ' WGL: The driver does not appear to support OpenGL'
type: issue
slug: issue-158
createdAt: '2023-09-01T19:49:35Z'
number: 158
state: closed
labels: []
author: narendraadloid
assignees: []
comments: 3
created_at: '2023-09-01T19:49:35Z'
closed_at: '2023-09-12T16:18:46Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/158'
---
#  WGL: The driver does not appear to support OpenGL

**State**: closed | **Labels**: none
**Author**: narendraadloid | **Comments**: 3

"[SIBR] ##  ERROR  ##:   FILE C:\Users\narendra\Documents\gaussian-splatting-Windows\SIBR_viewers\src\core\graphics\Window.cpp
LINE 30, FUNC sibr::glfwErrorCallback
WGL: The driver does not appear to support OpenGL"

Got the above error while opening SIBR viewer. Pls help me resolve this

I ran the below command
"./<SIBR install dir>/bin/SIBR_gaussianViewer_app -m <path to trained model>"

exact one: 
(gaussian_splatting2) C:\Users\narendra\Documents\gaussian-splatting-Windows\viewers\bin>SIBR_gaussianViewer_app.exe -m C:\Users\narendra\Documents\gaussian-splatting-Windows\output\55243633-1
