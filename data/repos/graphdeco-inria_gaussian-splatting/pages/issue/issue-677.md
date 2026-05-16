---
title: I get train.py errors in line 219 and 92 and the training stops
type: issue
slug: issue-677
createdAt: '2024-02-27T14:41:17Z'
number: 677
state: open
labels: []
author: kencessna
assignees: []
comments: 8
created_at: '2024-02-27T14:41:17Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/677'
---
# I get train.py errors in line 219 and 92 and the training stops

**State**: open | **Labels**: none
**Author**: kencessna | **Comments**: 8

Hi,  I set up 2 different Computer and both work fine until this point. No matter what input I choose, I`ll always get the following:

Optimizing
Output folder: ./output/40f86172-f [27/02 15:14:32]
Tensorboard not available: not logging progress [27/02 15:14:32]
Reading camera 2/2 [27/02 15:14:33]
Converting point3d.bin to .ply, will happen only the first time you open the scene. [27/02 15:14:33]
Loading Training Cameras [27/02 15:14:33]
Loading Test Cameras [27/02 15:14:58]
Number of points at initialisation :  1059 [27/02 15:14:58]
Training progress:   0%|                                                                     | 0/30000 [00:00<?, ?it/s]Traceback (most recent call last):
  File "train.py", line 219, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpoint, args.debug_from)
  File "train.py", line 92, in training
    loss = (1.0 - opt.lambda_dssim) * Ll1 + opt.lambda_dssim * (1.0 - ssim(image, gt_image))
TypeError: unsupported operand type(s) for -: 'float' and 'NoneType'
Training progress:   0%|

I really need help, thanks, Can
