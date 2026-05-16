---
title: How do I debug kernel runtime errors?
type: issue
slug: issue-1225
createdAt: '2025-05-12T20:38:00Z'
number: 1225
state: open
labels: []
author: kjy5
assignees: []
comments: 1
created_at: '2025-05-12T20:38:00Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1225'
---
# How do I debug kernel runtime errors?

**State**: open | **Labels**: none
**Author**: kjy5 | **Comments**: 1

I'm developing changes to the rasterizer and I am running into CUDA kernel runtime errors. Typically if I am launching the compiled CUDA code directly I can debug this but since 3DGS runs through the Python interfaces I don't have direct access to the CUDA executable.

Thanks!
