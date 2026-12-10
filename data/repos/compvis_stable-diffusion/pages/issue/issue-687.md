---
title: 'Could not allocate tensor with, RX480 8GB'
type: issue
slug: issue-687
createdAt: '2023-04-05T09:42:37Z'
number: 687
state: closed
labels: []
author: Kerber0ss
assignees: []
comments: 1
created_at: '2023-04-05T09:42:37Z'
closed_at: '2023-04-06T10:05:41Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/687'
---
# Could not allocate tensor with, RX480 8GB

**State**: closed | **Labels**: none
**Author**: Kerber0ss | **Comments**: 1

Hello, i have AMD RX480 with 8GB memory.
Run with this manual on Windows https://github.com/AUTOMATIC1111/stable-diffusion-webui/wiki/Install-and-Run-on-AMD-GPUs
model sd-v1-4.ckpt
But get these Warning at start:
```
Warning: experimental graphic memory optimization is disabled due to gpu vendor. Currently this optimization is only available for AMDGPUs.
Disabled experimental graphic memory optimizations.
Interrogations are fallen back to cpu. This doesn't affect on image generation. But if you want to use interrogate (CLIP or DeepBooru), check out this issue: https://github.com/lshqqytiger/stable-diffusion-webui-directml/issues/10
Warning: caught exception 'Torch not compiled with CUDA enabled', memory monitor disabled
No module 'xformers'. Proceeding without it.
```

And these error at 50% Generate

```
RuntimeError: Could not allocate tensor with 9850880 bytes. There is not enough GPU video memory available!
```
Run with this flags
```
COMMANDLINE_ARGS=--precision full --no-half
```
or without, error persist.
How to fix this? 
