---
title: 'CUDA error: an illegal memory access was encountered'
type: issue
slug: issue-660
createdAt: '2024-02-17T01:37:39Z'
number: 660
state: open
labels: []
author: nopQAQ
assignees: []
comments: 15
created_at: '2024-02-17T01:37:39Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/660'
---
# CUDA error: an illegal memory access was encountered

**State**: open | **Labels**: none
**Author**: nopQAQ | **Comments**: 15

Hi,
Thanks a lot for sharing your great work. 
I've built the environment properly and while running the DTU dataset, I try to use the rasterization to render the image. But I got following error: 
Traceback (most recent call last):
  File "train.py", line 225, in <module>
    main()
  File "train.py", line 150, in main
    train_epoch(config,
  File "/root/autodl-tmp/idea/scripts/trainer.py", line 94, in train_epoch
    image = render(view, pc, background, config, device)["render"].cuda()
  File "/root/autodl-tmp/idea/gaussian_renderer/__init__.py", line 80, in render
    "visibility_filter" : radii > 0,
RuntimeError: CUDA error: an illegal memory access was encountered
Compile with `TORCH_USE_CUDA_DSA` to enable device-side assertions.
Any idea how to resolve? 

My system & settings:
RTX3090
Linux 20.04

I hope I can get some solution for this problem!

Thank you.
