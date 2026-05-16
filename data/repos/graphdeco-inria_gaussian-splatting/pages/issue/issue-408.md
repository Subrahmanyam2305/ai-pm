---
title: Question about `render.py`
type: issue
slug: issue-408
createdAt: '2023-10-30T05:10:23Z'
number: 408
state: open
labels: []
author: hyoseok1223
assignees: []
comments: 11
created_at: '2023-10-30T05:10:23Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/408'
---
# Question about `render.py`

**State**: open | **Labels**: none
**Author**: hyoseok1223 | **Comments**: 11

Thank you for great work, I have some questions in render.py

- Below line, say frustum culled, but in this dictionary is not culled any thing, only filter by radii. frustum culling is did in differentiable rasterization right?
- In view space, i think view direction is -Z, so if do frustum culling, we only get -z_near ~ z_far? ( ex - -0.01 ~-100.0 ) 
  - I see threshold is 0.2 in [here](https://github.com/graphdeco-inria/diff-gaussian-rasterization/blob/59f5f77e3ddbac3ed9db93ec2cfe99ed6c5d121d/cuda_rasterizer/auxiliary.h#L139), is it in canonical space ( 0~1 ) ? if z=0.2 is not view direction ( i think for example it is thresholded by <-0.2 which mean in frustum
- In render.py, what is viewspace_points mean? really i think it is camera space gaussian xyz point coordinate but value screenspace_points just all zero. why use viewspace_points expression? 


https://github.com/graphdeco-inria/gaussian-splatting/blob/f11001b46c5c73a0a7d553353c898efd68412abe/gaussian_renderer/__init__.py#L95C5-L100C28

```
    # Those Gaussians that were frustum culled or had a radius of 0 were not visible.
    # They will be excluded from value updates used in the splitting criteria.
    return {"render": rendered_image,
            "viewspace_points": screenspace_points,
            "visibility_filter" : radii > 0,
            "radii": radii}
```
