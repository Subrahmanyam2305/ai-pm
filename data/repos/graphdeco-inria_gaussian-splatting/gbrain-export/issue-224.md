---
title: Splatting sequential data
type: issue
tags:
  - issue
---
# Splatting sequential data

**State**: closed | **Labels**: none
**Author**: VladimirYugay | **Comments**: 5

Do you think splatting will work well with sequential data? If not, what adjustments do you think should be added to that? 

When the new parts of the scene are revealed over time, it will be problematic to initialize those new Gaussians and optimize them without spoiling the old frames. At the same time, optimizing all the previous frames with the current one might become infeasible. 


