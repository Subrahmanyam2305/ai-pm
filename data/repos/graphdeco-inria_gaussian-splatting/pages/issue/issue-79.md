---
title: shuffle significantly impact the performance
type: issue
slug: issue-79
createdAt: '2023-08-08T07:20:55Z'
number: 79
state: closed
labels: []
author: JIANG-CX
assignees: []
comments: 5
created_at: '2023-08-08T07:20:55Z'
closed_at: '2023-08-13T15:38:38Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/79'
---
# shuffle significantly impact the performance

**State**: closed | **Labels**: none
**Author**: JIANG-CX | **Comments**: 5

Hi, I've noticed that when I disable shuffling, the performance degrades significantly (I tested it on the tandt/train dataset). I also came across a comment mentioning 'Multi-res consistent random shuffling.' I'm curious about the meaning of 'Multi-res consistent' and why shuffling has such a significant impact. Thank you.

     if shuffle: 

     random.shuffle(scene_info.train_cameras)  # Multi-res consistent random shuffling 

     random.shuffle(scene_info.test_cameras)  # Multi-res consistent random shuffling`

