---
title: submodules install failure solution for VS2022 user
type: issue
slug: issue-1189
createdAt: '2025-03-15T14:39:05Z'
number: 1189
state: open
labels: []
author: Tobby-he
assignees: []
comments: 2
created_at: '2025-03-15T14:39:05Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1189'
---
# submodules install failure solution for VS2022 user

**State**: open | **Labels**: none
**Author**: Tobby-he | **Comments**: 2

I met this problem when I tried to install diff_gaussian_rasterization.
For those can only install VS2022 I recommend this.

1. follow the tutorial video mentioned in the repo
2. download the latest CUDA version after you install VS2022(for me is CUDA12.8)  [here](https://developer.nvidia.com/cuda-toolkit) and make sure you've install all the components correctly. Cuz I found some older CUDA version isn't compatible with VS2022 
3. follow the instruction [here](https://github.com/graphdeco-inria/gaussian-splatting/issues/332#issue-1947848763),it really helped me a lot.(maybe you need to pip some packages in environment.yml at last)
4. then you can train the model successfully

Hope its useful for u

