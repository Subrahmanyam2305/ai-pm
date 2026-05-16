---
title: Training with my own pointcloud and RGB views
type: issue
tags:
  - issue
---
# Training with my own pointcloud and RGB views

**State**: open | **Labels**: none
**Author**: SizheAn | **Comments**: 3

Hi,

I'm wondering if I can train a gaussian splat using my own data, which consist of some sparse RGB views, and some Infra-red views.

The RGB views are sparse and colmap was not able to do a good sparse reconstruction. But we do have sparse pointcloud derived from the IR views though. So I'm wondering if we can initialize the gaussian splats using the sparse pointcloud we already have and then training with the RGB views?

Thanks a lot!
