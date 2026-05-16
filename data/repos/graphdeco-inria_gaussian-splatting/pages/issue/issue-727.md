---
title: >-
  A possible reason why installing submodules diff-gaussian-rasterization and
  simple-knn failed
type: issue
slug: issue-727
createdAt: '2024-03-25T07:18:18Z'
number: 727
state: open
labels: []
author: Jingfan-Wang
assignees: []
comments: 1
created_at: '2024-03-25T07:18:18Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/727'
---
# A possible reason why installing submodules diff-gaussian-rasterization and simple-knn failed

**State**: open | **Labels**: none
**Author**: Jingfan-Wang | **Comments**: 1

 FU CK the conda install command！！！
 
If you have a similar situation：

1. No matter what version of python, torch, or cuda is installed, the submodule cannot be successfully installed.
2. The error prompt for installing submodules is related to the CUDA version or CUDA environment. Similar to this：    No CUDA runtime is found, using CUDA_HOME='/home/xxx/anaconda3/pkgs/cuda-nvcc-11.8.89-0'

This may be because you used the conda install cudatoolkit or created the environment using a. yml file when using the Conda virtual environment. The installation path for conda install is similar to “/home/xxx/anaconda3/pkgs/cuda-nvcc-11.8.89-0”，instead of/usr/local/cuda-xx.x/bin/nvcc.

Even using a soft link to make the nvcc path point to the actual installation path doesn't help. You need to install cuda manually （cuda12.1）：
wget https://developer.download.nvidia.com/compute/cuda/12.1.1/local_installers/cuda_12.1.1_530.30.02_linux.run 
sudo sh cuda_12.1.1_530.30.02_linux.run

