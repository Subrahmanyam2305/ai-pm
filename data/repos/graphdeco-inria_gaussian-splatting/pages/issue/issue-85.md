---
title: >-
  Use torch.cuda.empty_cache() in each iteration for large speedup and reduced
  memory use?
type: issue
slug: issue-85
createdAt: '2023-08-11T11:14:48Z'
number: 85
state: closed
labels: []
author: oliver-batchelor
assignees: []
comments: 1
created_at: '2023-08-11T11:14:48Z'
closed_at: '2023-08-11T11:17:10Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/85'
---
# Use torch.cuda.empty_cache() in each iteration for large speedup and reduced memory use?

**State**: closed | **Labels**: none
**Author**: oliver-batchelor | **Comments**: 1

I have not verified this on a large scale but on all the examples I have tried adding a `torch.empty_cache()` into the main training loop makes a large speedup and reduces memory use by around a factor of four!


