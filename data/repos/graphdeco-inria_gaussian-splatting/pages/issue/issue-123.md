---
title: Question about pruning 3D Gaussian
type: issue
slug: issue-123
createdAt: '2023-08-25T08:17:37Z'
number: 123
state: closed
labels: []
author: MulinYu
assignees: []
comments: 1
created_at: '2023-08-25T08:17:37Z'
closed_at: '2023-08-25T15:45:48Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/123'
---
# Question about pruning 3D Gaussian

**State**: closed | **Labels**: none
**Author**: MulinYu | **Comments**: 1

Dear authors,

Thank you for sharing the code! The work is truly impressive.

I'd like to seek clarity on pruning the 3D Gaussian. In the "**densify_and_prune**" function, is **self.max_radii2D** used to verify if the projections of the 3D Gaussian are oversized? I've noticed that in both the "**densify_and_clone**" and "**densify_and_split**" functions, the "**densification_postfix**" appears to set all values of **max_radii2D** to "0". As a result, **big_points_vs** seems to always contains False. Should this check be moved to before "**densify_and_clone**"?

Best,
Mulin
