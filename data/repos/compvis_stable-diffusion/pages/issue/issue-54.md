---
title: OOM with Tesla T4 and small images
type: issue
slug: issue-54
createdAt: '2022-08-22T20:06:01Z'
number: 54
state: open
labels: []
author: oconnoob
assignees: []
comments: 14
created_at: '2022-08-22T20:06:01Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/54'
---
# OOM with Tesla T4 and small images

**State**: open | **Labels**: none
**Author**: oconnoob | **Comments**: 14

Hi there,

I'm running into OOM error using a Tesla T4 on GCP Ubuntu 18.04 using the v1.4 checkpoint. I see `Global seed set to 42` and `Loading model from sd-v1-4.ckpt` followed by `killed`, even when I tried making the images 128x128 and then 32x32 and finally 2x2.

Any tips for figuring out what the issue is would be greatly appreciated!
