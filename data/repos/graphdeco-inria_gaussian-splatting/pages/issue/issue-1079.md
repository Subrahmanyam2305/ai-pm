---
title: 'LINE 387, FUNC sibr::GaussianView::GaussianView   invalid argument'
type: issue
slug: issue-1079
createdAt: '2024-11-20T23:51:48Z'
number: 1079
state: open
labels: []
author: mickyals
assignees: []
comments: 1
created_at: '2024-11-20T23:51:48Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1079'
---
# LINE 387, FUNC sibr::GaussianView::GaussianView   invalid argument

**State**: open | **Labels**: none
**Author**: mickyals | **Comments**: 1

I am trying to run the viewer but it gives me the title error when i provide the dataset path. Does anyone have an idea of what is going on?

```
(base) PS C:\Users\<name>\Downloads\viewers\bin> .\SIBR_gaussianViewer_app.exe -m C:\Users\<name>\Downloads\croissant -s C:\Users\<name>\Downloads\croissant_task\sparse\
[SIBR] --  INFOS  --:   Initialization of GLFW
[SIBR] --  INFOS  --:   OpenGL Version: 4.6.0 NVIDIA 551.88[major: 4, minor: 6]
[SIBR] ##  ERROR  ##:   FILE C:\Users\alanvin.AD\Repos\Github\3dgs\SIBR_viewers\src\core\scene\ParseData.cpp
                        LINE 560, FUNC sibr::ParseData::getParsedData
                        Cannot determine type of dataset at /C:\Users\micke\Downloads\croissant_task\sparse\
[SIBR] --  INFOS  --:   Did not find specified input folder, loading from model path
Number of input Images to read: 11
Number of Cameras set up: 11
[SIBR] --  INFOS  --:   Mesh contains: colors: 1, normals: 1, texcoords: 0
[SIBR] --  INFOS  --:   Mesh 'C:\Users\<name>\Downloads\croissant/input.ply successfully loaded. 1 meshes were loaded with a total of  (0) faces and  (971) vertices detected. Init GL ...
[SIBR] --  INFOS  --:   Init GL mesh complete
Warning: GLParameter user_color does not exist in shader PointBased
[SIBR] ##  ERROR  ##:   FILE C:\Users\alanvin.AD\Repos\Github\3dgs\SIBR_viewers\src\projects\gaussianviewer\renderer\GaussianView.cpp
                        LINE 387, FUNC sibr::GaussianView::GaussianView
                        invalid argument
```
