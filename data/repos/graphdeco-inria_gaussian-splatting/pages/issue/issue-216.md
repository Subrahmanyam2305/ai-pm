---
title: confusion about radii
type: issue
slug: issue-216
createdAt: '2023-09-20T06:03:42Z'
number: 216
state: closed
labels: []
author: ian19981210
assignees: []
comments: 5
created_at: '2023-09-20T06:03:42Z'
closed_at: '2023-10-10T20:01:08Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/216'
---
# confusion about radii

**State**: closed | **Labels**: none
**Author**: ian19981210 | **Comments**: 5

Hi, thanks for sharing this great work！I found that you calculate the radius of gaussian in forward.cu by 
`float my_radius = ceil(3.f * sqrt(max(lambda1, lambda2)));` 
but the radius should be **1/sqrt(lamda)** in linear algebra.so why you don't use a reciprocal and why you multiple 3.0? 
thanks for your reply!!!
