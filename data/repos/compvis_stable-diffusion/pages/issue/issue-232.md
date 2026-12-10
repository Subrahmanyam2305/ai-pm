---
title: 'Help: Cuda Out of Memory with NVidia 3080 with 10GB VRAM'
type: issue
slug: issue-232
createdAt: '2022-09-08T21:08:25Z'
number: 232
state: open
labels: []
author: tamueller
assignees: []
comments: 6
created_at: '2022-09-08T21:08:25Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/232'
---
# Help: Cuda Out of Memory with NVidia 3080 with 10GB VRAM

**State**: open | **Labels**: none
**Author**: tamueller | **Comments**: 6

Hi,
I just installed stable-diffusion using this tutorial: https://www.howtogeek.com/830179/how-to-run-stable-diffusion-on-your-pc-to-generate-ai-images/ using [sd-v1-4.ckpt](https://huggingface.co/CompVis/stable-diffusion-v-1-4-original/resolve/main/sd-v1-4.ckpt)

When I start it, I get: 
RuntimeError: CUDA out of memory. Tried to allocate 512.00 MiB (GPU 0; 10.00 GiB total capacity; 7.13 GiB already allocated; 0 bytes free; 7.73 GiB reserved in total by PyTorch) If reserved memory is >> allocated memory try setting max_split_size_mb to avoid fragmentation.  See documentation for Memory Management and PYTORCH_CUDA_ALLOC_CONF

(I used --plms --n_iter 5 --n_samples 1)

I installed NVITop, and it says 540MiB / 10240 MiB before I start the script, and I closed everything that consumed VRAM.
The max I can run is 384x384, where I get 8810 MiB / 10240MiB used.

I tried to remove the NSFW filter to save some VRAM, but with no effect on the memory usage. (I still use 8802MiB, is it really only 2MiB difference?)

I know that there is an optimized version that trades VRAM usage for speed, but since I actually have 10GB of VRAM, I'd like to use the normal version, which "should" run on 3080 with 10GB, shouldn't it?


