---
title: Just single Pixel rendering
type: issue
slug: issue-597
createdAt: '2024-01-05T14:42:34Z'
number: 597
state: closed
labels: []
author: pknmax
assignees: []
comments: 2
created_at: '2024-01-05T14:42:34Z'
closed_at: '2024-02-09T23:12:04Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/597'
---
# Just single Pixel rendering

**State**: closed | **Labels**: none
**Author**: pknmax | **Comments**: 2

Hi @grgkopanas @kwea123 @Snosixtyboo 
Is it possible to render just single pixel which returns the color of each single ray from different colmap camera positions using diff-gaussian-rasterization?

I am interested in getting final color at particular location for different view directions, by providing 3DGS pointcloud, location of target pixel for tracking in first fully rasterized image using first colmap camera pose from colmap pose sequence or 3D location in scene (how to find it?), and colmap camera poses.
Can you please guide me to achieve this?
