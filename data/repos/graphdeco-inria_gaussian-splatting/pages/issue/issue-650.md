---
title: Possiblity of off-center camera?
type: issue
slug: issue-650
createdAt: '2024-02-06T02:16:04Z'
number: 650
state: open
labels: []
author: ieremius
assignees: []
comments: 1
created_at: '2024-02-06T02:16:04Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/650'
---
# Possiblity of off-center camera?

**State**: open | **Labels**: none
**Author**: ieremius | **Comments**: 1

Regarding:

__device__ float3 computeCov2D(const float3& mean, float focal_x, float focal_y, float tan_fovx, float tan_fovy, const float* cov3D, const float* viewmatrix)
{
	// The following models the steps outlined by equations 29
	// and 31 in "EWA Splatting" (Zwicker et al., 2002). 
...

Just before those formulas in Zwicker et al., 2002 they write, "Camera space is defined such that the origin of the camera coordinate system is at the center of projection."

And obviously computeCov2D() has fov parameters.

So this all corresponds to for example glm::perspective() - a centered camera.

Has anyone considered what it would take to support a case like glm::frustum(), where the camera is off-center? Could there be an alternate version of equation 29 and computeCov2D() to support this? Or is the problem deeper than that? Should I just forget about it right now?

I'm still trying to get up to speed with the existing math from Zwicker, but wondered if someone could point me in a direction.

I'm referring here only to rasterization in a viewer, (hopefully) not training.
