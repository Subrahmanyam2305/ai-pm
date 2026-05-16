---
title: I keep getting the following error when i train
type: issue
slug: issue-1032
createdAt: '2024-10-27T07:08:46Z'
number: 1032
state: open
labels: []
author: T-err
assignees: []
comments: 4
created_at: '2024-10-27T07:08:46Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1032'
---
# I keep getting the following error when i train

**State**: open | **Labels**: none
**Author**: T-err | **Comments**: 4


raceback (most recent call last):
  File "D:\working\research\gaussian-splatting\train.py", line 282, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "D:\working\research\gaussian-splatting\train.py", line 111, in training
    render_pkg = render(viewpoint_cam, gaussians, pipe, bg, use_trained_exp=dataset.train_test_exp, separate_sh=SPARSE_ADAM_AVAILABLE)
  File "D:\working\research\gaussian-splatting\gaussian_renderer\__init__.py", line 36, in render
    raster_settings = GaussianRasterizationSettings(
TypeError: GaussianRasterizationSettings.__new__() got an unexpected keyword argument 'antialiasing'
Training progress:   0%|       
