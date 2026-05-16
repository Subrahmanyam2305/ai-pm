---
title: >-
  When running 3dgs on a machine with multiple graphics cards, it reports memory
  at dist2 =
  torch.clamp_min(distCUDA2(torch.from_numpy(np.asarray(pcd.points)).float().cuda()),
  0.0000001) # (P,)
type: issue
slug: issue-1180
createdAt: '2025-03-05T08:27:27Z'
number: 1180
state: open
labels: []
author: p-z-p
assignees: []
comments: 1
created_at: '2025-03-05T08:27:27Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1180'
---
# When running 3dgs on a machine with multiple graphics cards, it reports memory at dist2 = torch.clamp_min(distCUDA2(torch.from_numpy(np.asarray(pcd.points)).float().cuda()), 0.0000001) # (P,)

**State**: open | **Labels**: none
**Author**: p-z-p | **Comments**: 1

![Image](https://github.com/user-attachments/assets/dcce28f0-ad2b-4ebe-b17a-01585f2a615f)
You can see that the memory is only used for a very small portion, and there is no problem running the same data on a single gpu machine, why is that?
