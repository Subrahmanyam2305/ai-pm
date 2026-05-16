---
title: CUDA out of memory
type: issue
slug: issue-890
createdAt: '2024-07-16T04:15:33Z'
number: 890
state: open
labels: []
author: cjw1005
assignees: []
comments: 3
created_at: '2024-07-16T04:15:33Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/890'
---
# CUDA out of memory

**State**: open | **Labels**: none
**Author**: cjw1005 | **Comments**: 3

Optimizing data/truck/output
Output folder: data/truck/output [16/07 12:09:31]
Tensorboard not available: not logging progress [16/07 12:09:31]
Reading camera 251/251 [16/07 12:09:43]
Loading Training Cameras [16/07 12:09:43]
Loading Test Cameras [16/07 12:09:53]
Number of points at initialisation :  136029 [16/07 12:09:53]
Training progress:   0%|                                                                                                           | 0/30000 [00:00<?, ?it/s]
Traceback (most recent call last):
  File "train.py", line 226, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations, args.checkpoint_iterations, args.start_checkpo
int, args.debug_from)
  File "train.py", line 123, in training
    gaussians.add_densification_stats(viewspace_point_tensor, visibility_filter)
  File "/home/jwcui/gaussian-splatting/scene/gaussian_model.py", line 406, in add_densification_stats
    self.xyz_gradient_accum[update_filter] += torch.norm(viewspace_point_tensor.grad[update_filter,:2], dim=-1, keepdim=True)
RuntimeError: CUDA out of memory. Tried to allocate 7.94 GiB (GPU 0; 23.67 GiB total capacity; 13.48 GiB already allocated; 4.58 GiB free; 17.59 GiB reserved
 in total by PyTorch)
Training progress:   0%|                                                                                                           | 0/30000 [00:00<?, ?it/s]
I used the official dataset.
