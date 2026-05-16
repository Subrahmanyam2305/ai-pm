---
title: Position optimization failing in NeRF Synthetic scenes
type: issue
slug: issue-1121
createdAt: '2024-12-26T15:09:23Z'
number: 1121
state: open
labels: []
author: Jakub-Szymkowiak
assignees: []
comments: 2
created_at: '2024-12-26T15:09:23Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1121'
---
# Position optimization failing in NeRF Synthetic scenes

**State**: open | **Labels**: none
**Author**: Jakub-Szymkowiak | **Comments**: 2

When training on NeRF Synthetic scenes, Gaussians are initialized randomly within a cube around the object. After training, most Gaussians fail to optimize their positions correctly, leaving many "floaters" in the initial cube. These floaters appear translucent or have optimized their colors, but their positions remain static. 

This issue was not present in earlier versions - I've only discovered it after updating to the newest version. COLMAP scenes continue to work as expected.

For example, this is the result of training on the ficus scene:

![Screenshot from 2024-12-26 16-08-00](https://github.com/user-attachments/assets/b3571b3e-3c84-40b2-baed-45842358dbd4)
![Screenshot from 2024-12-26 16-07-54](https://github.com/user-attachments/assets/a8332c11-4985-47eb-8977-da557bcaf8c2)

This is the result of training with the exact same command using an earlier version (commit 472689c):
![Screenshot from 2024-12-26 16-25-33](https://github.com/user-attachments/assets/82dbbcb9-e478-4c92-8b93-a64fe63b7201)
