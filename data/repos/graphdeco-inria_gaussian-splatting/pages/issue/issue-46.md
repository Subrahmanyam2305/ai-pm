---
title: Loading viewer iteration not working
type: issue
slug: issue-46
createdAt: '2023-07-20T14:04:04Z'
number: 46
state: closed
labels: []
author: henrypearce4D
assignees: []
comments: 3
created_at: '2023-07-20T14:04:04Z'
closed_at: '2023-07-21T09:35:46Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/46'
---
# Loading viewer iteration not working

**State**: closed | **Labels**: none
**Author**: henrypearce4D | **Comments**: 3

Hi I'm using the windows Viewer and this command;


`C:/gaussian-splatting/SIBR_viewers_win/bin/SIBR_gaussianViewer_app.exe  -m C:/gaussian-splatting/output/truck  --iteration 7000`

And getting the error;
```
[SIBR] --  INFOS  --:   Initialization of GLFW
[SIBR] --  INFOS  --:   OpenGL Version: 4.6.0 NVIDIA 528.95[major: 4, minor: 6]
Number of input Images to read: 59
Number of Cameras set up: 59
LOADSFM: Try to open C:\\gaussian-splatting\\data\\truck/sparse/0/points3D.bin
Num 3D pts 47989
[SIBR] --  INFOS  --:   SfM Mesh 'C:\\gaussian-splatting\\data\\truck/sparse/0/points3d.bin successfully loaded.  (47989) vertices detected. Init GL ...
[SIBR] --  INFOS  --:   Init GL mesh complete
[SIBR] ##  ERROR  ##:   FILE C:\projects\gauss2\SIBR_viewers\src\projects\gaussianviewer\renderer\GaussianView.cpp
                        LINE 75, FUNC loadPly
                        Unable to find model's PLY file, attempted:
C:/gaussian-splatting/output/truck/point_cloud/iteration_7000 / point_cloud.ply
```

It looks like it is referencing where the project was created `C:\projects\gauss2\SIBR_viewers` Does it need compiling a different way so it doesn't need to reference these files?

