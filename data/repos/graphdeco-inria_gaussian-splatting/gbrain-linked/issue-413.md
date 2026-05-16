---
title: Question about the initial position of the cloned Gaussians
type: issue
tags:
  - issue
---
# Question about the initial position of the cloned Gaussians

**State**: open | **Labels**: none
**Author**: chenjiajie9811 | **Comments**: 2

Thank you for your great work!

In your paper 5.2 Adaptive Control of Gaussians, you mentioned that for the small Gaussian that is in under-reconstructed region, you will clone it and move it in the direction of the positional gradient. But in the code that are doing the clone operation, I can only see a simply copy of the Gaussian
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/101929927/2240864d-dac1-440f-be1f-613868d10658)

Did I miss something? If the cloned Gaussian is the same as the original one, then how do they go to separate directions like the process you illustrated? 
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/101929927/1e412623-aad8-4580-a346-974c0e4066ab)



