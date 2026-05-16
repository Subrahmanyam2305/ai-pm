---
title: 'RuntimeError: numel: integer multiplication overflow'
type: issue
slug: issue-24
createdAt: '2023-07-13T06:29:47Z'
number: 24
state: closed
labels: []
author: HrsPythonix
assignees: []
comments: 10
created_at: '2023-07-13T06:29:47Z'
closed_at: '2023-07-15T18:30:19Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/24'
---
# RuntimeError: numel: integer multiplication overflow

**State**: closed | **Labels**: none
**Author**: HrsPythonix | **Comments**: 10

During Training
```
anaconda3/envs/gaussian_splatting/lib/python3.7/site-packages/diff_gaussian_rasterization/__init__.py", line 78, in forward
    num_rendered, color, radii, geomBuffer, binningBuffer, imgBuffer = _C.rasterize_gaussians(*args)
RuntimeError: numel: integer multiplication overflow
Training progress:  18%|██████████                                              | 17940/100000 [1:36:57<7:23:31,  3.08it/s, Loss=0.0742834]
```
Any idea how to solve this?
