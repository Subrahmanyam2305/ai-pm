---
title: Plain green images generated
type: issue
slug: issue-69
createdAt: '2022-08-23T16:11:42Z'
number: 69
state: open
labels: []
author: pedropachecog
assignees: []
comments: 28
created_at: '2022-08-23T16:11:42Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/69'
---
# Plain green images generated

**State**: open | **Labels**: none
**Author**: pedropachecog | **Comments**: 28

It runs well, but it generates images where all pixels are the same shade of green, specifically #007B00. 

In the basujindal repo, changing the default from autocast to full in txt2img.py fixes this problem. I did it in the file in scripts/orig_scripts but it didn't make a difference.

Whenever I run dream.py with --full_precision it runs out of memory. I have 6 GB of VRAM.


