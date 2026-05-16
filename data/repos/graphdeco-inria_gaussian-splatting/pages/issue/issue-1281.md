---
title: pip install submodules/diff-gaussian-rasterization problem
type: issue
slug: issue-1281
createdAt: '2025-10-22T07:53:33Z'
number: 1281
state: closed
labels: []
author: ionLi
assignees: []
comments: 5
created_at: '2025-10-22T07:53:33Z'
closed_at: '2025-10-22T13:37:44Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1281'
---
# pip install submodules/diff-gaussian-rasterization problem

**State**: closed | **Labels**: none
**Author**: ionLi | **Comments**: 5

my system is ubunt22.04
use pycharm
python=3.10
cuda=11.8
torch                     2.7.1+cu118              
torchaudio                2.7.1+cu118       
torchvision               0.22.1+cu118 

the gcc and g++ version
```
> gcc --version
gcc (Ubuntu 11.4.0-1ubuntu1~22.04) 11.4.0c --version                                                                                                                                                                                                         7s py 3dgs 15:49:31
Copyright (C) 2021 Free Software Foundation, Inc.
This is free software; see the source for copying conditions.  There is NO
warranty; not even for MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.

> g++ --version
g++ (Ubuntu 11.4.0-1ubuntu1~22.04) 11.4.0+ --version                                                                                                                                                                                                            py 3dgs 15:52:28
Copyright (C) 2021 Free Software Foundation, Inc.
This is free software; see the source for copying conditions.  There is NO
warranty; not even for MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE
```
the process of install diff-gaussian-rasterization

```
Processing ./submodules/diff-gaussian-rasterization
  Preparing metadata (setup.py) ... done
Building wheels for collected packages: diff_gaussian_rasterization
  Building wheel for diff_gaussian_rasterization (setup.py) ... error
  error: subprocess-exited-with-error
  
  × python setup.py bdist_wheel did not run successfully.
  │ exit code: 1
  ╰─> [105 lines of output]
      running bdist_wheel
      running build
      running build_py
      creating build/lib.linux-x86_64-cpython-310/diff_gaussian_rasterization
      copying diff_gaussian_rasterization/__init__.py -> build/lib.linux-x86_64-cpython-310/diff_gaussian_rasterization
      running build_ext
      /home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/utils/cpp_extension.py:490: UserWarning: There are no g++ version bounds defined for CUDA version 11.8
        warnings.warn(f'There are no {compiler_name} version bounds defined for CUDA version {cuda_str_version}')
      building 'diff_gaussian_rasterization._C' extension
      creating /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/cuda_rasterizer
      /home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/utils/cpp_extension.py:2356: UserWarning: TORCH_CUDA_ARCH_LIST is not set, all archs for visible cards are included for compilation.
      If this is not desired, please set os.environ['TORCH_CUDA_ARCH_LIST'].
        warnings.warn(
      Emitting ninja build file /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/build.ninja...
      Compiling objects...
      Allowing ninja to set a default number of workers... (overridable by setting the environment variable MAX_JOBS=N)
      [1/5] g++ -MMD -MF /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/ext.o.d -Wno-unused-result -Wsign-compare -DNDEBUG -fwrapv -O2 -Wall -fPIC -O2 -isystem /home/dell/anaconda3/envs/3dgs/include -fPIC -O2 -isystem /home/dell/anaconda3/envs/3dgs/include -fPIC -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include/torch/csrc/api/include -I/usr/local/cuda-11.8/include -I/home/dell/anaconda3/envs/3dgs/include/python3.10 -c -c /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/ext.cpp -o /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/ext.o -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1016"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=1 -std=c++17
      FAILED: /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/ext.o
      g++ -MMD -MF /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/ext.o.d -Wno-unused-result -Wsign-compare -DNDEBUG -fwrapv -O2 -Wall -fPIC -O2 -isystem /home/dell/anaconda3/envs/3dgs/include -fPIC -O2 -isystem /home/dell/anaconda3/envs/3dgs/include -fPIC -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include/torch/csrc/api/include -I/usr/local/cuda-11.8/include -I/home/dell/anaconda3/envs/3dgs/include/python3.10 -c -c /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/ext.cpp -o /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/ext.o -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1016"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=1 -std=c++17
      <command-line>: fatal error: /usr/local/cuda-11.8/include/stdc-predef.h: 权限不够
      compilation terminated.
      [2/5] /usr/local/cuda-11.8/bin/nvcc --generate-dependencies-with-compile --dependency-output /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/cuda_rasterizer/backward.o.d -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include/torch/csrc/api/include -I/usr/local/cuda-11.8/include -I/home/dell/anaconda3/envs/3dgs/include/python3.10 -c -c /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/backward.cu -o /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/cuda_rasterizer/backward.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1016"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=1 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86 -ccbin gcc -std=c++17
      FAILED: /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/cuda_rasterizer/backward.o
      /usr/local/cuda-11.8/bin/nvcc --generate-dependencies-with-compile --dependency-output /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/cuda_rasterizer/backward.o.d -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include/torch/csrc/api/include -I/usr/local/cuda-11.8/include -I/home/dell/anaconda3/envs/3dgs/include/python3.10 -c -c /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/backward.cu -o /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/cuda_rasterizer/backward.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1016"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=1 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86 -ccbin gcc -std=c++17
      <command-line>: fatal error: /usr/local/cuda-11.8/include/stdc-predef.h: 权限不够
      compilation terminated.
      [3/5] /usr/local/cuda-11.8/bin/nvcc --generate-dependencies-with-compile --dependency-output /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/cuda_rasterizer/forward.o.d -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include/torch/csrc/api/include -I/usr/local/cuda-11.8/include -I/home/dell/anaconda3/envs/3dgs/include/python3.10 -c -c /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/forward.cu -o /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/cuda_rasterizer/forward.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1016"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=1 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86 -ccbin gcc -std=c++17
      FAILED: /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/cuda_rasterizer/forward.o
      /usr/local/cuda-11.8/bin/nvcc --generate-dependencies-with-compile --dependency-output /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/cuda_rasterizer/forward.o.d -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include/torch/csrc/api/include -I/usr/local/cuda-11.8/include -I/home/dell/anaconda3/envs/3dgs/include/python3.10 -c -c /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/forward.cu -o /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/cuda_rasterizer/forward.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1016"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=1 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86 -ccbin gcc -std=c++17
      <command-line>: fatal error: /usr/local/cuda-11.8/include/stdc-predef.h: 权限不够
      compilation terminated.
      [4/5] /usr/local/cuda-11.8/bin/nvcc --generate-dependencies-with-compile --dependency-output /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/rasterize_points.o.d -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include/torch/csrc/api/include -I/usr/local/cuda-11.8/include -I/home/dell/anaconda3/envs/3dgs/include/python3.10 -c -c /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/rasterize_points.cu -o /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/rasterize_points.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1016"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=1 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86 -ccbin gcc -std=c++17
      FAILED: /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/rasterize_points.o
      /usr/local/cuda-11.8/bin/nvcc --generate-dependencies-with-compile --dependency-output /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/rasterize_points.o.d -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include/torch/csrc/api/include -I/usr/local/cuda-11.8/include -I/home/dell/anaconda3/envs/3dgs/include/python3.10 -c -c /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/rasterize_points.cu -o /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/rasterize_points.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1016"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=1 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86 -ccbin gcc -std=c++17
      <command-line>: fatal error: /usr/local/cuda-11.8/include/stdc-predef.h: 权限不够
      compilation terminated.
      [5/5] /usr/local/cuda-11.8/bin/nvcc --generate-dependencies-with-compile --dependency-output /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/cuda_rasterizer/rasterizer_impl.o.d -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include/torch/csrc/api/include -I/usr/local/cuda-11.8/include -I/home/dell/anaconda3/envs/3dgs/include/python3.10 -c -c /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/rasterizer_impl.cu -o /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/cuda_rasterizer/rasterizer_impl.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1016"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=1 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86 -ccbin gcc -std=c++17
      FAILED: /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/cuda_rasterizer/rasterizer_impl.o
      /usr/local/cuda-11.8/bin/nvcc --generate-dependencies-with-compile --dependency-output /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/cuda_rasterizer/rasterizer_impl.o.d -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include -I/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/include/torch/csrc/api/include -I/usr/local/cuda-11.8/include -I/home/dell/anaconda3/envs/3dgs/include/python3.10 -c -c /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/rasterizer_impl.cu -o /home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-310/cuda_rasterizer/rasterizer_impl.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1016"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=1 -gencode=arch=compute_86,code=compute_86 -gencode=arch=compute_86,code=sm_86 -ccbin gcc -std=c++17
      <command-line>: fatal error: /usr/local/cuda-11.8/include/stdc-predef.h: 权限不够
      compilation terminated.
      ninja: build stopped: subcommand failed.
      Traceback (most recent call last):
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/utils/cpp_extension.py", line 2506, in _run_ninja_build
          subprocess.run(
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/subprocess.py", line 526, in run
          raise CalledProcessError(retcode, process.args,
      subprocess.CalledProcessError: Command '['ninja', '-v']' returned non-zero exit status 1.
      
      The above exception was the direct cause of the following exception:
      
      Traceback (most recent call last):
        File "<string>", line 2, in <module>
        File "<pip-setuptools-caller>", line 34, in <module>
        File "/home/dell/project/gaussian-splatting/submodules/diff-gaussian-rasterization/setup.py", line 17, in <module>
          setup(
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/__init__.py", line 115, in setup
          return distutils.core.setup(**attrs)
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/_distutils/core.py", line 186, in setup
          return run_commands(dist)
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/_distutils/core.py", line 202, in run_commands
          dist.run_commands()
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/_distutils/dist.py", line 1002, in run_commands
          self.run_command(cmd)
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/dist.py", line 1102, in run_command
          super().run_command(command)
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/_distutils/dist.py", line 1021, in run_command
          cmd_obj.run()
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/command/bdist_wheel.py", line 370, in run
          self.run_command("build")
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/_distutils/cmd.py", line 357, in run_command
          self.distribution.run_command(command)
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/dist.py", line 1102, in run_command
          super().run_command(command)
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/_distutils/dist.py", line 1021, in run_command
          cmd_obj.run()
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/_distutils/command/build.py", line 135, in run
          self.run_command(cmd_name)
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/_distutils/cmd.py", line 357, in run_command
          self.distribution.run_command(command)
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/dist.py", line 1102, in run_command
          super().run_command(command)
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/_distutils/dist.py", line 1021, in run_command
          cmd_obj.run()
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/command/build_ext.py", line 96, in run
          _build_ext.run(self)
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/_distutils/command/build_ext.py", line 368, in run
          self.build_extensions()
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/utils/cpp_extension.py", line 1010, in build_extensions
          build_ext.build_extensions(self)
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/_distutils/command/build_ext.py", line 484, in build_extensions
          self._build_extensions_serial()
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/_distutils/command/build_ext.py", line 510, in _build_extensions_serial
          self.build_extension(ext)
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/command/build_ext.py", line 261, in build_extension
          _build_ext.build_extension(self, ext)
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/setuptools/_distutils/command/build_ext.py", line 565, in build_extension
          objects = self.compiler.compile(
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/utils/cpp_extension.py", line 815, in unix_wrap_ninja_compile
          _write_ninja_file_and_compile_objects(
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/utils/cpp_extension.py", line 2159, in _write_ninja_file_and_compile_objects
          _run_ninja_build(
        File "/home/dell/anaconda3/envs/3dgs/lib/python3.10/site-packages/torch/utils/cpp_extension.py", line 2522, in _run_ninja_build
          raise RuntimeError(message) from e
      RuntimeError: Error compiling objects for extension
      [end of output]
  
  note: This error originates from a subprocess, and is likely not a problem with pip.
  ERROR: Failed building wheel for diff_gaussian_rasterization
  Running setup.py clean for diff_gaussian_rasterization
Failed to build diff_gaussian_rasterization

[notice] A new release of pip is available: 25.0.1 -> 25.2
[notice] To update, run: pip install --upgrade pip
ERROR: Failed to build installable wheels for some pyproject.toml based projects (diff_gaussian_rasterization)
```




