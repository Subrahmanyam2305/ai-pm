---
title: >-
  Optimisation: Most gaussian attributes could probably be float16 instead of
  float32
type: issue
slug: issue-291
createdAt: '2023-10-08T11:20:23Z'
number: 291
state: closed
labels: []
author: expenses
assignees: []
comments: 1
created_at: '2023-10-08T11:20:23Z'
closed_at: '2023-10-10T19:17:28Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/291'
---
# Optimisation: Most gaussian attributes could probably be float16 instead of float32

**State**: closed | **Labels**: none
**Author**: expenses | **Comments**: 1

https://github.com/graphdeco-inria/gaussian-splatting/blob/414b553ef1d3032ea634b7b7a1d121173f36592c/scene/gaussian_model.py#L141-L147

Out of this lot, I think `features_dc`, `features_rest`, `rotation` and `opacity` could definitely be turned into 16-bit floats without much quality loss at all. I'm not sure about `max_radii2D` or `scaling`. Changing `xyz` is probably a bad idea.
