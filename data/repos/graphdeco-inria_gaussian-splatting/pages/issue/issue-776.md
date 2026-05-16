---
title: Question about dL_dmean in backward.cu
type: issue
slug: issue-776
createdAt: '2024-04-26T09:06:08Z'
number: 776
state: closed
labels: []
author: huiqiang-sun
assignees: []
comments: 4
created_at: '2024-04-26T09:06:08Z'
closed_at: '2024-04-29T13:34:47Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/776'
---
# Question about dL_dmean in backward.cu

**State**: closed | **Labels**: none
**Author**: huiqiang-sun | **Comments**: 4

Hi,
It seems that there is no consideration of ndc2Pix in the forward process when computing dL_dmean in backward.cu. Is this on purpose or am I misunderstanding something?
![1714121854670](https://github.com/graphdeco-inria/gaussian-splatting/assets/137331394/41238af7-10c8-462d-85d4-259685adc87c)

