---
title: Is it necessary to train with a very high graphics card to be able to train
type: issue
slug: issue-393
createdAt: '2022-10-17T03:43:06Z'
number: 393
state: open
labels: []
author: zhenzi0322
assignees: []
comments: 2
created_at: '2022-10-17T03:43:06Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/393'
---
# Is it necessary to train with a very high graphics card to be able to train

**State**: open | **Labels**: none
**Author**: zhenzi0322 | **Comments**: 2


When training with four p40 graphics cards, the following error is always reported.

> `RuntimeError: CUDA out of memory. Tried to allocate 86.00 MiB (GPU 0; 23.88 GiB total capacity; 22.90 GiB already allocated; 76.25 MiB free; 23.12 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF`
