---
title: Running into GCC killed issue when installing (RAM Issue?)
type: issue
slug: issue-862
createdAt: '2024-06-21T17:46:32Z'
number: 862
state: open
labels: []
author: frankcsquared
assignees: []
comments: 0
created_at: '2024-06-21T17:46:32Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/862'
---
# Running into GCC killed issue when installing (RAM Issue?)

**State**: open | **Labels**: none
**Author**: frankcsquared | **Comments**: 0

Hi there, I am getting this issue when installing submodules. I am following [https://github.com/graphdeco-inria/gaussian-splatting/issues/332](https://github.com/graphdeco-inria/gaussian-splatting/issues/332) to install.

GCC 6.2.0
CUDA 11.7
Installing on CentOS via SSH into compute cluster.
NVIDIA V100 with Compute Capability 7.0

Is this a RAM issue, should I request more space on the compute node?

I have tried the install using 1GB and 3GB RAM. Does the 24GB VRAM requirement apply to the installation as well?

`Processing ./submodules/diff-gaussian-rasterization
  Preparing metadata (setup.py) ... done
Building wheels for collected packages: diff-gaussian-rasterization
  Building wheel for diff-gaussian-rasterization (setup.py) ... error
  error: subprocess-exited-with-error
  
  × python setup.py bdist_wheel did not run successfully.
  │ exit code: 1
  ╰─> [78 lines of output]
      running bdist_wheel
      running build
      running build_py
      running build_ext
      building 'diff_gaussian_rasterization._C' extension
      Emitting ninja build file /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-37/build.ninja...
      Compiling objects...
      Allowing ninja to set a default number of workers... (overridable by setting the environment variable MAX_JOBS=N)
      [1/2] /cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/bin/nvcc  -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/torch/csrc/api/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/TH -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/THC -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include/python3.7m -c -c /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/rasterize_points.cu -o /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-37/rasterize_points.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1011"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_60,code=compute_60 -gencode=arch=compute_60,code=sm_60 -ccbin /cluster/tools/software/gcc/6.2.0/bin/gcc -std=c++14
      FAILED: /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-37/rasterize_points.o
      /cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/bin/nvcc  -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/torch/csrc/api/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/TH -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/THC -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include/python3.7m -c -c /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/rasterize_points.cu -o /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-37/rasterize_points.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1011"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_60,code=compute_60 -gencode=arch=compute_60,code=sm_60 -ccbin /cluster/tools/software/gcc/6.2.0/bin/gcc -std=c++14
      nvcc error   : 'cicc' died due to signal 9 (Kill signal)
      [2/2] /cluster/tools/software/gcc/6.2.0/bin/g++ -MMD -MF /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-37/ext.o.d -Wsign-compare -DNDEBUG -g -fwrapv -O3 -Wall -Wstrict-prototypes -fPIC -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/torch/csrc/api/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/TH -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/THC -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include/python3.7m -c -c /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/ext.cpp -o /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-37/ext.o -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1011"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -std=c++14
      cc1plus: warning: command line option ‘-Wstrict-prototypes’ is valid for C/ObjC but not for C++
      ninja: build stopped: subcommand failed.
      Traceback (most recent call last):
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/utils/cpp_extension.py", line 1906, in _run_ninja_build
          env=env)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/subprocess.py", line 512, in run
          output=stdout, stderr=stderr)
      subprocess.CalledProcessError: Command '['ninja', '-v']' returned non-zero exit status 1.
      
      The above exception was the direct cause of the following exception:
      
      Traceback (most recent call last):
        File "<string>", line 36, in <module>
        File "<pip-setuptools-caller>", line 34, in <module>
        File "/cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/setup.py", line 32, in <module>
          'build_ext': BuildExtension
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/__init__.py", line 87, in setup
          return distutils.core.setup(**attrs)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/core.py", line 185, in setup
          return run_commands(dist)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/core.py", line 201, in run_commands
          dist.run_commands()
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/dist.py", line 969, in run_commands
          self.run_command(cmd)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/dist.py", line 1208, in run_command
          super().run_command(command)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/dist.py", line 988, in run_command
          cmd_obj.run()
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/wheel/bdist_wheel.py", line 325, in run
          self.run_command("build")
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/dist.py", line 1208, in run_command
          super().run_command(command)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/dist.py", line 988, in run_command
          cmd_obj.run()
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/command/build.py", line 132, in run
          self.run_command(cmd_name)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/dist.py", line 1208, in run_command
          super().run_command(command)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/dist.py", line 988, in run_command
          cmd_obj.run()
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/command/build_ext.py", line 84, in run
          _build_ext.run(self)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/command/build_ext.py", line 346, in run
          self.build_extensions()
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/utils/cpp_extension.py", line 843, in build_extensions
          build_ext.build_extensions(self)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/command/build_ext.py", line 468, in build_extensions
          self._build_extensions_serial()
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/command/build_ext.py", line 494, in _build_extensions_serial
          self.build_extension(ext)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/command/build_ext.py", line 246, in build_extension
          _build_ext.build_extension(self, ext)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/command/build_ext.py", line 556, in build_extension
          depends=ext.depends,
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/utils/cpp_extension.py", line 668, in unix_wrap_ninja_compile
          with_cuda=with_cuda)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/utils/cpp_extension.py", line 1578, in _write_ninja_file_and_compile_objects
          error_prefix='Error compiling objects for extension')
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/utils/cpp_extension.py", line 1916, in _run_ninja_build
          raise RuntimeError(message) from e
      RuntimeError: Error compiling objects for extension
      [end of output]
  
  note: This error originates from a subprocess, and is likely not a problem with pip.
  ERROR: Failed building wheel for diff-gaussian-rasterization
  Running setup.py clean for diff-gaussian-rasterization
Failed to build diff-gaussian-rasterization
Installing collected packages: diff-gaussian-rasterization
  Running setup.py install for diff-gaussian-rasterization ... error
  error: subprocess-exited-with-error
  
  × Running setup.py install for diff-gaussian-rasterization did not run successfully.
  │ exit code: 1
  ╰─> [97 lines of output]
      running install
      /cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/command/install.py:37: SetuptoolsDeprecationWarning: setup.py install is deprecated. Use build and pip and other standards-based tools.
        setuptools.SetuptoolsDeprecationWarning,
      running build
      running build_py
      creating build
      creating build/lib.linux-x86_64-cpython-37
      creating build/lib.linux-x86_64-cpython-37/diff_gaussian_rasterization
      copying diff_gaussian_rasterization/__init__.py -> build/lib.linux-x86_64-cpython-37/diff_gaussian_rasterization
      running build_ext
      building 'diff_gaussian_rasterization._C' extension
      creating /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-37
      creating /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-37/cuda_rasterizer
      Emitting ninja build file /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-37/build.ninja...
      Compiling objects...
      Allowing ninja to set a default number of workers... (overridable by setting the environment variable MAX_JOBS=N)
      [1/5] /cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/bin/nvcc  -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/torch/csrc/api/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/TH -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/THC -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include/python3.7m -c -c /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/forward.cu -o /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-37/cuda_rasterizer/forward.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1011"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_60,code=compute_60 -gencode=arch=compute_60,code=sm_60 -ccbin /cluster/tools/software/gcc/6.2.0/bin/gcc -std=c++14
      /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/auxiliary.h(151): warning #177-D: variable "p_proj" was declared but never referenced
      
      [2/5] /cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/bin/nvcc  -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/torch/csrc/api/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/TH -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/THC -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include/python3.7m -c -c /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/backward.cu -o /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-37/cuda_rasterizer/backward.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1011"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_60,code=compute_60 -gencode=arch=compute_60,code=sm_60 -ccbin /cluster/tools/software/gcc/6.2.0/bin/gcc -std=c++14
      /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/auxiliary.h(151): warning #177-D: variable "p_proj" was declared but never referenced
      
      [3/5] /cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/bin/nvcc  -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/torch/csrc/api/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/TH -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/THC -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include/python3.7m -c -c /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/rasterizer_impl.cu -o /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-37/cuda_rasterizer/rasterizer_impl.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1011"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_60,code=compute_60 -gencode=arch=compute_60,code=sm_60 -ccbin /cluster/tools/software/gcc/6.2.0/bin/gcc -std=c++14
      /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/auxiliary.h(151): warning #177-D: variable "p_proj" was declared but never referenced
      
      [4/5] /cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/bin/nvcc  -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/torch/csrc/api/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/TH -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/THC -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include/python3.7m -c -c /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/rasterize_points.cu -o /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-37/rasterize_points.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1011"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_60,code=compute_60 -gencode=arch=compute_60,code=sm_60 -ccbin /cluster/tools/software/gcc/6.2.0/bin/gcc -std=c++14
      FAILED: /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-37/rasterize_points.o
      /cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/bin/nvcc  -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/torch/csrc/api/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/TH -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/THC -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include/python3.7m -c -c /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/rasterize_points.cu -o /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-37/rasterize_points.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1011"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_60,code=compute_60 -gencode=arch=compute_60,code=sm_60 -ccbin /cluster/tools/software/gcc/6.2.0/bin/gcc -std=c++14
      nvcc error   : 'cicc' died due to signal 9 (Kill signal)
      [5/5] /cluster/tools/software/gcc/6.2.0/bin/g++ -MMD -MF /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-37/ext.o.d -Wsign-compare -DNDEBUG -g -fwrapv -O3 -Wall -Wstrict-prototypes -fPIC -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/torch/csrc/api/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/TH -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/include/THC -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include -I/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/include/python3.7m -c -c /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/ext.cpp -o /cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-37/ext.o -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1011"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -std=c++14
      cc1plus: warning: command line option ‘-Wstrict-prototypes’ is valid for C/ObjC but not for C++
      ninja: build stopped: subcommand failed.
      Traceback (most recent call last):
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/utils/cpp_extension.py", line 1906, in _run_ninja_build
          env=env)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/subprocess.py", line 512, in run
          output=stdout, stderr=stderr)
      subprocess.CalledProcessError: Command '['ninja', '-v']' returned non-zero exit status 1.
      
      The above exception was the direct cause of the following exception:
      
      Traceback (most recent call last):
        File "<string>", line 36, in <module>
        File "<pip-setuptools-caller>", line 34, in <module>
        File "/cluster/home/t111821uhn/gaussian-splatting/submodules/diff-gaussian-rasterization/setup.py", line 32, in <module>
          'build_ext': BuildExtension
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/__init__.py", line 87, in setup
          return distutils.core.setup(**attrs)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/core.py", line 185, in setup
          return run_commands(dist)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/core.py", line 201, in run_commands
          dist.run_commands()
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/dist.py", line 969, in run_commands
          self.run_command(cmd)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/dist.py", line 1208, in run_command
          super().run_command(command)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/dist.py", line 988, in run_command
          cmd_obj.run()
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/command/install.py", line 68, in run
          return orig.install.run(self)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/command/install.py", line 698, in run
          self.run_command('build')
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/dist.py", line 1208, in run_command
          super().run_command(command)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/dist.py", line 988, in run_command
          cmd_obj.run()
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/command/build.py", line 132, in run
          self.run_command(cmd_name)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/dist.py", line 1208, in run_command
          super().run_command(command)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/dist.py", line 988, in run_command
          cmd_obj.run()
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/command/build_ext.py", line 84, in run
          _build_ext.run(self)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/command/build_ext.py", line 346, in run
          self.build_extensions()
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/utils/cpp_extension.py", line 843, in build_extensions
          build_ext.build_extensions(self)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/command/build_ext.py", line 468, in build_extensions
          self._build_extensions_serial()
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/command/build_ext.py", line 494, in _build_extensions_serial
          self.build_extension(ext)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/command/build_ext.py", line 246, in build_extension
          _build_ext.build_extension(self, ext)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/setuptools/_distutils/command/build_ext.py", line 556, in build_extension
          depends=ext.depends,
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/utils/cpp_extension.py", line 668, in unix_wrap_ninja_compile
          with_cuda=with_cuda)
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/utils/cpp_extension.py", line 1578, in _write_ninja_file_and_compile_objects
          error_prefix='Error compiling objects for extension')
        File "/cluster/home/t111821uhn/miniconda3/envs/gaussian_splatting/lib/python3.7/site-packages/torch/utils/cpp_extension.py", line 1916, in _run_ninja_build
          raise RuntimeError(message) from e
      RuntimeError: Error compiling objects for extension
      [end of output]
  
  note: This error originates from a subprocess, and is likely not a problem with pip.
error: legacy-install-failure

× Encountered error while trying to install package.
╰─> diff-gaussian-rasterization`
