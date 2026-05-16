---
title: >-
  terminate called after throwing an instance of 'std::runtime_error'   what(): 
  See log for message errors 已放弃 (核心已转储)
type: issue
tags:
  - issue
---
# terminate called after throwing an instance of 'std::runtime_error'   what():  See log for message errors 已放弃 (核心已转储)

**State**: open | **Labels**: none
**Author**: tapowanliwuyun | **Comments**: 3

Has anyone encountered the same situation? After installing SIBR_viewers on Ubuntu 20, I encountered the following error when running it:
`(gaussian_splatting) czy@amax:~/my_study_2024/gaussian-splatting/SIBR_viewers$ /home/czy/my_study_2024/gaussian-splatting/SIBR_viewers/install/bin/SIBR_gaussianViewer_app -m /home/czy/my_study_2024/gaussian-splatting_data/data/ggbond/output
[SIBR] --  INFOS  --:	Initialization of GLFW
[SIBR] ##  ERROR  ##:	FILE /home/czy/my_study_2024/gaussian-splatting/SIBR_viewers/src/core/graphics/Window.cpp
			LINE 30, FUNC glfwErrorCallback
			GLX: Failed to create context: GLXBadFBConfig
terminate called after throwing an instance of 'std::runtime_error'
  what():  See log for message errors
已放弃 (核心已转储)
`

