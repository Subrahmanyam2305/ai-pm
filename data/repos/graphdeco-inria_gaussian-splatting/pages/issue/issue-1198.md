---
title: Potential Depth Map Normalization Issue in make_depth_scale.py
type: issue
slug: issue-1198
createdAt: '2025-03-26T05:21:35Z'
number: 1198
state: open
labels: []
author: paradise-wine
assignees: []
comments: 3
created_at: '2025-03-26T05:21:35Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1198'
---
# Potential Depth Map Normalization Issue in make_depth_scale.py

**State**: open | **Labels**: none
**Author**: paradise-wine | **Comments**: 3

Hi, thank you for your great work on this project!
I’m working with the get_scales function and noticed a possible inconsistency in depth map normalization. The code divides invmonodepthmap by 2^16, but my depth maps are stored as 8-bit uint8 PNG files (range 0–255). This leads to normalized values close to zero, which breaks subsequent scale/offset calculations. Could you clarify the intended behavior here?

![Image](https://github.com/user-attachments/assets/0e2f5346-2f9b-4bc8-8a8b-759d7ca3ec7f)
