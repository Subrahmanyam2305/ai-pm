---
title: Crashes when running on 2nd GPU while a job is already running on 1st
type: issue
slug: issue-298
createdAt: '2022-09-18T19:25:15Z'
number: 298
state: open
labels: []
author: davidmcnabnz
assignees: []
comments: 1
created_at: '2022-09-18T19:25:15Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/298'
---
# Crashes when running on 2nd GPU while a job is already running on 1st

**State**: open | **Labels**: none
**Author**: davidmcnabnz | **Comments**: 1

If a txt2img job is running and using the 1st GPU, then I start a second job to use the 2nd GPU, that job crashes:
```
UNet: Running in eps-prediction mode
Killed
```
I'm running on a Linux based machine with several NVidia GTX 3080 GPUs. The single jobs run fine, but I'd like the ability to have several jobs running concurrently, each using their own GPU.

Any thoughts?

