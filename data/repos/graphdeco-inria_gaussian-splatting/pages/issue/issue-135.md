---
title: SIBRviewer core dumped when sh_degree=0
type: issue
slug: issue-135
createdAt: '2023-08-28T11:39:36Z'
number: 135
state: closed
labels: []
author: SJoJoK
assignees: []
comments: 4
created_at: '2023-08-28T11:39:36Z'
closed_at: '2023-11-01T12:24:37Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/135'
---
# SIBRviewer core dumped when sh_degree=0

**State**: closed | **Labels**: none
**Author**: SJoJoK | **Comments**: 4

Hello,
Thanks for your work. I set sh_degree to 0, and optimize the 3d gaussians. The optimization succeeds, but I cant view the result through SIBR_gaussianViewer_app, here's the log.

```
...
LOADSFM: Try to open [data_path]/points3D.bin

Num 3D pts 8705

[SIBR] --  INFOS  --:	SfM Mesh '[data_path]/points3d.txt successfully loaded.  (8705) vertices detected. Init GL ...

[SIBR] --  INFOS  --:	Init GL mesh complete 

[SIBR] ##  ERROR  ##:	FILE [viewer_path]/gaussianviewer/renderer/GaussianView.cpp

			LINE 383, FUNC GaussianView

			invalid argumentterminate called after throwing an instance of 'std::runtime_error'

  what():  See log for message errors

[1]    1238157 IOT instruction (core dumped)  ./SIBR_gaussianViewer_app -m 
```
Thanks in advance for any help or advice.
