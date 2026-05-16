---
title: Why did you learning rate in optimizor is in 0?
type: issue
slug: issue-230
createdAt: '2023-09-23T18:05:22Z'
number: 230
state: closed
labels: []
author: yuchenlichuck
assignees: []
comments: 2
created_at: '2023-09-23T18:05:22Z'
closed_at: '2023-09-23T18:52:15Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/230'
---
# Why did you learning rate in optimizor is in 0?

**State**: closed | **Labels**: none
**Author**: yuchenlichuck | **Comments**: 2

Why did you learning rate in optimizor is in 0?
       self.optimizer = torch.optim.AdamW(l, lr=0.0, eps=1e-15)# I change some how
