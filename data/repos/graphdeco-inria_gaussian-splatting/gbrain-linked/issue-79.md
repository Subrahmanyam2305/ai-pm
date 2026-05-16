---
title: shuffle significantly impact the performance
type: issue
tags:
  - issue
---
# shuffle significantly impact the performance

**State**: closed | **Labels**: none
**Author**: JIANG-CX | **Comments**: 5

Hi, I've noticed that when I disable shuffling, the performance degrades significantly (I tested it on the tandt/train dataset). I also came across a comment mentioning 'Multi-res consistent random shuffling.' I'm curious about the meaning of 'Multi-res consistent' and why shuffling has such a significant impact. Thank you.

     if shuffle: 

     random.shuffle(scene_info.train_cameras)  # Multi-res consistent random shuffling 

     random.shuffle(scene_info.test_cameras)  # Multi-res consistent random shuffling`

