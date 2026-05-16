---
title: Render without background
type: issue
slug: issue-542
createdAt: '2023-12-11T16:49:38Z'
number: 542
state: open
labels: []
author: LewisBridgeman
assignees: []
comments: 11
created_at: '2023-12-11T16:49:38Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/542'
---
# Render without background

**State**: open | **Labels**: none
**Author**: LewisBridgeman | **Comments**: 11

I am trying to figure out how to return an RGBA image without combining with the solid background colour inside the rasterizer.
I've adjusted the out_color variable to have an extra channel, and in the forward pass (forward.cu) it is simple enough to make the change:

```c++
if (inside)
{
  final_T[pix_id] = T;
  n_contrib[pix_id] = last_contributor;
  for (int ch = 0; ch < CHANNELS; ch++)
	  out_color[ch * H * W + pix_id] = C[ch]; // + T * bg_color[ch];
  out_color[CHANNELS * H * W + pix_id] = 1-T;
}
``` 

But I am unsure about how to make the change in the backward pass. Any ideas how this might be implemented?


