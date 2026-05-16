---
title: 'CUDA error: an illegal memory access was encountered'
type: issue
slug: issue-781
createdAt: '2024-04-30T07:21:18Z'
number: 781
state: closed
labels: []
author: baoachun
assignees: []
comments: 20
created_at: '2024-04-30T07:21:18Z'
closed_at: '2024-07-26T11:40:06Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/781'
---
# CUDA error: an illegal memory access was encountered

**State**: closed | **Labels**: none
**Author**: baoachun | **Comments**: 20

I have identified that the `identifyTileRanges` function is causing the issue, but I'm not quite sure how to resolve it. Do you have any constructive suggestions?
https://github.com/graphdeco-inria/diff-gaussian-rasterization/blob/59f5f77e3ddbac3ed9db93ec2cfe99ed6c5d121d/cuda_rasterizer/rasterizer_impl.cu#L116

**Oddly, I didn't encounter any issues when I directly loaded the saved input parameters for rendering.**
[dump_file.zip](https://github.com/graphdeco-inria/gaussian-splatting/files/15159771/dump_file.zip)


```
pytorch 1.13.1
cuda 11.4
A100 SXM4 80G
```

After several days of debugging, I found that the concatenation of keys might have caused anomalies, leading to memory errors. By storing them separately instead of concatenating, this issue was resolved. However, another exception occurred in the `FORWARD::render` function, and the problem couldn't be reproduced with the parameters saved in debug mode.
