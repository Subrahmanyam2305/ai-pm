---
title: 'Is there a way to use ground truth poses without COLMAP ? '
type: issue
slug: issue-702
createdAt: '2024-03-11T12:24:58Z'
number: 702
state: closed
labels: []
author: leblond14u
assignees: []
comments: 15
created_at: '2024-03-11T12:24:58Z'
closed_at: '2024-11-26T16:20:17Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/702'
---
# Is there a way to use ground truth poses without COLMAP ? 

**State**: closed | **Labels**: none
**Author**: leblond14u | **Comments**: 15

Hi, 

I'm trying to use ground truth poses from a dataset ([ICL NUIM](http://redwood-data.org/indoor/dataset.html)) directly with a custom dataloader but with no success so far (see screenshot below). I'm loading the ground truth poses with a transform from World to camera to camera to world as described in the Nerf dataloading sequence. 
I can't seem to understand what could be the fundamental problem with my approach and why its not working. 
I would like to be able to use any GT poses from any datasets.
Any help would be highly appreciated ! 

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/79441357/06f71b56-cd25-4fd2-8b15-742123d0b19c)

Thanks a lot 
