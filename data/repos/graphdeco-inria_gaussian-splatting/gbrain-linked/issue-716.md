---
title: Quaternions are not unit when writing out ply's in ASCII
type: issue
tags:
  - issue
---
# Quaternions are not unit when writing out ply's in ASCII

**State**: open | **Labels**: none
**Author**: msouiai | **Comments**: 1

Hi,

I am looking into the resulting GS PLY's and noticed that the Quaternions are not of unit length and the opacitiy values are often negative. I am dumping the ASCII plys here:
https://github.com/graphdeco-inria/gaussian-splatting/blob/main/scene/gaussian_model.py#L208
as follows
`PlyData([el], text=True).write(path)`
Am I misunderstanding something? 
