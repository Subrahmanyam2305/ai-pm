---
title: 'Why bias in Q, K, V projection of SpatialSelfAttention?'
type: issue
slug: issue-859
createdAt: '2024-06-24T01:41:00Z'
number: 859
state: open
labels: []
author: SimeonZhang
assignees: []
comments: 0
created_at: '2024-06-24T01:41:00Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/859'
---
# Why bias in Q, K, V projection of SpatialSelfAttention?

**State**: open | **Labels**: none
**Author**: SimeonZhang | **Comments**: 0

https://github.com/CompVis/stable-diffusion/blob/21f890f9da3cfbeaba8e2ac3c425ee9e998d5229/ldm/modules/attention.py#L99

As I understand, other implementations of attention except for `SpatialSelfAttention` in this module are set with bias=False. Why is it different?

Any explanation will be greatly appreciated.
