---
title: Question regarding random seeds
type: issue
slug: issue-22
createdAt: '2022-08-15T21:18:17Z'
number: 22
state: open
labels: []
author: lstein
assignees: []
comments: 6
created_at: '2022-08-15T21:18:17Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/22'
---
# Question regarding random seeds

**State**: open | **Labels**: none
**Author**: lstein | **Comments**: 6

I've been writing an interactive version of txt2img.py that minics the behaviour of the discord bot. What I can't figure out is how to retrieve the individual random seeds for multiple sampled images? Does anyone know how this is done?

I notice that there are two ways of generating multiple images in the original txt2img.py, either using --n_iter or --n_samples. The latter is faster, but with the first I can set a new random seed between each image, which I think allows me to reproduce the behavior of the bot. Can someone advise on what the difference between these options is?
