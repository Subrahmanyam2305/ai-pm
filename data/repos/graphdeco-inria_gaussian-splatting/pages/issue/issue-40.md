---
title: Can you explain more about binning in rasterizer?
type: issue
slug: issue-40
createdAt: '2023-07-16T07:59:08Z'
number: 40
state: closed
labels: []
author: wanmeihuali
assignees: []
comments: 2
created_at: '2023-07-16T07:59:08Z'
closed_at: '2023-07-16T08:20:55Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/40'
---
# Can you explain more about binning in rasterizer?

**State**: closed | **Labels**: none
**Author**: wanmeihuali | **Comments**: 2

Hi, the work is great! I'm trying to migrate the Algorithm to some other platform. 
During reading your code, I notice that you implement a GPU memory pool in your rasterizer and use an alignment of 128. I'm curious about the idea behind this design decision. I'm wondering if the GPU memory pool help. Is there any data point/experiment result comparing using/not using the GPU memory pool?

Thanks!
