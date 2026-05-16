---
title: GSplat Point Cloud Only Trained from 3 images
type: issue
slug: issue-757
createdAt: '2024-04-16T06:48:22Z'
number: 757
state: closed
labels: []
author: yoponchik
assignees: []
comments: 2
created_at: '2024-04-16T06:48:22Z'
closed_at: '2024-04-17T02:52:48Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/757'
---
# GSplat Point Cloud Only Trained from 3 images

**State**: closed | **Labels**: none
**Author**: yoponchik | **Comments**: 2

I used FFMPEG to extract images (649 in total) from the video like the image below.

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/57009810/e6b8458b-7bdf-4ea5-b481-abbb25dcbacb)

But after having executed `convert.py` and `train.py` for more than an hour, the viewer had a very low quality point cloud. 

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/57009810/309cb0b5-1e9b-4ca6-919a-f18009dcc6d8)

After some digging around, the generated point cloud looked very much like the images in the `image` folder, which only had 3 in total.   

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/57009810/b0e8533b-c081-4351-88d7-351eedb781ea)

I am using the default settings. Am I doing something wrong here? 
