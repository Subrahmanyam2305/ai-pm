---
title: problems with camera pose recovery and rendering in different settings
type: issue
slug: issue-786
createdAt: '2024-05-02T22:09:51Z'
number: 786
state: open
labels: []
author: ostapagon
assignees: []
comments: 1
created_at: '2024-05-02T22:09:51Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/786'
---
# problems with camera pose recovery and rendering in different settings

**State**: open | **Labels**: none
**Author**: ostapagon | **Comments**: 1

Hello,

Currently, I'm working on recovering camera poses and 3D reconstruction using Gaussian splattings. The approach involves using depth maps to unproject pixels for a specific frame, fitting them tightly (overfitting), and then determining the relative transformation to the next frame. My aim is to learn these transformations by adjusting parameters in the camera code, such as the world_to_view matrix. However, it appears that gradients will only propagate if I directly manipulate the rotation and translation of the Gaussian parameters themselves. Currently, I'm applying rotation and translation only to the xyz coordinates. Should I also apply them to the rotation parameters (rot params)? Q1: Is it possible for gradients to flow through the camera in the renderer, or is applying R+T to the params dirrectly the only possibility with the current version of diff_gaussian_rasterizer?



I've also conducted an experiment where I've learned an object and aim to render it using a rotation (R) and translation (T). When I apply these R+T transformations to the camera parameters and then render using 3DGS, everything seems fine. However, when I apply R+T to the xyz parameters of the Gaussians and use the default camera (Identity) with zero translation, parts of the Gaussians render strangely. Perhaps you can suggest what might be the problem? I've experimented with the camera_center parameter, and it seems to slightly influence the result.

Attached is an example: on the left is the result when I directly transform 3DGS, and on the right is when I transform camera parameters:

Here is an example - on left, when I transform 3DGS direcly, on right when I transform camera params:
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/53080795/263c0700-f26f-4b41-b59e-aec23b17a9ae)


I would appreciate any help, thanks in advance!
