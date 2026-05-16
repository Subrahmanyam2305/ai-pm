---
title: Question about code
type: issue
slug: issue-746
createdAt: '2024-04-11T06:05:59Z'
number: 746
state: closed
labels: []
author: Gynjn
assignees: []
comments: 1
created_at: '2024-04-11T06:05:59Z'
closed_at: '2024-04-30T11:18:45Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/746'
---
# Question about code

**State**: closed | **Labels**: none
**Author**: Gynjn | **Comments**: 1

First, thanks for sharing great work.

I have a question about a code in "densify_and_split"

`new_scaling = self.scaling_inverse_activation(self.get_scaling[selected_pts_mask].repeat(N,1) / (0.8*N))`

Why we need self.scaling_inverse_activation when split and initialization?

Thanks.
