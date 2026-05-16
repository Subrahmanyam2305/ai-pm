---
title: The loss does not decrease and the training result is an all-white point cloud
type: issue
slug: issue-1247
createdAt: '2025-06-23T17:13:42Z'
number: 1247
state: open
labels: []
author: HITZY2002
assignees: []
comments: 2
created_at: '2025-06-23T17:13:42Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1247'
---
# The loss does not decrease and the training result is an all-white point cloud

**State**: open | **Labels**: none
**Author**: HITZY2002 | **Comments**: 2

The latest [gaussian-splatting] repository code I use, and then diff-gaussian-rasterization uses a 3dgs_accel branch, which doesn't report errors during training, but the loss value doesn't decrease, and the training results are weird, all like overexposed white. The server system used for training is ubuntu20.04, there are 8 4090s, the cuda version is 11.8, and there is no problem with using the old version of the previous configuration for training on your own windows computer, but there is a problem with gaussian-splatting and submodules pulling the latest version.
Can someone tell me why, thank you very much
![Image](https://github.com/user-attachments/assets/0b9963b2-8353-4c22-b8a7-d08806400e82)

![Image](https://github.com/user-attachments/assets/80edca00-f403-4b3f-a885-5f15664632a1)
