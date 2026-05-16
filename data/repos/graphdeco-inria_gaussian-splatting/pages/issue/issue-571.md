---
title: 'When increasing gaussian scales, the rendering image disappear ...'
type: issue
slug: issue-571
createdAt: '2023-12-23T12:28:02Z'
number: 571
state: closed
labels: []
author: conallwang
assignees: []
comments: 1
created_at: '2023-12-23T12:28:02Z'
closed_at: '2023-12-25T04:39:40Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/571'
---
# When increasing gaussian scales, the rendering image disappear ...

**State**: closed | **Labels**: none
**Author**: conallwang | **Comments**: 1

I have solved the problem in #570, but stucked in another issue.

The thing is that I initialize 3DGS using 676 points. All point properties are initialized as [gaussian_model.py](https://github.com/graphdeco-inria/gaussian-splatting/blob/main/scene/gaussian_model.py#L124-L147). Using extrinsics and intrinsics matrix provided by my dataset, I can render reasonable images with code:
```
rendered_image, radii = rasterizer(
        means3D=means3D,
        means2D=means2D,
        shs=shs,
        colors_precomp=colors_precomp,
        opacities=opacity,
        scales=scales * 0.05,
        rotations=rotations,
        cov3D_precomp=cov3D_precomp,
    )
```
But when I **change the multiplier of scales from 0.05 to 0.07**, the rendering image disappeared! Does anyone know why?

If the multiplier of scales is less than 0.05, the rendering image is correct.
If the multiplier of scales is greater than 0.07, the rendering image disappears.

