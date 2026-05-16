---
title: CUDA out of memory when loading from .ply
type: issue
slug: issue-608
createdAt: '2024-01-12T00:27:35Z'
number: 608
state: closed
labels: []
author: tehMazz
assignees: []
comments: 3
created_at: '2024-01-12T00:27:35Z'
closed_at: '2024-01-12T13:03:29Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/608'
---
# CUDA out of memory when loading from .ply

**State**: closed | **Labels**: none
**Author**: tehMazz | **Comments**: 3

I am trying to start a training from an already trained model of 30000 iters, but I cannot even pass the first call of 
   
```
    rendered_image, radii = rasterizer(
        means3D=means3D.float(),
        means2D=means2D,
        shs=shs,
        colors_precomp=None,
        opacities=opacity,
        scales=scales,
        rotations=rotations,
        cov3D_precomp=None,
    )
```

since I go out of memory.

The normal training from scratch of the model works just fine and never gives problems.
Any idea why this could be happening?

```
    render_pkg = render(viewpoint_cam, gaussians, pipe, background, itr=iteration)
  File "/workspace/gaussian_renderer/render_irene.py", line 95, in render
    rendered_image, radii = rasterizer(
  File "/usr/local/lib/python3.8/dist-packages/torch/nn/modules/module.py", line 1423, in _call_impl
    return forward_call(*input, **kwargs)
  File "/usr/local/lib/python3.8/dist-packages/diff_gaussian_rasterization/__init__.py", line 210, in forward
    return rasterize_gaussians(
  File "/usr/local/lib/python3.8/dist-packages/diff_gaussian_rasterization/__init__.py", line 32, in rasterize_gaussians
    return _RasterizeGaussians.apply(
  File "/usr/local/lib/python3.8/dist-packages/diff_gaussian_rasterization/__init__.py", line 90, in forward
    raise ex
  File "/usr/local/lib/python3.8/dist-packages/diff_gaussian_rasterization/__init__.py", line 86, in forward
    num_rendered, color, radii, geomBuffer, binningBuffer, imgBuffer = _C.rasterize_gaussians(*args)
torch.cuda.OutOfMemoryError: CUDA out of memory. Tried to allocate 52.32 GiB (GPU 0; 23.68 GiB total capacity; 2.08 GiB already allocated; 20.77 GiB free; 2.21 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF
```

I also if I do render.py for that model, I get no problems and everything works just fine.

I attached the snapshop_fw.dump.
[snapshot.zip](https://github.com/graphdeco-inria/gaussian-splatting/files/13910060/snapshot.zip)

Thank you really much :)
