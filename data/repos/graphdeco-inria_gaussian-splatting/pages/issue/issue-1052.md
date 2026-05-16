---
title: out of memory
type: issue
slug: issue-1052
createdAt: '2024-11-07T14:18:53Z'
number: 1052
state: open
labels: []
author: jiangroubao
assignees: []
comments: 3
created_at: '2024-11-07T14:18:53Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1052'
---
# out of memory

**State**: open | **Labels**: none
**Author**: jiangroubao | **Comments**: 3

It seems that this version runs out of GPU memory more easily compared to the previous one. With the same quality and quantity of photos, the previous version could complete the training (30,000 steps), but now this version throws an out-of-memory exception. Is there any way to resolve this?
