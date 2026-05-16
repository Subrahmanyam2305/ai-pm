---
title: Question about dL_dmean in backward.cu
type: issue
tags:
  - issue
---
# Question about dL_dmean in backward.cu

**State**: closed | **Labels**: none
**Author**: huiqiang-sun | **Comments**: 4

Hi,
It seems that there is no consideration of ndc2Pix in the forward process when computing dL_dmean in backward.cu. Is this on purpose or am I misunderstanding something?
![1714121854670](https://github.com/graphdeco-inria/gaussian-splatting/assets/137331394/41238af7-10c8-462d-85d4-259685adc87c)

