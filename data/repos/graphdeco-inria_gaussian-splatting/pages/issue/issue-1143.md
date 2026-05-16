---
title: Unable to install submodules
type: issue
slug: issue-1143
createdAt: '2025-01-24T00:56:55Z'
number: 1143
state: closed
labels: []
author: ali-john
assignees: []
comments: 3
created_at: '2025-01-24T00:56:55Z'
closed_at: '2025-01-24T01:44:37Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1143'
---
# Unable to install submodules

**State**: closed | **Labels**: none
**Author**: ali-john | **Comments**: 3

Hello,
I am trying to setup code on Ubuntu 22.04 with Nvidia RTX 4090.
I installed cuda 12.1 and pytorch as well. 
However, when I try to run `pip install submodules/diff-gaussian-rasterization/    `       I get the following error:

Processing ./submodules/diff-gaussian-rasterization
  Preparing metadata (setup.py) ... done
Building wheels for collected packages: diff_gaussian_rasterization
  Building wheel for diff_gaussian_rasterization (setup.py) ... error
  error: subprocess-exited-with-error
  
  × python setup.py bdist_wheel did not run successfully.
  │ exit code: 1
  ╰─> [38 lines of output]
      running bdist_wheel
      /home/netlab/miniconda3/envs/dev/lib/python3.10/site-packages/torch/utils/cpp_extension.py:497: UserWarning: Attempted to use ninja as the BuildExtension backend but we could not find ninja.. Falling back to using the slow distutils backend.
        warnings.warn(msg.format('we could not find ninja.'))
      running build
      running build_py
      creating build/lib.linux-x86_64-cpython-310/diff_gaussian_rasterization
      copying diff_gaussian_rasterization/__init__.py -> build/lib.linux-x86_64-cpython-310/diff_gaussian_rasterization
      running build_ext
      /home/netlab/miniconda3/envs/dev/lib/python3.10/site-packages/torch/utils/cpp_extension.py:361: UserWarning:
      
                                     !! WARNING !!
      
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      Your compiler (g++) is not compatible with the compiler Pytorch was
      built with for this platform, which is g++ on linux. Please
      use g++ to to compile your extension. Alternatively, you may
      compile PyTorch from source using g++, and then you can also use
      g++ to compile your extension.
      
      See https://github.com/pytorch/pytorch/blob/master/CONTRIBUTING.md for help
      with compiling PyTorch from source.
      !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
      
                                    !! WARNING !!
      
        warnings.warn(WRONG_COMPILER_WARNING.format(
      /home/netlab/miniconda3/envs/dev/lib/python3.10/site-packages/torch/utils/cpp_extension.py:426: UserWarning: There are no g++ version bounds defined for CUDA version 12.1
        warnings.warn(f'There are no {compiler_name} version bounds defined for CUDA version {cuda_str_version}')
      building 'diff_gaussian_rasterization._C' extension
      creating build/temp.linux-x86_64-cpython-310/cuda_rasterizer
      /home/netlab/miniconda3/envs/dev/lib/python3.10/site-packages/torch/utils/cpp_extension.py:1964: UserWarning: TORCH_CUDA_ARCH_LIST is not set, all archs for visible cards are included for compilation.
      If this is not desired, please set os.environ['TORCH_CUDA_ARCH_LIST'].
        warnings.warn(
      /usr/local/cuda-12.1/bin/nvcc -I/home/netlab/miniconda3/envs/dev/lib/python3.10/site-packages/torch/include -I/home/netlab/miniconda3/envs/dev/lib/python3.10/site-packages/torch/include/torch/csrc/api/include -I/home/netlab/miniconda3/envs/dev/lib/python3.10/site-packages/torch/include/TH -I/home/netlab/miniconda3/envs/dev/lib/python3.10/site-packages/torch/include/THC -I/usr/local/cuda-12.1/include -I/home/netlab/miniconda3/envs/dev/include/python3.10 -c cuda_rasterizer/backward.cu -o build/temp.linux-x86_64-cpython-310/cuda_rasterizer/backward.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options '-fPIC' -I/home/netlab/Desktop/dev/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H -DPYBIND11_COMPILER_TYPE=\"_gcc\" -DPYBIND11_STDLIB=\"_libstdcpp\" -DPYBIND11_BUILD_ABI=\"_cxxabi1011\" -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_89,code=compute_89 -gencode=arch=compute_89,code=sm_89 -std=c++17
      gcc: fatal error: cannot execute ‘cc1plus’: execvp: No such file or directory
      compilation terminated.
      nvcc fatal   : Failed to preprocess host compiler properties.
      error: command '/usr/local/cuda-12.1/bin/nvcc' failed with exit code 1
      [end of output]
  
  note: This error originates from a subprocess, and is likely not a problem with pip.
  ERROR: Failed building wheel for diff_gaussian_rasterization
  Running setup.py clean for diff_gaussian_rasterization
Failed to build diff_gaussian_rasterization
ERROR: ERROR: Failed to build installable wheels for some pyproject.toml based projects (diff_gaussian_rasterization) 

$ python --version
         Python 3.10.12
$ gcc --version
       gcc (Ubuntu 11.4.0-1ubuntu1~22.04) 11.4.0

Thanks.




