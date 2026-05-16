---
title: >-
  When running 3dgs on a machine with multiple graphics cards, it reports memory
  at dist2 =
  torch.clamp_min(distCUDA2(torch.from_numpy(np.asarray(pcd.points)).float().cuda()),
  0.0000001) # (P,)
type: issue
tags:
  - issue
---
# When running 3dgs on a machine with multiple graphics cards, it reports memory at dist2 = torch.clamp_min(distCUDA2(torch.from_numpy(np.asarray(pcd.points)).float().cuda()), 0.0000001) # (P,)

**State**: open | **Labels**: none
**Author**: p-z-p | **Comments**: 1

![Image](https://github.com/user-attachments/assets/dcce28f0-ad2b-4ebe-b17a-01585f2a615f)
You can see that the memory is only used for a very small portion, and there is no problem running the same data on a single gpu machine, why is that?
