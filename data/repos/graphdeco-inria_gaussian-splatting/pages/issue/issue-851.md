---
title: 'When training on a custom monocular video, SIBR viewer doesn''t work'
type: issue
slug: issue-851
createdAt: '2024-06-15T22:25:58Z'
number: 851
state: closed
labels: []
author: josephldobson
assignees: []
comments: 1
created_at: '2024-06-15T22:25:58Z'
closed_at: '2024-06-15T22:27:01Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/851'
---
# When training on a custom monocular video, SIBR viewer doesn't work

**State**: closed | **Labels**: none
**Author**: josephldobson | **Comments**: 1

Hi there,

Firstly thanks for this work, I'm excited to get it working.

When I train the model using
`python train.py -s "/mnt/c/Users/josep/Documents/images/tree_garden2" --port 6017 --expname "custom" --configs arguments/hypernerf/default.py`

It trains fine, and finishes training without any problems, however when I try to view the training using the SIBR viewer I get the error:
`C:\Users\josep\Documents\images\viewers\bin>SIBR_remoteGaussian_app.exe --port 6017
[SIBR] --  INFOS  --:   Initialization of GLFW
[SIBR] --  INFOS  --:   OpenGL Version: 4.6.0 NVIDIA 555.99[major: 4, minor: 6]
[SIBR] --  INFOS  --:   Trying to connect...
[SIBR] --  INFOS  --:   Connected!
[SIBR] ##  ERROR  ##:   FILE C:\projects\gauss2\SIBR_viewers\src\core\scene\ParseData.cpp
                        LINE 560, FUNC sibr::ParseData::getParsedData
                        Cannot determine type of dataset at //mnt/c/Users/josep/Documents/images/tree_garden2
[SIBR] ##  ERROR  ##:   FILE C:\projects\gauss2\SIBR_viewers\src\projects\remote\apps\remoteGaussianUI\main.cpp
                        LINE 54, FUNC resetScene
                        Problem loading model info from input path /mnt/c/Users/josep/Documents/images/tree_garden2. Consider overriding path to model directory using --path.`

Furthermore, after training, I am unable to load the trained model into the SIBR viewer:
`C:\Users\josep\Documents\images\viewers\bin>SIBR_remoteGaussian_app.exe -m "\\wsl.localhost\Ubuntu\home\joe\repos\4DGaussians\output\custom"
[SIBR] --  INFOS  --:   Initialization of GLFW
[SIBR] --  INFOS  --:   OpenGL Version: 4.6.0 NVIDIA 555.99[major: 4, minor: 6]
[SIBR] --  INFOS  --:   Trying to connect...`.

Thanks for your help!
