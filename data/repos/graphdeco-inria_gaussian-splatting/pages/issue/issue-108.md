---
title: OOM with only 14k points
type: issue
slug: issue-108
createdAt: '2023-08-22T23:07:20Z'
number: 108
state: closed
labels: []
author: rohitrango
assignees: []
comments: 11
created_at: '2023-08-22T23:07:20Z'
closed_at: '2023-08-30T23:39:08Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/108'
---
# OOM with only 14k points

**State**: closed | **Labels**: none
**Author**: rohitrango | **Comments**: 11

I'm initializing a point cloud of around 14k points. I'm not sure why but the kernel tries to allocate 87000GB of memory. I'm suspecting something is wrong with the projective transform, but I used the `getProjectionMatrix` function.

What could be going wrong? I can share the dump if needed.
