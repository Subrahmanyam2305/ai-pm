---
title: >-
  The reproduced evaluated performance on tank dataset is much higher than the
  original paper reported.
type: issue
slug: issue-1264
createdAt: '2025-08-23T15:12:19Z'
number: 1264
state: open
labels: []
author: twowwj
assignees: []
comments: 2
created_at: '2025-08-23T15:12:19Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1264'
---
# The reproduced evaluated performance on tank dataset is much higher than the original paper reported.

**State**: open | **Labels**: none
**Author**: twowwj | **Comments**: 2

Hi,

I configured my environment according to the official repository and ran the “train” scene on the tank dataset. 
I ran it multiple times and the PSNR and SSIM values ​​I obtained were much higher than those reported in the paper. Does anyone know why this is happening?

My reproduced results:
`(gs_env) root@dd7e8298e52f:~/nfs/gaobin/wwj_code/wwj/gaussian-splatting# python metrics.py -m output/ebb43870-7/

Scene: output/ebb43870-7/
Method: ours_30000
Metric evaluation progress: 100%|█████████████████████████████████████████████████████████████████████████| 38/38 [01:03<00:00,  1.67s/it]
  SSIM :    0.8750885
  PSNR :   25.7496738
  LPIPS:    0.1708327`

Paper reported:

<img width="593" height="514" alt="Image" src="https://github.com/user-attachments/assets/0c5133c3-a35d-4fc3-bb43-cf1d617c2510" />

