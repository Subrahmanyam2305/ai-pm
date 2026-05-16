---
title: SIBRviewer don't work with sh_degree=0
type: issue
slug: issue-514
createdAt: '2023-12-02T17:04:52Z'
number: 514
state: open
labels: []
author: hecodeit
assignees: []
comments: 0
created_at: '2023-12-02T17:04:52Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/514'
---
# SIBRviewer don't work with sh_degree=0

**State**: open | **Labels**: none
**Author**: hecodeit | **Comments**: 0

Meet the same problem with #135 

After training with --sh_degree 0, view with Interactive Viewers([Windows Binary Version](https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/binaries/viewers.zip)) show:
```
[SIBR] --  INFOS  --:   Initialization of GLFW
[SIBR] --  INFOS  --:   OpenGL Version: 4.6.0 NVIDIA 532.09[major: 4, minor: 6]
[SIBR] ##  ERROR  ##:   FILE C:\projects\gauss2\SIBR_viewers\src\core\scene\ParseData.cpp
                        LINE 560, FUNC sibr::ParseData::getParsedData
                        Cannot determine type of dataset at //workspace/gallery
[SIBR] --  INFOS  --:   Did not find specified input folder, loading from model path
Number of input Images to read: 525
Number of Cameras set up: 525
[SIBR] --  INFOS  --:   Mesh contains: colors: 1, normals: 1, texcoords: 0
[SIBR] --  INFOS  --:   Mesh 'C:\Users\yulei\Desktop\gallery-final\output\sh0/input.ply successfully loaded. 1 meshes were loaded with a total of  (0) faces and  (54667) vertices detected. Init GL ...
[SIBR] --  INFOS  --:   Init GL mesh complete
[SIBR] ##  ERROR  ##:   FILE C:\projects\gauss2\SIBR_viewers\src\projects\gaussianviewer\renderer\GaussianView.cpp
                        LINE 382, FUNC sibr::GaussianView::GaussianView
                        out of memory
```

Not problem if don't training with --sh_degree 0
