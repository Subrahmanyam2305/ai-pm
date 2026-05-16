---
title: Latest Visual Studio 2022 (17.10) not compatiable with CUDA
type: issue
slug: issue-833
createdAt: '2024-05-30T07:33:04Z'
number: 833
state: closed
labels: []
author: potatwei
assignees: []
comments: 5
created_at: '2024-05-30T07:33:04Z'
closed_at: '2024-05-30T07:35:47Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/833'
---
# Latest Visual Studio 2022 (17.10) not compatiable with CUDA

**State**: closed | **Labels**: none
**Author**: potatwei | **Comments**: 5

I was getting this error when trying to compile simple-knn and diff-guassian-rasterization when using the lastest Visual Studio 2022.

> C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v12.3\include\crt/host_config.h(164): fatal error C1189: #error: – unsupported Microsoft Visual Studio version! Only the versions between 2017 and 2022 (inclusive) are supported! The nvcc flag ‘-allow-unsupported-compiler’ can be used to override this version check; however, using an unsupported host compiler may cause compilation failure or incorrect run time execution. Use at your own risk.

Apparently it is a known [issue](https://forums.developer.nvidia.com/t/problems-with-latest-vs2022-update/294150), but I was not able to find the official download for Visual Studio 2019 Community version anywhere.\
I solved this issue by downloading the professional version [here](https://learn.microsoft.com/en-us/visualstudio/releases/2019/history#release-dates-and-build-numbers) and reboot the computer, then follows this [comment](https://github.com/graphdeco-inria/gaussian-splatting/issues/146#issuecomment-1697780349).
