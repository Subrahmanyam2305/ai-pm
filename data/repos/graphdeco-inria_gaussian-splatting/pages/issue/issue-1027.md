---
title: About view-space  positional gradients
type: issue
slug: issue-1027
createdAt: '2024-10-25T08:55:47Z'
number: 1027
state: closed
labels: []
author: xingcheng1061
assignees: []
comments: 0
created_at: '2024-10-25T08:55:47Z'
closed_at: '2024-10-26T02:14:39Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1027'
---
# About view-space  positional gradients

**State**: closed | **Labels**: none
**Author**: xingcheng1061 | **Comments**: 0

Dear Author,

Why is it said that the view-space positional gradients are calculated in the NDC coordinate system? I noticed in the backward.cu code that the distance d is calculated in the pixel coordinate system. Why is it then scaled by multiplying with 0.5W and 0.5H at the end?


