---
title: Generating many images create many near duplicate images
type: issue
slug: issue-244
createdAt: '2022-09-09T10:49:06Z'
number: 244
state: closed
labels: []
author: sarmientoj24
assignees: []
comments: 1
created_at: '2022-09-09T10:49:06Z'
closed_at: '2022-09-09T11:29:15Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/244'
---
# Generating many images create many near duplicate images

**State**: closed | **Labels**: none
**Author**: sarmientoj24 | **Comments**: 1

I am using `k_euler_ancestral` with this pseudocode as a change to get a workaround for increasing the variety of images.
It does seem as if they have many near-similar images with very small variations in them

![image](https://user-images.githubusercontent.com/8830319/189333821-e381a359-6d21-4a5a-9109-91eda9377828.png)

```
batch_size = 3 # number of images it can generate at a time

for i in iter:
   seed = seed + 10
   seed_everything(seed)
   
   start_code = torch.random(start code...)

   for sample in data:
       generate(start_code ...)
```

Any insights on how to increase variations?
