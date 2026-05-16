---
title: CUDA error in _C.rasterize_gaussians(*args)
type: issue
slug: issue-461
createdAt: '2023-11-11T08:26:37Z'
number: 461
state: open
labels: []
author: chiehwangs
assignees: []
comments: 9
created_at: '2023-11-11T08:26:37Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/461'
---
# CUDA error in _C.rasterize_gaussians(*args)

**State**: open | **Labels**: none
**Author**: chiehwangs | **Comments**: 9

When running code, I encountered this issue that seems to occur in the **rasterizer.** 

Is there any good solution or info for it ?

```Training progress:   2%|█▌                                                                                                      | 600/40000 [00:11<10:31, 62.37it/s, Loss=0.1793948, L1loss=0.201340, ssim=0.227071]Traceback (most recent call last):
  File "train.py", line 296, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.is_debug)
  File "train.py", line 111, in training
    render_pkg_re = render(viewpoint_cam, gaussians, grid, pipe, background, d_xyz, d_rotation, d_scaling, iteration)
  File "/media/data1/Gaussians/Gaussians/gaussian_renderer/__init__.py", line 129, in render
    cov3D_precomp=cov3D_precomp)
  File "/home/anaconda3/envs/gaussian_env/lib/python3.7/site-packages/torch/nn/modules/module.py", line 1130, in _call_impl
    return forward_call(*input, **kwargs)
  File "/home/anaconda3/envs/gaussian_env/lib/python3.7/site-packages/diff_gaussian_rasterization/__init__.py", line 219, in forward
    raster_settings, 
  File "/home/anaconda3/envs/gaussian_env/lib/python3.7/site-packages/diff_gaussian_rasterization/__init__.py", line 41, in rasterize_gaussians
    raster_settings,
  File "/home/anaconda3/envs/gaussian_env/lib/python3.7/site-packages/diff_gaussian_rasterization/__init__.py", line 92, in forward
    num_rendered, color, depth, radii, geomBuffer, binningBuffer, imgBuffer = _C.rasterize_gaussians(*args)
RuntimeError: CUDA error: invalid configuration argument
CUDA kernel errors might be asynchronously reported at some other API call,so the stacktrace below might be incorrect.
For debugging consider passing CUDA_LAUNCH_BLOCKING=1.
```
