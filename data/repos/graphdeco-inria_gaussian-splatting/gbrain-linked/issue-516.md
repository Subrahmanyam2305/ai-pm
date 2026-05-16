---
title: SIBR install
type: issue
tags:
  - issue
---
# SIBR install

**State**: closed | **Labels**: none
**Author**: ddl-donglin | **Comments**: 1

you may need to specify the nvcc path when cmake Bbuild, delete the build directory and rerun:

cmake -Bbuild . -DCMAKE_BUILD_TYPE=Release -DCMAKE_CUDA_COMPILER="/usr/local/cuda-11.8/bin/nvcc"

