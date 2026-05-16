---
title: camera Intrinsics parameters：cx and cy are not used
type: issue
slug: issue-1010
createdAt: '2024-10-13T08:52:33Z'
number: 1010
state: open
labels: []
author: JD-hust
assignees: []
comments: 1
created_at: '2024-10-13T08:52:33Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1010'
---
# camera Intrinsics parameters：cx and cy are not used

**State**: open | **Labels**: none
**Author**: JD-hust | **Comments**: 1

Why are cx and cy not used in projection? Generally speaking, cx and cy affect the correspondence between pix and points. But in the source code, I found that cx and cy are not used at all. I would be very grateful if you can answer my doubts.
