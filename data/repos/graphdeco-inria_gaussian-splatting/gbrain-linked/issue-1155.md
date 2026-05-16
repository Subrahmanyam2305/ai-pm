---
title: >-
  Why is gaussian splatting worse based on ground truth sparse point cloud
  reconstruction compared to SfM?
type: issue
tags:
  - issue
---
# Why is gaussian splatting worse based on ground truth sparse point cloud reconstruction compared to SfM?

**State**: closed | **Labels**: none
**Author**: lemonci | **Comments**: 4

Hello, I am using Habitat simulator to get the images and camera poses for the [sparse reconstruction with COLMAP](https://colmap.github.io/faq.html#reconstruct-sparse-dense-model-from-known-camera-poses).

Since the camera poses are directly from the simulator (I applied a transformation QW QX -QY -QZ TX -TY -TZ as the [coordinate system in Habitat](https://aihabitat.org/docs/habitat-sim/coordinate-frame-tutorial.html#coordinate-frame-conventions-y-up-and-right-handed) is y-up right handed.), the result is expected to be better than the SfM. However, actually the performance was worse. Could someone help as what I should investigate next? Thanks in advance.
