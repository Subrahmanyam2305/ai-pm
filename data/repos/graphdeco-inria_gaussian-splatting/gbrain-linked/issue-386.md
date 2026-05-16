---
title: Question about distCUDA2
type: issue
tags:
  - issue
---
# Question about distCUDA2

**State**: open | **Labels**: none
**Author**: DaiBingquan | **Comments**: 1

When I try to run distCUDA2 on another gpu orther than gpu0, the program will stop but without error.
dist2 = torch.clamp_min(distCUDA2(torch.from_numpy(np.asarray(pcd.points)).float().cuda('cuda:1)), 0.0000001)
Could you tell me why and the solution?
