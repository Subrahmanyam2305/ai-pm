---
title: 'missing 1 required positional argument: ''projmatrix_raw'''
type: issue
slug: issue-944
createdAt: '2024-08-25T03:40:55Z'
number: 944
state: open
labels: []
author: yemiaoxuan
assignees: []
comments: 0
created_at: '2024-08-25T03:40:55Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/944'
---
# missing 1 required positional argument: 'projmatrix_raw'

**State**: open | **Labels**: none
**Author**: yemiaoxuan | **Comments**: 0

I have installed diff-gaussian-rasterization and simple-knn under the submodules folder, but I still encounter errors when running
Loading Test Cameras [25/08 11:35:05]
Number of points at initialisation :  28332 [25/08 11:35:05]
Training progress:   0%|                                                                     | 0/30000 [00:00<?, ?it/s]Traceback (most recent call last):
  File "train.py", line 219, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 86, in training
    render_pkg = render(viewpoint_cam, gaussians, pipe, bg)
  File "E:\xiangmu\gaussian-splatting\gaussian_renderer\__init__.py", line 48, in render
    debug=pipe.debug
TypeError: __new__() missing 1 required positional argument: 'projmatrix_raw'
Training progress:   0%|                                                                     | 0/30000 [00:00<?, ?it/s]
I would like to know how to resolve this issue, please
