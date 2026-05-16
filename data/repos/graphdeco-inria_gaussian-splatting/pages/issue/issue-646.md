---
title: Train with a batch size
type: issue
slug: issue-646
createdAt: '2024-02-01T09:51:04Z'
number: 646
state: closed
labels: []
author: LoickCh
assignees: []
comments: 2
created_at: '2024-02-01T09:51:04Z'
closed_at: '2024-02-09T21:51:48Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/646'
---
# Train with a batch size

**State**: closed | **Labels**: none
**Author**: LoickCh | **Comments**: 2

Hey,

If I've understood the code and the method correctly, the images are processed one by one and the Gaussian optimisations are processed iteratively. Is it conceptually possible to perform gaussian splatting with a batch of images and gaussians?
If so, would a lot of code have to be changed?

I imagine that the merging/splitting part of the gaussians has to be synchronised between GPUs, but are there any other constraints?

Thank you in advance
