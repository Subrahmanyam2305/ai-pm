---
title: >-
  A CUDA error occurred during rendering:an illegal memory access was
  encountered. Please rerun in Debug to find the exact line!
type: issue
slug: issue-1171
createdAt: '2025-02-19T12:12:45Z'
number: 1171
state: open
labels: []
author: Next11111
assignees: []
comments: 5
created_at: '2025-02-19T12:12:45Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1171'
---
# A CUDA error occurred during rendering:an illegal memory access was encountered. Please rerun in Debug to find the exact line!

**State**: open | **Labels**: none
**Author**: Next11111 | **Comments**: 5

G:\Dataset> .\viewers\bin\SIBR_gaussianViewer_app -m MoGS\rubble-pixsfm\train\rubble-1gpus-8blocks\2025-02-17_19%3A31%3A00
[SIBR] --  INFOS  --:   Initialization of GLFW
[SIBR] --  INFOS  --:   OpenGL Version: 4.6.0 NVIDIA 552.44[major: 4, minor: 6]
[SIBR] ##  ERROR  ##:   FILE C:\Users\alanvin.AD\Repos\Github\3dgs\SIBR_viewers\src\core\scene\ParseData.cpp
                        LINE 560, FUNC sibr::ParseData::getParsedData
                        Cannot determine type of dataset at //app/yjl/Momentum-GS/data/mill19/rubble-pixsfm/train
[SIBR] --  INFOS  --:   Did not find specified input folder, loading from model path
Number of input Images to read: 270
Number of Cameras set up: 270
[SIBR] --  INFOS  --:   Mesh contains: colors: 1, normals: 1, texcoords: 0
[SIBR] --  INFOS  --:   Mesh 'MoGS\rubble-pixsfm\train\rubble-1gpus-8blocks\2025-02-17_19%3A31%3A00/input.ply successfully loaded. 1 meshes were loaded with a total of  (0) faces and  (1694315) vertices detected. Init GL ...
[SIBR] --  INFOS  --:   Init GL mesh complete
Warning: GLParameter user_color does not exist in shader PointBased
[SIBR] --  INFOS  --:   Loading 5182186 Gaussian splats
[SIBR] --  INFOS  --:   Initializing Raycaster
[SIBR] --  INFOS  --:   Interactive camera using (0.009,1100) near/far planes.
Warning: GLParameter user_color does not exist in shader points_shader
Switched to trackball mode.
[SIBR] ##  ERROR  ##:   FILE C:\Users\alanvin.AD\Repos\Github\3dgs\SIBR_viewers\src\projects\gaussianviewer\renderer\GaussianView.cpp
                        LINE 546, FUNC sibr::GaussianView::onRenderIBR
                        A CUDA error occurred during rendering:an illegal memory access was encountered. Please rerun in Debug to find the exact line!
