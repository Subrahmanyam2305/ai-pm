---
title: Training with my own pointcloud and RGB views
type: issue
slug: issue-543
createdAt: '2023-12-12T19:14:21Z'
number: 543
state: open
labels: []
author: SizheAn
assignees: []
comments: 3
created_at: '2023-12-12T19:14:21Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/543'
---
# Training with my own pointcloud and RGB views

**State**: open | **Labels**: none
**Author**: SizheAn | **Comments**: 3

Hi,

I'm wondering if I can train a gaussian splat using my own data, which consist of some sparse RGB views, and some Infra-red views.

The RGB views are sparse and colmap was not able to do a good sparse reconstruction. But we do have sparse pointcloud derived from the IR views though. So I'm wondering if we can initialize the gaussian splats using the sparse pointcloud we already have and then training with the RGB views?

Thanks a lot!
