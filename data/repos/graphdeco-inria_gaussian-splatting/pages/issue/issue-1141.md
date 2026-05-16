---
title: strange point clouds
type: issue
slug: issue-1141
createdAt: '2025-01-12T06:58:40Z'
number: 1141
state: open
labels: []
author: Yeojin-Lee-00
assignees: []
comments: 0
created_at: '2025-01-12T06:58:40Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1141'
---
# strange point clouds

**State**: open | **Labels**: none
**Author**: Yeojin-Lee-00 | **Comments**: 0

I am using the NeRF synthetic dataset with the LEGO scene. After running convert.py with a total of 300 images from the train and test folders of the LEGO dataset, only 15 images were saved in the images folder. I searched the GitHub issues and found this post(https://github.com/graphdeco-inria/gaussian-splatting/issues/806), which suggested modifying the code. After making the necessary changes, all 300 images were successfully saved in the images folder.

I then ran train.py, and after training, I executed render.py. However, when rendering, some of the images were rendered incorrectly, as shown in the attached images.

![00002](https://github.com/user-attachments/assets/352222a0-bd5e-48f3-a205-893fbb6fe4a8)
![00049](https://github.com/user-attachments/assets/9d5f7b8c-eff3-4bdf-af91-b2b3269e777c)

After training, I visualized the point cloud, and I noticed that the results looked like the images below. The first image is the input point cloud, and the following image is from the point cloud after 30,000 iterations of training.

![image](https://github.com/user-attachments/assets/5ebfdfd8-b1c5-45d0-8388-cff2c74c441f)
![image](https://github.com/user-attachments/assets/27cba440-4184-4e7f-a14c-ad99916fa7f9)

Before I modified the convert.py code, only 15 images were saved in the images folder. When I trained the model using only those 15 images, I observed that the point clouds were well-aligned with the object. Could it be that the initial point cloud values from COLMAP were highly incorrect?

However, I don’t think that’s the case because when I ran the training by using the Blender dataset with random initialization (without running convert.py), the training worked well.

I need help understanding why this is happening.
Thank you.
