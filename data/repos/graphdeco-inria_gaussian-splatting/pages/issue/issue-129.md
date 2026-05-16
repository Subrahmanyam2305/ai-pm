---
title: Can't build submodules (nvcc error) -- need help getting this to build
type: issue
slug: issue-129
createdAt: '2023-08-26T21:49:44Z'
number: 129
state: closed
labels: []
author: smandava98
assignees: []
comments: 5
created_at: '2023-08-26T21:49:44Z'
closed_at: '2023-08-27T00:30:38Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/129'
---
# Can't build submodules (nvcc error) -- need help getting this to build

**State**: closed | **Labels**: none
**Author**: smandava98 | **Comments**: 5

Hi. I am running this code on a cloud A10 GPU.
I keep getting the below error:

```
Building wheels for collected packages: diff-gaussian-rasterization, simple-knn
  Building wheel for diff-gaussian-rasterization (setup.py): started
  Building wheel for diff-gaussian-rasterization (setup.py): finished with status 'error'
  Running setup.py clean for diff-gaussian-rasterization
  Building wheel for simple-knn (setup.py): started
  Building wheel for simple-knn (setup.py): finished with status 'error'
  Running setup.py clean for simple-knn
Failed to build diff-gaussian-rasterization simple-knn
Installing collected packages: simple-knn, diff-gaussian-rasterization
  Running setup.py install for simple-knn: started
  Running setup.py install for simple-knn: finished with status 'error'

Pip subprocess error:
  error: subprocess-exited-with-error
  
  × python setup.py bdist_wheel did not run successfully.
  │ exit code: 1
  ╰─> [13 lines of output]
      running bdist_wheel
      /home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/utils/cpp_extension.py:411: UserWarning: Attempted to use ninja as the BuildExtension backend but we could not find ninja.. Falling back to using the slow distutils backend.
        warnings.warn(msg.format('we could not find ninja.'))
      running build
      running build_py
      running build_ext
      /home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/utils/cpp_extension.py:820: UserWarning: There are no g++ version bounds defined for CUDA version 11.6
        warnings.warn(f'There are no {compiler_name} version bounds defined for CUDA version {cuda_str_version}')
      building 'diff_gaussian_rasterization._C' extension
      /home/ubuntu/mambaforge/pkgs/cuda-nvcc-11.6.124-hbba6d2d_0/bin/nvcc -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include/torch/csrc/api/include -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include/TH -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include/THC -I/home/ubuntu/mambaforge/pkgs/cuda-nvcc-11.6.124-hbba6d2d_0/include -I/home/ubuntu/mambaforge/envs/gaussian-splatting/include/python3.7m -c cuda_rasterizer/backward.cu -o build/temp.linux-x86_64-cpython-37/cuda_rasterizer/backward.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options '-fPIC' -I/home/ubuntu/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H -DPYBIND11_COMPILER_TYPE=\"_gcc\" -DPYBIND11_STDLIB=\"_libstdcpp\" -DPYBIND11_BUILD_ABI=\"_cxxabi1011\" -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86 -std=c++14
      cc1plus: fatal error: cuda_runtime.h: No such file or directory
      compilation terminated.
      error: command '/home/ubuntu/mambaforge/pkgs/cuda-nvcc-11.6.124-hbba6d2d_0/bin/nvcc' failed with exit code 1
      [end of output]
  
  note: This error originates from a subprocess, and is likely not a problem with pip.
  ERROR: Failed building wheel for diff-gaussian-rasterization
  error: subprocess-exited-with-error
  
  × python setup.py bdist_wheel did not run successfully.
  │ exit code: 1
  ╰─> [16 lines of output]
      running bdist_wheel
      /home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/utils/cpp_extension.py:411: UserWarning: Attempted to use ninja as the BuildExtension backend but we could not find ninja.. Falling back to using the slow distutils backend.
        warnings.warn(msg.format('we could not find ninja.'))
      running build
      running build_ext
      /home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/utils/cpp_extension.py:820: UserWarning: There are no g++ version bounds defined for CUDA version 11.6
        warnings.warn(f'There are no {compiler_name} version bounds defined for CUDA version {cuda_str_version}')
      building 'simple_knn._C' extension
      creating build
      creating build/temp.linux-x86_64-cpython-37
      gcc -pthread -B /home/ubuntu/mambaforge/envs/gaussian-splatting/compiler_compat -Wl,--sysroot=/ -Wsign-compare -DNDEBUG -g -fwrapv -O3 -Wall -Wstrict-prototypes -fPIC -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include/torch/csrc/api/include -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include/TH -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include/THC -I/home/ubuntu/mambaforge/pkgs/cuda-nvcc-11.6.124-hbba6d2d_0/include -I/home/ubuntu/mambaforge/envs/gaussian-splatting/include/python3.7m -c ext.cpp -o build/temp.linux-x86_64-cpython-37/ext.o -DTORCH_API_INCLUDE_EXTENSION_H -DPYBIND11_COMPILER_TYPE=\"_gcc\" -DPYBIND11_STDLIB=\"_libstdcpp\" -DPYBIND11_BUILD_ABI=\"_cxxabi1011\" -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -std=c++14
      cc1plus: warning: command line option ‘-Wstrict-prototypes’ is valid for C/ObjC but not for C++
      /home/ubuntu/mambaforge/pkgs/cuda-nvcc-11.6.124-hbba6d2d_0/bin/nvcc -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include/torch/csrc/api/include -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include/TH -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include/THC -I/home/ubuntu/mambaforge/pkgs/cuda-nvcc-11.6.124-hbba6d2d_0/include -I/home/ubuntu/mambaforge/envs/gaussian-splatting/include/python3.7m -c simple_knn.cu -o build/temp.linux-x86_64-cpython-37/simple_knn.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options '-fPIC' -DTORCH_API_INCLUDE_EXTENSION_H -DPYBIND11_COMPILER_TYPE=\"_gcc\" -DPYBIND11_STDLIB=\"_libstdcpp\" -DPYBIND11_BUILD_ABI=\"_cxxabi1011\" -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86 -std=c++14
      cc1plus: fatal error: cuda_runtime.h: No such file or directory
      compilation terminated.
      error: command '/home/ubuntu/mambaforge/pkgs/cuda-nvcc-11.6.124-hbba6d2d_0/bin/nvcc' failed with exit code 1
      [end of output]
  
  note: This error originates from a subprocess, and is likely not a problem with pip.
  ERROR: Failed building wheel for simple-knn
  error: subprocess-exited-with-error
  
  × Running setup.py install for simple-knn did not run successfully.
  │ exit code: 1
  ╰─> [29 lines of output]
      running install
      /home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/setuptools/_distutils/cmd.py:66: SetuptoolsDeprecationWarning: setup.py install is deprecated.
      !!
      
              ********************************************************************************
              Please avoid running ``setup.py`` directly.
              Instead, use pypa/build, pypa/installer or other
              standards-based tools.
      
              See https://blog.ganssle.io/articles/2021/10/setup-py-deprecated.html for details.
              ********************************************************************************
      
      !!
        self.initialize_options()
      running build
      running build_ext
      /home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/utils/cpp_extension.py:411: UserWarning: Attempted to use ninja as the BuildExtension backend but we could not find ninja.. Falling back to using the slow distutils backend.
        warnings.warn(msg.format('we could not find ninja.'))
      /home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/utils/cpp_extension.py:820: UserWarning: There are no g++ version bounds defined for CUDA version 11.6
        warnings.warn(f'There are no {compiler_name} version bounds defined for CUDA version {cuda_str_version}')
      building 'simple_knn._C' extension
      creating build
      creating build/temp.linux-x86_64-cpython-37
      gcc -pthread -B /home/ubuntu/mambaforge/envs/gaussian-splatting/compiler_compat -Wl,--sysroot=/ -Wsign-compare -DNDEBUG -g -fwrapv -O3 -Wall -Wstrict-prototypes -fPIC -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include/torch/csrc/api/include -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include/TH -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include/THC -I/home/ubuntu/mambaforge/pkgs/cuda-nvcc-11.6.124-hbba6d2d_0/include -I/home/ubuntu/mambaforge/envs/gaussian-splatting/include/python3.7m -c ext.cpp -o build/temp.linux-x86_64-cpython-37/ext.o -DTORCH_API_INCLUDE_EXTENSION_H -DPYBIND11_COMPILER_TYPE=\"_gcc\" -DPYBIND11_STDLIB=\"_libstdcpp\" -DPYBIND11_BUILD_ABI=\"_cxxabi1011\" -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -std=c++14
      cc1plus: warning: command line option ‘-Wstrict-prototypes’ is valid for C/ObjC but not for C++
      /home/ubuntu/mambaforge/pkgs/cuda-nvcc-11.6.124-hbba6d2d_0/bin/nvcc -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include/torch/csrc/api/include -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include/TH -I/home/ubuntu/mambaforge/envs/gaussian-splatting/lib/python3.7/site-packages/torch/include/THC -I/home/ubuntu/mambaforge/pkgs/cuda-nvcc-11.6.124-hbba6d2d_0/include -I/home/ubuntu/mambaforge/envs/gaussian-splatting/include/python3.7m -c simple_knn.cu -o build/temp.linux-x86_64-cpython-37/simple_knn.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options '-fPIC' -DTORCH_API_INCLUDE_EXTENSION_H -DPYBIND11_COMPILER_TYPE=\"_gcc\" -DPYBIND11_STDLIB=\"_libstdcpp\" -DPYBIND11_BUILD_ABI=\"_cxxabi1011\" -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86 -std=c++14
      cc1plus: fatal error: cuda_runtime.h: No such file or directory
      compilation terminated.
      error: command '/home/ubuntu/mambaforge/pkgs/cuda-nvcc-11.6.124-hbba6d2d_0/bin/nvcc' failed with exit code 1
      [end of output]
  
  note: This error originates from a subprocess, and is likely not a problem with pip.
error: legacy-install-failure

× Encountered error while trying to install package.
╰─> simple-knn

note: This is an issue with the package mentioned above, not pip.
hint: See above for output from the failure.

failed

CondaEnvException: Pip failed 
```

All I did was follow the steps on a fresh instance (create conda via environment.yaml) but this keeps happening. Is there anything I am missing?
