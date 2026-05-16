---
title: a suggestion to gauss_rasterizer for background
type: issue
tags:
  - issue
---
# a suggestion to gauss_rasterizer for background

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 1

do NOT force to merge background in forward.cu, like this:
    out_color[ch * H * W + pix_id] = C[ch] + T * bg_color[ch];

keep the free that let caller to merge background and rednered in outer python.

so, we can jointly optmize 'background segmentation' and 'object reconstruction'.
even for multi-object reconstruction.

