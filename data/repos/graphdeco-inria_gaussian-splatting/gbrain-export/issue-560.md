---
title: DataParallel or DistributeDataParallel for training
type: issue
tags:
  - issue
---
# DataParallel or DistributeDataParallel for training

**State**: closed | **Labels**: none
**Author**: XuPengJian | **Comments**: 3

When I use a large number of high-resolution images for training, when the number of initialized points exceeds a certain number, I find it easy to get "cuda out of memory". I am currently using a 3090 series 24GB graphics card, but it is still not enough. I would like to know if there is a way to train through DataParallel or DistributeDataParallel.
