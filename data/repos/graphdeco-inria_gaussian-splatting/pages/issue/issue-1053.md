---
title: >-
  The rendering results are very poor, and the entire 3D structure has been
  reconstructed badly.
type: issue
slug: issue-1053
createdAt: '2024-11-08T16:33:51Z'
number: 1053
state: open
labels: []
author: jiangyijin
assignees: []
comments: 3
created_at: '2024-11-08T16:33:51Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1053'
---
# The rendering results are very poor, and the entire 3D structure has been reconstructed badly.

**State**: open | **Labels**: none
**Author**: jiangyijin | **Comments**: 3

I used the dataset from https://www.microsoft.com/en-us/research/project/rgb-d-dataset-7-scenes/ for training and found that the reconstruction effect was very poor. I did not use COLMAP for sparse reconstruction to obtain poses, but instead estimated the poses using my own method. The point cloud input was random.
Result:
![屏幕截图 2024-11-09 003251](https://github.com/user-attachments/assets/4a614120-1ccd-4b4f-a7b1-1754faefe112)
![屏幕截图 2024-11-09 003309](https://github.com/user-attachments/assets/7d29b7e4-38b2-4ec8-8f27-25dac8005c70)
![屏幕截图 2024-11-09 002852](https://github.com/user-attachments/assets/26e389a3-5a6f-4d15-b1a4-5ed7dbecc1f1)

