---
title: >-
  How to write your differentable-rasterizer, likes our GS GREAT-MASTERS. 
  (step-1 cuda<HERE>;  step-2 forward and backward/gradients<TODO>)
type: issue
slug: issue-421
createdAt: '2023-11-02T07:37:48Z'
number: 421
state: open
labels: []
author: yuedajiong
assignees: []
comments: 0
created_at: '2023-11-02T07:37:48Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/421'
---
# How to write your differentable-rasterizer, likes our GS GREAT-MASTERS.  (step-1 cuda<HERE>;  step-2 forward and backward/gradients<TODO>)

**State**: open | **Labels**: none
**Author**: yuedajiong | **Comments**: 0

[mycuda.cu.txt](https://github.com/graphdeco-inria/gaussian-splatting/files/13235487/mycuda.cu.txt)  
TODO(forward and backward)

technical keywords:  
   1. cpp-compiling and python-cpp interface
       torch.utils.cpp_extension.load(my rewrite)   OR   setup.py for pip install (gauss-splat official)
       PYBIND11_MODULE
   2. cuda-related coding
      torch.autograd.Function for our backward(),  and c++ calling

      <<<,>>>    //preprocessCUDA<NUM_CHANNELS> <<<(P + 255) / 256, 256 >>> (...)

     '__global__'
     '__device__'
     
     '__shared__'
      
    cooperative_groups
    auto block = cg::this_thread_block();


reference:
  1. mesh, point-cloud,...   @pytorch3d#meta
  2. mesh                          @nvdiffrast#nvidia
  3. gauss-point                @gaussian-splatting
  4. ****                             @StoneBird-Project4-CUDA-Rasterizer


