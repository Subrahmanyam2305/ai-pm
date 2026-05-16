---
title: Edit/clean a trained .ply file ?
type: issue
slug: issue-55
createdAt: '2023-07-24T17:36:29Z'
number: 55
state: closed
labels: []
author: henrypearce4D
assignees: []
comments: 16
created_at: '2023-07-24T17:36:29Z'
closed_at: '2023-08-08T13:02:22Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/55'
---
# Edit/clean a trained .ply file ?

**State**: closed | **Labels**: none
**Author**: henrypearce4D | **Comments**: 16

Hi, is it possible to edit the noise and floaters from the trained .ply file?

I have opened the file in CloudCompare and can see that there are many headers with layers of information. Is there a way to edit the clouds in one go, crop them to a bounding box and save them back to the trained file type?

The subject in the bounding box is what I would like to crop to, as you can see there are a lot of floaters way out of the main scene area.

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/106480554/c4c85550-8306-4c8e-a61c-2975f5e6f699)

Alternatively, is there a way to constrain the splatting much closer to the input point cloud? I have tried swapping out the input cloud to one that has been edited so that just the subject is isolated but training still creates noise and floaters outside of this area, is this expected? We would also prefer to avoid masking.

And finally, is there an aabb_crop in the viewer it self, so the noise is still in the file but not rendered?




