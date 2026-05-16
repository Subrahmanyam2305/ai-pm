---
title: >-
  3DGS rendering shows offset rotation center — camera pose error or coordinate
  mismatch?
type: issue
tags:
  - issue
---
# 3DGS rendering shows offset rotation center — camera pose error or coordinate mismatch?

**State**: open | **Labels**: none
**Author**: sIHURs | **Comments**: 0

hihi eveyone~

I’m trying to render a [MAD-dataset](https://github.com/EricLee0224/PAD) object with 3DGS, my inputs are just the images plus a model-predicted point cloud and camera poses. The camera poses aren’t perfect. In Open3D, when I visualize the points, the cloud seems to rotate nicely around the object center. But in 3DGS, the orbit/rotation center is offset.

<img width="714" height="540" alt="Image" src="https://github.com/user-attachments/assets/1aac7c5b-3254-4bcf-a9af-eb911f1323b4" />

Is that happening because the camera poses are inaccurate, or is it more likely a coordinate-system mismatch?

appreciate any insights or experiences—thanks!

Yifan


