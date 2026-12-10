---
title: Slower speed then original branch
type: issue
slug: issue-125
createdAt: '2022-08-30T01:33:27Z'
number: 125
state: closed
labels: []
author: PotatoHate
assignees: []
comments: 1
created_at: '2022-08-30T01:33:27Z'
closed_at: '2022-08-30T03:36:44Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/125'
---
# Slower speed then original branch

**State**: closed | **Labels**: none
**Author**: PotatoHate | **Comments**: 1

Edit: using optimizedSD/optimized_txt2img.py

**Optimized branch with** `--seed 27 --n_iter 1 --n_samples 1 --ddim_steps 50`

![image](https://user-images.githubusercontent.com/10143526/187327759-2ee335c9-b69a-4b77-b552-162d2e9fdd5a.png)

**Original branch with same settings and it produces same output image but it does it 8 times faster:**

![image](https://user-images.githubusercontent.com/10143526/187327979-4572fc83-4a47-4128-8904-0d5475e483f6.png)

Running on 3090

