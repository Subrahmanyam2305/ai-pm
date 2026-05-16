---
title: 'OSError: [Errno 98] Address already in use'
type: issue
slug: issue-456
createdAt: '2023-11-10T10:01:35Z'
number: 456
state: closed
labels: []
author: JunyongPark97
assignees: []
comments: 1
created_at: '2023-11-10T10:01:35Z'
closed_at: '2024-02-10T00:09:29Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/456'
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
