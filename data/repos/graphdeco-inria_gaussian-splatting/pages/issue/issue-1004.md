---
title: Issues with building cmake for SIBR viewer on Ubuntu 22.04
type: issue
slug: issue-1004
createdAt: '2024-10-05T19:00:04Z'
number: 1004
state: open
labels: []
author: lucciffer
assignees: []
comments: 0
created_at: '2024-10-05T19:00:04Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1004'
---
# Issues with building cmake for SIBR viewer on Ubuntu 22.04

**State**: open | **Labels**: none
**Author**: lucciffer | **Comments**: 0

When i run the command `cmake -Bbuild . -DCMAKE_BUILD_TYPE=Release` as per the "install from Source' section of the SIBR viewer, I am unfortunately facing this error during the cmake build. 



-- Adding dataset_tools project
-- BUILD_IBR_DATASET_TOOLS is OFF
-- Adding ulr project
-- BUILD_IBR_ULR is OFF
-- Adding basic project
-- BUILD_IBR_BASIC is ON
-- Adding gaussianviewer project
-- BUILD_IBR_GAUSSIANVIEWER is ON
-- Populating library CudaRasterizer...
-- The CUDA compiler identification is unknown
CMake Error at extlibs/CudaRasterizer/CudaRasterizer/CMakeLists.txt:14 (project):
  No CMAKE_CUDA_COMPILER could be found.

  Tell CMake where to find the compiler by setting either the environment
  variable "CUDACXX" or the CMake cache entry CMAKE_CUDA_COMPILER to the full
  path to the compiler, or to the compiler name if it is in the PATH.


-- Configuring incomplete, errors occurred!


System OS: Ubuntu 22.04
GPU: RTX 6000 Ada Gen



However, i am able to test/train gaussian splatting on the same machine, all the submodules also have been installed without errors. 

more information on the error in the picture attached. 

<img width="1505" alt="Screenshot 2024-10-06 at 00 21 59" src="https://github.com/user-attachments/assets/d380125e-752a-4b1d-9b64-a46842740d89">


