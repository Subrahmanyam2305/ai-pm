---
title: 'CUDA driver initialization failed, you might not have a CUDA gpu.'
type: issue
slug: issue-94
createdAt: '2022-08-25T19:20:26Z'
number: 94
state: open
labels: []
author: MojoJojo43
assignees: []
comments: 10
created_at: '2022-08-25T19:20:26Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/94'
---
# CUDA driver initialization failed, you might not have a CUDA gpu.

**State**: open | **Labels**: none
**Author**: MojoJojo43 | **Comments**: 10

Hi, I'm new to all of this so please bear with me. 

When I run nvidia-smi in conda to see if cuda is installed, I get back:

 `NVIDIA-SMI 426.78       Driver Version: 426.78       CUDA Version: 10.1`

However I keep receiving the,

`RuntimeError: CUDA driver initialization failed, you might not have a CUDA gpu.`

whenever I try to run Diffusion.

I was thinking that since the environment was downloading the cudatoolkit version 11.3 (or something) that maybe my version of cuda isn't sufficient enough. Like I said, no idea what I am talking about so hopefully someone much smarter will be able to glean something from this :-)

UPDATE

I checked the cuda toolkit version with the nvcc -V command and it says:

```
nvcc: NVIDIA (R) Cuda compiler driver
Copyright (c) 2005-2021 NVIDIA Corporation
Built on Sun_Mar_21_19:24:09_Pacific_Daylight_Time_2021
Cuda compilation tools, release 11.3, V11.3.58
Build cuda_11.3.r11.3/compiler.29745058_0
```
So I am not sure why it still says I might not have a cuda GPU.

