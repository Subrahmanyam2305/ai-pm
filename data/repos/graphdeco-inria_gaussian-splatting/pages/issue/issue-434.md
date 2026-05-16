---
title: Why is there no 3rd-row component in J (Jacobian) in forward.cu?
type: issue
slug: issue-434
createdAt: '2023-11-07T06:53:30Z'
number: 434
state: open
labels: []
author: sb3991
assignees: []
comments: 2
created_at: '2023-11-07T06:53:30Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/434'
---
# Why is there no 3rd-row component in J (Jacobian) in forward.cu?

**State**: open | **Labels**: none
**Author**: sb3991 | **Comments**: 2

In forward.cu, 
__device__ float3 computeCov2D(const float3& mean, float focal_x, float focal_y, float tan_fovx, float tan_fovy, const float* cov3D, const float* viewmatrix)
{
// The following models the steps outlined by equations 29
// and 31 in "EWA Splatting" (Zwicker et al., 2002). 
// Additionally considers aspect / scaling of viewport.
// Transposes used to account for row-/column-major conventions.
float3 t = transformPoint4x3(mean, viewmatrix);

const float limx = 1.3f * tan_fovx;
const float limy = 1.3f * tan_fovy;
const float txtz = t.x / t.z;
const float tytz = t.y / t.z;
t.x = min(limx, max(-limx, txtz)) * t.z;
t.y = min(limy, max(-limy, tytz)) * t.z;

glm::mat3 J = glm::mat3(
focal_x / t.z, 0.0f, -(focal_x * t.x) / (t.z * t.z),
0.0f, focal_y / t.z, -(focal_y * t.y) / (t.z * t.z),
0, 0, 0);

Here J has NO 3rd row component but in "EWA Splatting" eq 29, 31 , J clearly has 3rd component.
Are there specific reasons for this difference?

 
