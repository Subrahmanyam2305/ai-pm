---
title: Skip bundle adjustment
type: issue
slug: issue-296
createdAt: '2023-10-09T19:32:09Z'
number: 296
state: closed
labels: []
author: bmikaili
assignees: []
comments: 3
created_at: '2023-10-09T19:32:09Z'
closed_at: '2023-10-10T19:31:08Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/296'
---
# Skip bundle adjustment

**State**: closed | **Labels**: none
**Author**: bmikaili | **Comments**: 3

Is it possible to skip bundle adjustment? It's by far the longest step in the COLMAP pipeline because the official implementation of COLMAP does not use the GPU very much for it. See https://github.com/colmap/colmap/issues/1530
