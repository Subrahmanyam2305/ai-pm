---
title: SIBR install
type: issue
slug: issue-516
createdAt: '2023-12-04T06:18:43Z'
number: 516
state: closed
labels: []
author: ddl-donglin
assignees: []
comments: 1
created_at: '2023-12-04T06:18:43Z'
closed_at: '2024-02-09T23:45:23Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/516'
---
# SIBR install

**State**: closed | **Labels**: none
**Author**: ddl-donglin | **Comments**: 1

you may need to specify the nvcc path when cmake Bbuild, delete the build directory and rerun:

cmake -Bbuild . -DCMAKE_BUILD_TYPE=Release -DCMAKE_CUDA_COMPILER="/usr/local/cuda-11.8/bin/nvcc"

