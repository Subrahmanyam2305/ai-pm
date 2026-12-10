---
title: Unable to specify save frequency
type: issue
slug: issue-357
createdAt: '2022-10-06T08:51:09Z'
number: 357
state: open
labels: []
author: monsieurpooh
assignees: []
comments: 2
created_at: '2022-10-06T08:51:09Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/357'
---
# Unable to specify save frequency

**State**: open | **Labels**: none
**Author**: monsieurpooh | **Comments**: 2

In VQGAN there was a "save_every" arg where it would save the image to disk after each k iterations. There doesn't seem to be this feature here; I thought it was n_iter but that just starts new ones from scratch.
