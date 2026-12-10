---
title: 'CUDA out of memory issue '
type: issue
slug: issue-620
createdAt: '2023-02-18T11:47:51Z'
number: 620
state: open
labels: []
author: randomuser11956
assignees: []
comments: 1
created_at: '2023-02-18T11:47:51Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/620'
---
# CUDA out of memory issue 

**State**: open | **Labels**: none
**Author**: randomuser11956 | **Comments**: 1

OutOfMemoryError: CUDA out of memory. Tried to allocate 1.76 GiB (GPU 0; 10.00 GiB total capacity; 7.55 GiB already allocated; 55.23 MiB free; 7.75 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation. See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF

So after some use of the ai i get this error and i can't generate new images or edit the one that i currently have, i can't even upscale them. What can i do to fix this issue?
edit: saw this happens a lot when i try to upscale, using windows 10
