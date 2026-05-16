---
title: Dummy Camera Rendering
type: issue
slug: issue-1132
createdAt: '2025-01-06T04:29:55Z'
number: 1132
state: closed
labels: []
author: Lee-JaeWon
assignees: []
comments: 0
created_at: '2025-01-06T04:29:55Z'
closed_at: '2025-01-06T04:32:58Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1132'
---
# Dummy Camera Rendering

**State**: closed | **Labels**: none
**Author**: Lee-JaeWon | **Comments**: 0

I am trying to run render.py using only cameras.json from a trained GS model, without the original dataset. I created a dummy camera and applied all parameters, including R and T, as well as camera-related settings from cameras.json. I also confirmed that the T values are identical in the SIBR viewer, but the rendered result is almost invisible with render.py. It seems like there might be an issue with the rotation property. Shouldn't R|T be directly applied as is?
