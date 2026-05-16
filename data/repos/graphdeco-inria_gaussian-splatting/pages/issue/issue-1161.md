---
title: Completely black rendering images
type: issue
slug: issue-1161
createdAt: '2025-02-13T06:30:45Z'
number: 1161
state: closed
labels: []
author: ScienceLi1125
assignees: []
comments: 3
created_at: '2025-02-13T06:30:45Z'
closed_at: '2025-04-02T14:03:03Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1161'
---
# Completely black rendering images

**State**: closed | **Labels**: none
**Author**: ScienceLi1125 | **Comments**: 3

I reproduced this project a year ago, and it ran successfully and achieved great results.

However, when I reproduced this project again, It didn't work as I expected. I found that the loss function of the training process did not decrease, and the PSNR was very low (about 7 to 9). Then, when I rendered the image after training, the rendered images was completely black (RGB 000).

Why did this happen? I tried the solution in [Loss not significantly decreasing #1050](https://github.com/graphdeco-inria/gaussian-splatting/issues/1050): `git submodule update --init --recursive --remote`, but it didn't work.
