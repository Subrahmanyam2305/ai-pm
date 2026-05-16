---
title: 'OSError: [Errno 98] Address already in use'
type: issue
tags:
  - issue
---
# OSError: [Errno 98] Address already in use

**State**: closed | **Labels**: none
**Author**: JunyongPark97 | **Comments**: 1

I have multiple GPUs, and I want to run multiple training processes simultaneously using the CUDA_VISIBLE_DEVICES option. However, when I try to run one train.py on CUDA_VISIBLE_DEVICES=0 and another train.py on CUDA_VISIBLE_DEVICES=1, I encounter the following error. How can I resolve this issue?


> Traceback (most recent call last):
  File "train.py", line 214, in <module>
    network_gui.init(args.ip, args.port)
  File "/research/gaussian-splatting/gaussian_renderer/network_gui.py", line 30, in init
    listener.bind((host, port))
OSError: [Errno 98] Address already in use
