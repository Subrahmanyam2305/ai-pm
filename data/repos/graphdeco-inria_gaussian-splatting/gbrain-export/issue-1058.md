---
title: BUG ->Training --iteration 30000 ++
type: issue
tags:
  - issue
---
# BUG ->Training --iteration 30000 ++

**State**: open | **Labels**: none
**Author**: jaco001 | **Comments**: 1

I want to refine models for more then 30000 steps. At start all is fine.  But  at the end I got always same ply model as 30000 saved to eg 40k folder.

With different datasets are the same effect.
40k, 50k, 60k  no matter, splat count is the same as in written 30k file. 

I tried  combination with
--test_iterations
--save_iterations
--checkpoint_iterations
No luck. 
Any Idea? Hard count in the code or I miss some parameters?

