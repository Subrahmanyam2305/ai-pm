---
title: 'ValueError: too many values to unpack (expected 2)'
type: issue
tags:
  - issue
---
# ValueError: too many values to unpack (expected 2)

**State**: closed | **Labels**: none
**Author**: ikikiw | **Comments**: 2

I got an error when run train.py. 

> (gaussian_splatting) xxx@ubun:~/code/3DGS/gaussian-splatting-main$ python train.py -s data/tandt/truck
Optimizing 
Output folder: ./output/30d95fb8-9 [19/09 16:29:22]
Tensorboard not available: not logging progress [19/09 16:29:22]
Reading camera 251/251 [19/09 16:29:24]
Loading Training Cameras [19/09 16:29:24]
Loading Test Cameras [19/09 16:29:29]
Number of points at initialisation :  136029 [19/09 16:29:29]
Training progress:   0%|                                                                                                                                                                                                                                                                | 0/30000 [00:00<?, ?it/s]
Traceback (most recent call last):
  File "train.py", line 219, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 86, in training
    render_pkg = render(viewpoint_cam, gaussians, pipe, bg)
  File "/home/wangbeibei/code/DeepLearing_test/3DGS/gaussian-splatting-main/gaussian_renderer/__init__.py", line 93, in render
    cov3D_precomp = cov3D_precomp)
ValueError: too many values to unpack (expected 2)
Training progress:   0%|                                                                                                                                                                                                                                                                 | 0/30000 [00:00<?, ?it/s]


I really need some help, thanks！ >_<



