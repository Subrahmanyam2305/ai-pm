---
title: >-
  Why is gaussian splatting worse based on ground truth sparse point cloud
  reconstruction compared to SfM?
type: issue
slug: issue-1155
createdAt: '2025-02-06T15:22:00Z'
number: 1155
state: closed
labels: []
author: lemonci
assignees: []
comments: 4
created_at: '2025-02-06T15:22:00Z'
closed_at: '2025-02-14T22:19:34Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1155'
---
# Why is gaussian splatting worse based on ground truth sparse point cloud reconstruction compared to SfM?

**State**: closed | **Labels**: none
**Author**: lemonci | **Comments**: 4

Hello, I am using Habitat simulator to get the images and camera poses for the [sparse reconstruction with COLMAP](https://colmap.github.io/faq.html#reconstruct-sparse-dense-model-from-known-camera-poses).

Since the camera poses are directly from the simulator (I applied a transformation QW QX -QY -QZ TX -TY -TZ as the [coordinate system in Habitat](https://aihabitat.org/docs/habitat-sim/coordinate-frame-tutorial.html#coordinate-frame-conventions-y-up-and-right-handed) is y-up right handed.), the result is expected to be better than the SfM. However, actually the performance was worse. Could someone help as what I should investigate next? Thanks in advance.
