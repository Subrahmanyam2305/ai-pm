---
title: Slow Training/VRAM Calculator
type: issue
slug: issue-116
createdAt: '2023-08-23T21:35:38Z'
number: 116
state: closed
labels: []
author: kllgjc
assignees: []
comments: 2
created_at: '2023-08-23T21:35:38Z'
closed_at: '2023-08-24T21:30:35Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/116'
---
# Slow Training/VRAM Calculator

**State**: closed | **Labels**: none
**Author**: kllgjc | **Comments**: 2

Hello
TL/DR is there a way to calculate the amount of GPU VRAM required for training based on number of images and resolution?

I have been running some tests and trained a scene with 365 images at 3840x2160 reolution. initially they were downsampled at 1600x900 and it ran smoothly, albeit not the best output. I then rotated and reran at 1600x2844. This one is getting stuck at ~5800 iterations. I notice when it was loaded onto my GPU the total VRAM was about 22.1/24 GB, and estimated training time about an hour, but then it started spilling over to my "shared GPU memory" while it was training, and slows down significantly (~20 hours). 

I know I can specify loading it onto the CPU, but I would prefer knowing before training starts how to know if this would be necessary, and also to initially input the proper number of images when running the SfM pipeline so I might not have to use CPU.
