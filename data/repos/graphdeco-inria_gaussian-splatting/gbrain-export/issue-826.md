---
title: Question on the cameras and the projection matrices
type: issue
tags:
  - issue
---
# Question on the cameras and the projection matrices

**State**: closed | **Labels**: none
**Author**: MatteoFusconi | **Comments**: 14

In my use case, I need to reproject the points from the camera pixels to the world reference frame, given also the depth taken from the rasterization of the gaussian.

Until now I was using the FoV variables and the extrinsics, and performing the calculations of the Pinhole camera model, but I obtained wrong results.

Is it something to do with the projection matrix taken from getProjectionMatrix?
Could someone give me some clarifications on what the projectionmatrix and fullprojectionmatrix are, and why are they 4x4?

Any help would be much appreciated
