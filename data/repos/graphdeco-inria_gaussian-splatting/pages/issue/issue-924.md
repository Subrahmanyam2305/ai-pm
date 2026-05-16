---
title: 'TypeError: __new__() missing 1 required positional argument: ''projmatrix_raw'''
type: issue
slug: issue-924
createdAt: '2024-08-05T10:45:18Z'
number: 924
state: open
labels: []
author: jianchaoci
assignees: []
comments: 3
created_at: '2024-08-05T10:45:18Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/924'
---
# TypeError: __new__() missing 1 required positional argument: 'projmatrix_raw'

**State**: open | **Labels**: none
**Author**: jianchaoci | **Comments**: 3

I got this error when training the network. I got colmap data set already, it works well. But when start training, I got this error.
Traceback (most recent call last):
  File "train.py", line 219, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 86, in training
    render_pkg = render(viewpoint_cam, gaussians, pipe, bg)
  File "/home/jianchao/git_opensource_pro/gaussian-splatting/gaussian_renderer/__init__.py", line 37, in render
    raster_settings = GaussianRasterizationSettings(
TypeError: __new__() missing 1 required positional argument: 'projmatrix_raw'
