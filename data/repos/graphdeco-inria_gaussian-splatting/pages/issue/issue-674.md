---
title: Can we train from an edited GS .ply file?
type: issue
slug: issue-674
createdAt: '2024-02-26T09:43:10Z'
number: 674
state: closed
labels: []
author: oUp2Uo
assignees: []
comments: 5
created_at: '2024-02-26T09:43:10Z'
closed_at: '2024-02-28T05:35:07Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/674'
---
# Can we train from an edited GS .ply file?

**State**: closed | **Labels**: none
**Author**: oUp2Uo | **Comments**: 5

Hi, the result GS ply file usually have some error "fog", and we could delete them by tools like `SuperSplat`.
But after deleting, there will be "holes" on the object.
(I think this "fog" error some comes from the init sparse point cloud.)

So can we train again from the edited GS `.ply` file in order to fill the holes?

Just like a checkpoint, but the checkpoint is a '.pth' file, which do not include a `.ply` file.

Thanks.
