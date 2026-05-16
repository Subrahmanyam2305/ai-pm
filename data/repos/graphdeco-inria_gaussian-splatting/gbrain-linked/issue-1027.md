---
title: About view-space  positional gradients
type: issue
tags:
  - issue
---
# About view-space  positional gradients

**State**: closed | **Labels**: none
**Author**: xingcheng1061 | **Comments**: 0

Dear Author,

Why is it said that the view-space positional gradients are calculated in the NDC coordinate system? I noticed in the backward.cu code that the distance d is calculated in the pixel coordinate system. Why is it then scaled by multiplying with 0.5W and 0.5H at the end?


