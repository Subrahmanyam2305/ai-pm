---
title: Question about code
type: issue
tags:
  - issue
---
# Question about code

**State**: closed | **Labels**: none
**Author**: Gynjn | **Comments**: 1

First, thanks for sharing great work.

I have a question about a code in "densify_and_split"

`new_scaling = self.scaling_inverse_activation(self.get_scaling[selected_pts_mask].repeat(N,1) / (0.8*N))`

Why we need self.scaling_inverse_activation when split and initialization?

Thanks.
