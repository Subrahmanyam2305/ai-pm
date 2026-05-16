---
title: Question about depth maps' scale
type: issue
slug: issue-1118
createdAt: '2024-12-21T14:34:41Z'
number: 1118
state: open
labels: []
author: jingyuzhao1010
assignees: []
comments: 3
created_at: '2024-12-21T14:34:41Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1118'
---
# Question about depth maps' scale

**State**: open | **Labels**: none
**Author**: jingyuzhao1010 | **Comments**: 3

Hi,
I rendered the depth map based on the latest version of the code. When the depth map was projected to the point cloud, there was a problem that multiple frames could not be aligned, as shown in the following figure:
![image](https://github.com/user-attachments/assets/d7cf84a7-cdff-4643-a278-2eec16536a68)
![image](https://github.com/user-attachments/assets/efbf8db5-a5d5-490c-bd02-651a4f7e37ed)
![image](https://github.com/user-attachments/assets/272f7baa-8732-48a3-97f1-1683a11b10b9)

Only two frames of the depth map are projected onto 3d, and there is a great distance between them, but looking at the 3d point cloud of each frame alone is correct.

So I want to ask if it is necessary to scale these depth values, such as multiplying by a scale?
