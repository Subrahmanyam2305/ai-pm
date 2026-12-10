---
title: Calculation of timesteps for img2img tasks.
type: issue
slug: issue-845
createdAt: '2024-04-15T17:04:08Z'
number: 845
state: open
labels: []
author: okaris
assignees: []
comments: 0
created_at: '2024-04-15T17:04:08Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/845'
---
# Calculation of timesteps for img2img tasks.

**State**: open | **Labels**: none
**Author**: okaris | **Comments**: 0

Coming from the diffusers repo about a discussion about how timesteps are chosen for img2img tasks, I was wondering about the reasons for filtering the timesteps based on strength value vs choosing an initial step based on strength and calculating the timesteps from that.

Please see discussion details here:

https://github.com/huggingface/diffusers/issues/7651
