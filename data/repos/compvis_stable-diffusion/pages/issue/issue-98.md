---
title: Regenerate only part of the image
type: issue
slug: issue-98
createdAt: '2022-08-26T10:07:42Z'
number: 98
state: closed
labels: []
author: robinchm
assignees: []
comments: 4
created_at: '2022-08-26T10:07:42Z'
closed_at: '2022-08-30T07:32:48Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/98'
---
# Regenerate only part of the image

**State**: closed | **Labels**: none
**Author**: robinchm | **Comments**: 4

`img2img.py` allows me to tweak the image with a prompt, but only at its entirety. I run into a case that I am generally happy with the generated image, but want to regenerate only a small region of it. I try to erase the region to transparent (saved in png format) I wish to regenerate, then rerun with the same prompt.

However the erased region seems to be treated as black color so the output is not very desirable. With a small strength, the region is turned into a black block; with a large strength, the entire image is regenerated.

May I know whether there is a way to regenerate only part of the image? Thanks a lot.
