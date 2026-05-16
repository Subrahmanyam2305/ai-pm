---
title: How to improve results
type: issue
slug: issue-450
createdAt: '2023-11-10T00:29:09Z'
number: 450
state: open
labels: []
author: uuu686
assignees: []
comments: 5
created_at: '2023-11-10T00:29:09Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/450'
---
# How to improve results

**State**: open | **Labels**: none
**Author**: uuu686 | **Comments**: 5

Hello,
I am reconstructing a room, and his result is roughly as shown below
![2023-11-10_08-15](https://github.com/graphdeco-inria/gaussian-splatting/assets/39000973/9d6b7ee7-8d1c-445e-9f25-b461549fe397)

I've tried a few experiments with similar results, and the commands are mostly like this
`python train.py -s data/office/ --iterations 100000 --scaling_lr 0.0002 --rotation_lr 0.0002 --position_lr_init 0.00003 --opacity_lr 0.01 --feature_lr 0.001`

`python train.py -s data/office/ --iterations 100000 --position_lr_init 0.000016 --scaling_lr 0.001`

How should I set the parameters to make it work better? Or what techniques I have when I shoot.

Thanks.
