---
title: Unexpected keyword argument 'antialiasing'
type: issue
slug: issue-1186
createdAt: '2025-03-12T08:42:23Z'
number: 1186
state: open
labels: []
author: yankaiqiao
assignees: []
comments: 9
created_at: '2025-03-12T08:42:23Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1186'
---
# Unexpected keyword argument 'antialiasing'

**State**: open | **Labels**: none
**Author**: yankaiqiao | **Comments**: 9

I encountered an issue while running train.py:
Training progress:   0%|                              | 0/30000 [00:00<?, ?it/s]Traceback (most recent call last):
  File "/home/alyoshka610/code/python/gaussian-splatting/train.py", line 282, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "/home/alyoshka610/code/python/gaussian-splatting/train.py", line 111, in training
    render_pkg = render(viewpoint_cam, gaussians, pipe, bg, use_trained_exp=dataset.train_test_exp, separate_sh=SPARSE_ADAM_AVAILABLE)
  File "/home/alyoshka610/code/python/gaussian-splatting/gaussian_renderer/__init__.py", line 36, in render
    raster_settings = GaussianRasterizationSettings(
TypeError: <lambda>() got an unexpected keyword argument 'antialiasing'
My environment is Ubuntu 22.04, CUDA 11.8, and PyTorch 2.0.0. Does anyone know what might be causing this issue? I noticed that this issue is different from #1032, as I am using the latest version of “diff-gaussian-rasterization“.
