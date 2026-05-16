---
title: 'Using point cloud to seed gaussian splatting '
type: issue
slug: issue-811
createdAt: '2024-05-14T15:51:56Z'
number: 811
state: open
labels: []
author: Dmitry-Filippov-Rival
assignees: []
comments: 9
created_at: '2024-05-14T15:51:56Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/811'
---
# Using point cloud to seed gaussian splatting 

**State**: open | **Labels**: none
**Author**: Dmitry-Filippov-Rival | **Comments**: 9

I am trying to convert my static render projects to gaussian splats for 6DoF consumption, as they preserve a lot more details compared to other 3D representations such as point clouds. To do this I currently am taking a video of camera orbiting the scene at different elevation and feed the frames into COLMAP to produce a dataset.

A problem I am running into is that when I use COLMAP, the SfM algorithm produces absolute nonsense unless the images are fairly close together (about 3°), which means that I either need to restrict the view directions from which I supply images or run the training on more than 1000 images which takes forever. 

From what I understand, gaussian splatting training algorithm only needs COLMAP dataset to seed the training with point cloud of the scene, which I can very easily generate from my render project without needing to use COLMAP for that. 

Question is, would it be easy for me to modify the algorithm to take as input a set of images and point cloud rather than a COLMAP dataset?
