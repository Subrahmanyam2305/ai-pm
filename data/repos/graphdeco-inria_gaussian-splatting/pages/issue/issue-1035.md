---
title: NeRF synthetic + mipNeRF360 dataset training fails.
type: issue
slug: issue-1035
createdAt: '2024-10-28T06:44:39Z'
number: 1035
state: open
labels: []
author: bchao1
assignees: []
comments: 4
created_at: '2024-10-28T06:44:39Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1035'
---
# NeRF synthetic + mipNeRF360 dataset training fails.

**State**: open | **Labels**: none
**Author**: bchao1 | **Comments**: 4

I tried to run 3DGS on the nerf synthetic data (chair example) and mipNeRF360 dataset, but the training results were really bad. I used the following command, as suggested in the README (`-w` for white background):

For NeRF synthetic:
`python train.py -s data/nerf_synthetic/chair/ --eval -w`

For mipNeRF360:
`python train.py -s ~/data/360_v2/bicycle/ -i images_4 --eval`

The train/test PSNRs are around 10-15 dB. Did I incorrectly set any parameters? Thanks!

Hardware: NVIDIA RTX A6000
