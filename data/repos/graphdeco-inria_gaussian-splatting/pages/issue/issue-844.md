---
title: Do points3D and camera poses by COLMAP in the same coordinate system?
type: issue
slug: issue-844
createdAt: '2024-06-12T02:47:29Z'
number: 844
state: open
labels: []
author: silkmeloni
assignees: []
comments: 2
created_at: '2024-06-12T02:47:29Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/844'
---
# Do points3D and camera poses by COLMAP in the same coordinate system?

**State**: open | **Labels**: none
**Author**: silkmeloni | **Comments**: 2

![tu1](https://github.com/graphdeco-inria/gaussian-splatting/assets/63294594/83b7701f-949f-41cc-96ba-ccbe9e82aa8a)
In picture above, 
I use the codes below to generate my own gaussians, which only execute when finally saving ply(means they won't be optimized).
![tu2](https://github.com/graphdeco-inria/gaussian-splatting/assets/63294594/b9f29e90-9c5d-4c12-b84c-e72711a3e5cb)
Blue gs means colmap's initial sfm points,  and Green ones mean camera pose( self.scene.getTrainCameras() ),  Red means camera poses' center. I record the video around the object, so Blue gs should be surrounded by green ones, but they not !!!  Who can tell me why plz!
From the source code I think points3D and camera poses should be directly from the colmap .bin files. Do points3D and camera poses by COLMAP in the same coordinate system?
