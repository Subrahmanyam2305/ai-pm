---
title: 'Error: CUDA out of memory'
type: issue
slug: issue-782
createdAt: '2023-08-07T18:15:59Z'
number: 782
state: open
labels: []
author: Soosaaas
assignees: []
comments: 0
created_at: '2023-08-07T18:15:59Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/782'
---
# Error: CUDA out of memory

**State**: open | **Labels**: none
**Author**: Soosaaas | **Comments**: 0

When editing images with a resolution higher than 512x512 (in some cases, only 300x300 is possible depending on the model), I encounter the following error message:

"CUDA out of memory. Tried to allocate 19.80 GiB (GPU 0; 8.00 GiB total capacity; 2.65 GiB already allocated; 3.23 GiB free; 2.68 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation. See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF."

I have already found some posts about this, but they do not help me because I do not understand how to adjust settings in Python.
How can I use a resolution like 2048x2048 with my 8 GiB GPU memory?
I wouldn't mind having longer loading times, but it doesn't even get to that point.
I am using StableDiffusion with automatic 1111 and the model is sd_xl.
