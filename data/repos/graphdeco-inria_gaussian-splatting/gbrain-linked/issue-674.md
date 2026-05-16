---
title: Can we train from an edited GS .ply file?
type: issue
tags:
  - issue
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
