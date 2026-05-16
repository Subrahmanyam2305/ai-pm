---
title: SIRB_viewer aren't able to work
type: issue
slug: issue-1022
createdAt: '2024-10-23T14:48:48Z'
number: 1022
state: closed
labels: []
author: JimZhang168872
assignees: []
comments: 4
created_at: '2024-10-23T14:48:48Z'
closed_at: '2024-12-10T15:40:05Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1022'
---
# SIRB_viewer aren't able to work

**State**: closed | **Labels**: none
**Author**: JimZhang168872 | **Comments**: 4

I download the viewer on my PC in Windows. And use the given colab environment to generate the output directory. Then I download it to the viewer folder, whose structure is as below.
├─bin
├─output
│  ├─point_cloud
│  │  ├─iteration_30000
│  │  └─iteration_7000
│  ├─test
│  │  └─ours_30000
│  │      ├─gt
│  │      └─renders
│  └─train
│      └─ours_30000
│          ├─gt
│          └─renders
├─resources
│  ├─basic
│  └─core
└─shaders
    ├─core
    └─gaussian
After that, I use the commad `.\bin\SIBR_gaussianViewer_app.exe -m .\output`
 to use the viewer but it put a blank window a few seconds and quickly shut it down. At this time the output on the terminal is 
`[SIBR] --  INFOS  --:   Initialization of GLFW
[SIBR] --  INFOS  --:   OpenGL Version: 4.6.0 NVIDIA 565.90[major: 4, minor: 6]
[SIBR] --  INFOS  --:   Deinitialization of GLFW`. Could anybody tell me what probabily is getting wrong in my case 
