---
title: >-
  Guide for who have error about finding 'cub' libraries when building
  simple-knn
type: issue
tags:
  - issue
---
# Guide for who have error about finding 'cub' libraries when building simple-knn

**State**: open | **Labels**: none
**Author**: intMinsu | **Comments**: 1

Hi, I struggled to build simple-knn submodule with **Pytorch 2.1.0** + **CUDA 12.1**, which show errors about finding 'cub' libraries.
And I finally find out venv setting to make build process success.

1. Find submodule from the author's gitlab.
`cd <somewhere> && git submodule add https://gitlab.inria.fr/bkerbl/simple-knn'

2. Resolve dependency by installing cccl.
Key is to install `cccl` which resolves finding 'cub'.
For conda, type `conda install cccl`

3. Build simple-knn
`python -m pip install ./simple-knn`

After all, I found error from the fact that 'cub' libraries typically exists on `/usr/local/cuda/include` so if `/usr/local/bin/nvcc` is called then it may go smoothly. 

But in my case, I installed `pytorch`, `pytorch-cuda`, `cuda`, `cuda-toolkit` packages to make my venv completely independent. 
In this situation, 'cub' is not installed in `<venv path>/include`. So `<venv path>/bin/nvcc` is called and fails to build. Solution is to install cccl package, which provides cub and other CUDA core compute libraries.
