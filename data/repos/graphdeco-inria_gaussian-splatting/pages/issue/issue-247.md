---
title: Not using COLMAP - different route.
type: issue
slug: issue-247
createdAt: '2023-09-27T21:05:44Z'
number: 247
state: open
labels: []
author: jaco001
assignees: []
comments: 3
created_at: '2023-09-27T21:05:44Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/247'
---
# Not using COLMAP - different route.

**State**: open | **Labels**: none
**Author**: jaco001 | **Comments**: 3

Ello.
My datasets for COLMAP give me very low yield. But there isn't problem for RealitCapture. So I think about taking another route to  train.py -s <NeRF Synthetic dataset>.
I got cameras and convert it for data useful for INerf. With images I can create NeRF. Using same files for  train.py -s <NeRF Synthetic dataset> I got 'Could not recognize scene type!' What I miss? What nerf data type I need?
1. I can generate cameras, points cloud with normals, image sets -> is there convert tool to make proper NeRF data used for train.py?
2. Maybe Is there a way to push this data to convert.py and make COLMAP use this instead? (OpenCV converter for camera?)

Or i'm missing totally something.
Thank you for help.
