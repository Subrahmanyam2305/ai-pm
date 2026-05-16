---
title: An error about rendering images from initial pointcloud
type: issue
slug: issue-997
createdAt: '2024-09-28T03:06:15Z'
number: 997
state: open
labels: []
author: shenglunch
assignees: []
comments: 1
created_at: '2024-09-28T03:06:15Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/997'
---
# An error about rendering images from initial pointcloud

**State**: open | **Labels**: none
**Author**: shenglunch | **Comments**: 1

Thanks for your work! I want to bring it within my own reach, so I use a simple case to test it. However, I find an error when rendering images from the initial pointcloud. Solving it is difficult for me.

In my case, I generate the initial pointcloud from only one RGB image and the corresponding depth map captured by the D435 camera, and the pose is a 4x4 identity matrix. After calling `self.gaussians.create_from_pcd() ` in `scene/__init__.py`, I add `self.save(0)` to save the initial gaussian model. Next, I run `train.py` and `render.py` to use the initial gaussian model to render an image at the same pose, a 4x4 identity matrix. There is an obvious black band at the top, and the result is as follows.

![图片1](https://github.com/user-attachments/assets/23cc2c9e-5957-4abc-9228-0735db827c6a)

For another data, the black band is at the bottom.

![图片2](https://github.com/user-attachments/assets/7851b8ae-f8d4-43e1-a55a-5c1580fa8599)

I train the gaussian model for about 500 iterations. The black band disappears. Why does the initial gaussian model appear with the black band? Is it possible that the initial Gaussian model contains potential errors?

My data is here.
[data.zip](https://github.com/user-attachments/files/17172016/data.zip)
