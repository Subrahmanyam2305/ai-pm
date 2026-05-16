---
title: 'RuntimeError: Storage size calculation overflowed with sizes=[-2139761793]'
type: issue
slug: issue-28
createdAt: '2023-07-13T12:17:51Z'
number: 28
state: closed
labels: []
author: henrypearce4D
assignees: []
comments: 8
created_at: '2023-07-13T12:17:51Z'
closed_at: '2023-07-15T18:29:05Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/28'
---
# RuntimeError: Storage size calculation overflowed with sizes=[-2139761793]

**State**: closed | **Labels**: none
**Author**: henrypearce4D | **Comments**: 8

```
traceback (most recent call last):
  File "train.py", line 204, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations)
  File "train.py", line 75, in training
    render_pkg = render(viewpoint_cam, gaussians, pipe, background)
  File "C:\gaussian-splatting\gaussian_renderer\__init__.py", line 92, in render
    cov3D_precomp = cov3D_precomp)
  File "C:\Users\admin\.conda\envs\gaussian_splatting\lib\site-packages\torch\nn\modules\module.py", line 1130, in _call_impl
    return forward_call(*input, **kwargs)
  File "C:\Users\admin\.conda\envs\gaussian_splatting\lib\site-packages\diff_gaussian_rasterization\__init__.py", line 194, in forward
    raster_settings,
  File "C:\Users\admin\.conda\envs\gaussian_splatting\lib\site-packages\diff_gaussian_rasterization\__init__.py", line 37, in rasterize_gaussians
    raster_settings,
  File "C:\Users\admin\.conda\envs\gaussian_splatting\lib\site-packages\diff_gaussian_rasterization\__init__.py", line 78, in forward
    num_rendered, color, radii, geomBuffer, binningBuffer, imgBuffer = _C.rasterize_gaussians(*args)
RuntimeError: Storage size calculation overflowed with sizes=[-2139761793]
Training progress:  20%|████████                                | 6020/30000 [30:05<1:59:53,  3.33it/s, Loss=0.0507467]
```

Running 56 of 3450 x 5180 images with -r 1.
Using a6000 with 48gb, is there anyway to calculate the limit of whats possible to run to which iteration?
