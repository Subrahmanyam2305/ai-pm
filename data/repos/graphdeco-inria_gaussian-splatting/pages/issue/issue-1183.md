---
title: How to save the trained model for future training?
type: issue
slug: issue-1183
createdAt: '2025-03-07T11:05:41Z'
number: 1183
state: open
labels: []
author: Martisum
assignees: []
comments: 0
created_at: '2025-03-07T11:05:41Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1183'
---
# How to save the trained model for future training?

**State**: open | **Labels**: none
**Author**: Martisum | **Comments**: 0

I hope to improve the training beyond 15000 steps, but each improvement requires starting from scratch, which is very time-consuming. I hope to use the command-line parameters provided by train.py to save the model, but I have been failing.
The parameters I used are as follows
`--start_checkpoint D:\Work\AI\PriorDepth-GaussianSplatting\output\eval_gsopt4 --save_iterations 15000 30000`
But the model cannot correctly read the training progress I saved. And I found that it seems that the model only saves ply files. Does this mean that the source code cannot achieve the functionality I mentioned?
