---
title: 'nvcc fatal   : Unknown option ''-fPIC'''
type: issue
slug: issue-688
createdAt: '2024-03-05T03:41:11Z'
number: 688
state: open
labels: []
author: JungleHico
assignees: []
comments: 1
created_at: '2024-03-05T03:41:11Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/688'
---
# nvcc fatal   : Unknown option '-fPIC'

**State**: open | **Labels**: none
**Author**: JungleHico | **Comments**: 1

I got an error when running `pip install submodules/diff-gaussian-rasterization/` with *AMD GPU MI100*：

```sh
running bdist_wheel
      /home/mi100/anaconda3/envs/gs/lib/python3.9/site-packages/torch/utils/cpp_extension.py:502: UserWarning: Attempted to use ninja as the BuildExtension backend but we could not find ninja.. Falling back to using the slow distutils backend.
        warnings.warn(msg.format('we could not find ninja.'))
      running build
      running build_py
      creating build
      creating build/lib.linux-x86_64-cpython-39
      creating build/lib.linux-x86_64-cpython-39/diff_gaussian_rasterization
      copying diff_gaussian_rasterization/__init__.py -> build/lib.linux-x86_64-cpython-39/diff_gaussian_rasterization
      running build_ext
      building 'diff_gaussian_rasterization._C' extension
      creating build/temp.linux-x86_64-cpython-39
      creating build/temp.linux-x86_64-cpython-39/hip_rasterizer
      gcc -pthread -B /home/mi100/anaconda3/envs/gs/compiler_compat -Wno-unused-result -Wsign-compare -DNDEBUG -O2 -Wall -fPIC -O2 -isystem /home/mi100/anaconda3/envs/gs/include -I/home/mi100/anaconda3/envs/gs/include -fPIC -O2 -isystem /home/mi100/anaconda3/envs/gs/include -fPIC -I/home/mi100/anaconda3/envs/gs/lib/python3.9/site-packages/torch/include -I/home/mi100/anaconda3/envs/gs/lib/python3.9/site-packages/torch/include/torch/csrc/api/include -I/home/mi100/anaconda3/envs/gs/lib/python3.9/site-packages/torch/include/TH -I/home/mi100/anaconda3/envs/gs/lib/python3.9/site-packages/torch/include/THC -I/home/mi100/anaconda3/envs/gs/lib/python3.9/site-packages/torch/include/THH -I/opt/rocm-5.6.1/include -I/home/mi100/anaconda3/envs/gs/include/python3.9 -c ext.cpp -o build/temp.linux-x86_64-cpython-39/ext.o -fPIC -D__HIP_PLATFORM_HCC__=1 -DUSE_ROCM=1 -DTORCH_API_INCLUDE_EXTENSION_H -DPYBIND11_COMPILER_TYPE=\"_gcc\" -DPYBIND11_STDLIB=\"_libstdcpp\" -DPYBIND11_BUILD_ABI=\"_cxxabi1011\" -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -std=c++17
      /opt/rocm-5.6.1/bin/hipcc -I/home/mi100/anaconda3/envs/gs/lib/python3.9/site-packages/torch/include -I/home/mi100/anaconda3/envs/gs/lib/python3.9/site-packages/torch/include/torch/csrc/api/include -I/home/mi100/anaconda3/envs/gs/lib/python3.9/site-packages/torch/include/TH -I/home/mi100/anaconda3/envs/gs/lib/python3.9/site-packages/torch/include/THC -I/home/mi100/anaconda3/envs/gs/lib/python3.9/site-packages/torch/include/THH -I/opt/rocm-5.6.1/include -I/home/mi100/anaconda3/envs/gs/include/python3.9 -c hip_rasterizer/backward.hip -o build/temp.linux-x86_64-cpython-39/hip_rasterizer/backward.o -fPIC -D__HIP_PLATFORM_HCC__=1 -DUSE_ROCM=1 -DCUDA_HAS_FP16=1 -D__HIP_NO_HALF_OPERATORS__=1 -D__HIP_NO_HALF_CONVERSIONS__=1 -I/home/mi100/code/gaussian-splatting-nvidia/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H -DPYBIND11_COMPILER_TYPE=\"_gcc\" -DPYBIND11_STDLIB=\"_libstdcpp\" -DPYBIND11_BUILD_ABI=\"_cxxabi1011\" -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 --offload-arch=gfx900 --offload-arch=gfx906 --offload-arch=gfx908 --offload-arch=gfx90a --offload-arch=gfx1030 --offload-arch=gfx1100 -fno-gpu-rdc -std=c++17
      nvcc fatal   : Unknown option '-fPIC'
      error: command '/opt/rocm-5.6.1/bin/hipcc' failed with exit code 1
      [end of output]
  
  note: This error originates from a subprocess, and is likely not a problem with pip.
  ERROR: Failed building wheel for diff-gaussian-rasterization
  Running setup.py clean for diff-gaussian-rasterization
Failed to build diff-gaussian-rasterization
ERROR: Could not build wheels for diff-gaussian-rasterization, which is required to install pyproject.toml-based projects
```
