---
title: >-
  CUDA error: unspecified launch failure after using Interrogate DeepBooru
  feature several times
type: issue
slug: issue-381
createdAt: '2022-10-13T04:18:04Z'
number: 381
state: closed
labels: []
author: Party4Bread
assignees: []
comments: 1
created_at: '2022-10-13T04:18:04Z'
closed_at: '2022-10-13T05:59:32Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/381'
---
# CUDA error: unspecified launch failure after using Interrogate DeepBooru feature several times

**State**: closed | **Labels**: none
**Author**: Party4Bread | **Comments**: 1

After using `Interrogate DeepBooru` feature several times on img2img module, using generation will lead to following error
```
Traceback (most recent call last):
  File "/home/ubuntu/stable-diffusion-webui/modules/ui.py", line 184, in f
    res = list(func(*args, **kwargs))
  File "/home/ubuntu/stable-diffusion-webui/webui.py", line 50, in f
    devices.torch_gc()
  File "/home/ubuntu/stable-diffusion-webui/modules/devices.py", line 25, in torch_gc
    torch.cuda.empty_cache()
  File "/home/ubuntu/envs/testenv/lib/python3.10/site-packages/torch/cuda/memory.py", line 121, in empty_cache
    torch._C._cuda_emptyCache()
```
