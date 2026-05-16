---
title: a suggestion to gauss_rasterizer for background
type: issue
slug: issue-391
createdAt: '2023-10-26T08:33:43Z'
number: 391
state: closed
labels: []
author: yuedajiong
assignees: []
comments: 1
created_at: '2023-10-26T08:33:43Z'
closed_at: '2023-10-26T13:57:42Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/391'
---
# a suggestion to gauss_rasterizer for background

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 1

do NOT force to merge background in forward.cu, like this:
    out_color[ch * H * W + pix_id] = C[ch] + T * bg_color[ch];

keep the free that let caller to merge background and rednered in outer python.

so, we can jointly optmize 'background segmentation' and 'object reconstruction'.
even for multi-object reconstruction.

