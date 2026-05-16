---
title: CUDA error while running
type: issue
slug: issue-23
createdAt: '2023-07-13T03:44:20Z'
number: 23
state: closed
labels: []
author: ibrahimrazu
assignees: []
comments: 38
created_at: '2023-07-13T03:44:20Z'
closed_at: '2023-10-21T14:23:59Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/23'
---
# CUDA error while running

**State**: closed | **Labels**: none
**Author**: ibrahimrazu | **Comments**: 38

Hi, 
Thanks a lot for sharing your great work. I've built the environment properly and while running the tanks and temples dataset, getting following error: 

Training progress:   0%|                            | 0/30000 [00:00<?, ?it/s]Traceback (most recent call last):
  File "train.py", line 204, in <module>
    training(lp.extract(args), op.extract(args), pp.extract(args), args.test_iterations, args.save_iterations)
  File "train.py", line 81, in training
    loss = (1.0 - opt.lambda_dssim) * Ll1 + opt.lambda_dssim * (1.0 - ssim(image, gt_image))
  File "/media/sdc/merf_research/gaussian_mixture/gaussian-splatting/utils/loss_utils.py", line 38, in ssim
    window = window.cuda(img1.get_device())
RuntimeError: CUDA error: an illegal memory access was encountered
CUDA kernel errors might be asynchronously reported at some other API call,so the stacktrace below might be incorrect.
For debugging consider passing CUDA_LAUNCH_BLOCKING=1.

Any idea how to resolve? My environment matches exactly with your repo
