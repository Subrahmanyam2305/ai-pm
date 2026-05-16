---
title: Runtime error in Viewer
type: issue
tags:
  - issue
---
# Runtime error in Viewer

**State**: open | **Labels**: none
**Author**: darthgera123 | **Comments**: 3

Hi I am on Ubuntu 22.04 and I am trying to install SIBR viewer. I am getting this error when I try to load any model post installation.
`
[SIBR] --  INFOS  --:   Initialization of GLFW
[SIBR] --  INFOS  --:   OpenGL Version: 4.6.0 NVIDIA 525.105.17[major: 4, minor: 6]
Number of input Images to read: 292
Number of Cameras set up: 292
[SIBR] --  INFOS  --:   Error: can't load mesh '/CT/prithvi2/static00/mip_nerf_360/bonsai/sparse/0/points3d.txt.
[SIBR] --  INFOS  --:   Error: can't load mesh '/CT/prithvi2/static00/mip_nerf_360/bonsai/sparse/0/points3d.ply.
[SIBR] --  INFOS  --:   Error: can't load mesh '/CT/prithvi2/static00/mip_nerf_360/bonsai/sparse/0/points3d.obj.
LOADSFM: Try to open /CT/prithvi2/static00/mip_nerf_360/bonsai/sparse/0/points3D.bin
Num 3D pts 206613
[SIBR] --  INFOS  --:   SfM Mesh '/CT/prithvi2/static00/mip_nerf_360/bonsai/sparse/0/points3d.txt successfully loaded.  (206613) vertices detected. Init GL ...
[SIBR] --  INFOS  --:   Init GL mesh complete 
[SIBR] --  INFOS  --:   Loading 1242509 Gaussian splats
[SIBR] --  INFOS  --:   Initializing Raycaster
[SIBR] --  INFOS  --:   Interactive camera using (0.009,1100) near/far planes.
Switched to trackball mode.
[SIBR] ##  ERROR  ##:   FILE /CT/prithvi2/work/test/gaussian-splatting/SIBR_viewers/src/core/system/Utils.cpp
                        LINE 82, FUNC loadFile
                        File not found: text-imgui.fp
terminate called after throwing an instance of 'std::runtime_error'
  what():  See log for message errors
[1]    35747 abort      ./SIBR_viewers/install/bin/SIBR_gaussianViewer_app -m
`
Please help @jakubcerveny  @yzslab  @emepetres 


---

## Related

- [[contributor-jakubcerveny]]
- [[contributor-yzslab]]
- [[contributor-emepetres]]
