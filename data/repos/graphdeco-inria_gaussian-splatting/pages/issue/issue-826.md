---
title: Question on the cameras and the projection matrices
type: issue
slug: issue-826
createdAt: '2024-05-22T09:48:14Z'
number: 826
state: closed
labels: []
author: MatteoFusconi
assignees: []
comments: 14
created_at: '2024-05-22T09:48:14Z'
closed_at: '2024-05-29T10:01:47Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/826'
---
# Question on the cameras and the projection matrices

**State**: closed | **Labels**: none
**Author**: MatteoFusconi | **Comments**: 14

In my use case, I need to reproject the points from the camera pixels to the world reference frame, given also the depth taken from the rasterization of the gaussian.

Until now I was using the FoV variables and the extrinsics, and performing the calculations of the Pinhole camera model, but I obtained wrong results.

Is it something to do with the projection matrix taken from getProjectionMatrix?
Could someone give me some clarifications on what the projectionmatrix and fullprojectionmatrix are, and why are they 4x4?

Any help would be much appreciated
