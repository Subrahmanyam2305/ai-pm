---
title: Why does the batch_size in unet double during runtime?
type: issue
slug: issue-701
createdAt: '2023-04-18T04:04:36Z'
number: 701
state: open
labels: []
author: Neyleer
assignees: []
comments: 0
created_at: '2023-04-18T04:04:36Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/701'
---
# Why does the batch_size in unet double during runtime?

**State**: open | **Labels**: none
**Author**: Neyleer | **Comments**: 0

I want to extract the attention_map of each layer, and I found that the batch_size of attention_map doubles. Thus, I found out that the batch_size in unet will be doubled than what I set.
