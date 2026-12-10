---
title: TRAIN STABLE DIFUSSION WITH LESS THAN 8GB vRAM ??
type: issue
slug: issue-460
createdAt: '2022-11-06T23:52:24Z'
number: 460
state: open
labels: []
author: Mastehlick
assignees: []
comments: 4
created_at: '2022-11-06T23:52:24Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/460'
---
# TRAIN STABLE DIFUSSION WITH LESS THAN 8GB vRAM ??

**State**: open | **Labels**: none
**Author**: Mastehlick | **Comments**: 4

I've been trying to train my Stable Diffusion with my own pictures, using a hypernetwork link. I know that i need at least 8gb on graphic card. But i only have 6gb of a RTX 2060. This issue appears on my CMD when i try to train hypernetwork:  

**RuntimeError: CUDA out of memory. Tried to allocate 512.00 MiB (GPU 0; 6.00 GiB total capacity; 4.12 GiB already allocated; 0 bytes free; 4.88 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF_**

Here are the settings that i use in train tab: Hypernetwork Learning rate: 0.00005/512x512/Max steps 2000/ Save an image to log directory 100/ Save a copy of embedding to log directory 100.

Can anyone show me a way to train my Stable Diffusion with only 6gb Vram?? 

