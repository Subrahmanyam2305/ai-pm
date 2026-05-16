---
title: >-
  Training on sub-clip of a large scene results in weired (blurry and cropped)
  result
type: issue
slug: issue-414
createdAt: '2023-10-31T07:39:16Z'
number: 414
state: closed
labels: []
author: HrsPythonix
assignees: []
comments: 7
created_at: '2023-10-31T07:39:16Z'
closed_at: '2023-11-10T02:35:28Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/414'
---
# Training on sub-clip of a large scene results in weired (blurry and cropped) result

**State**: closed | **Labels**: none
**Author**: HrsPythonix | **Comments**: 7

Hello, I captured a whole park with around 15000 images and succeed in using colmap to reconstruct the camera pose and sparse point cloud.

during training, I manually added clip operation in dataset_reader.py to take cameras only in a sub-region for training, but use the whole sparse cloud as initialization, each clip has around 1000-2000, after training the clip, the preview result looks weird, the pixels near the camera is very blurry and seems to be cropped. Any idea about this behavior?
 
video attached below:
https://github.com/graphdeco-inria/gaussian-splatting/assets/16586180/775496c6-a1dc-44c6-8f95-c14241f1e38f


