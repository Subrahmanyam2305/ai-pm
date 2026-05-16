---
title: Question regarding the quality of very large scenes
type: issue
slug: issue-468
createdAt: '2023-11-14T15:40:13Z'
number: 468
state: open
labels: []
author: Ph03n1xdust
assignees: []
comments: 5
created_at: '2023-11-14T15:40:13Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/468'
---
# Question regarding the quality of very large scenes

**State**: open | **Labels**: none
**Author**: Ph03n1xdust | **Comments**: 5

Hi all!

Thank you for the great work and also open-sourcing it! I would like to have a question about training on very large scenes. A big advantage of this method compared to NERF could be, that you do not necessarily have to "blockify" it, as you have to do in the case of block-NERFs due to the limited capacity of their NNs.

But when I try to train on a large scenes I get significantly worse results compared to when I just pick a small portion of the scene and train on that. Of course for the large scenes (~8k images) I scale up the training iterations and the position_lr_max_steps, opacity resets, densification intervals, etc... accordingly approximately linearly with the number of images (assuming that the original datasets contained ~300 images). I also guessed that I have to scale down the densification threshold (since there would be training steps from very far from the gaussians --> smaller grads --> lower average grads, and also because the final ply contains only ~1-2 million gaussians with the default, and I would expect way more for the large scenes)

Did anyone experiment with something like this, and if yes did you run into the same issue / did you manage to find a trick to solve it?

Thanks for the help in advance!
