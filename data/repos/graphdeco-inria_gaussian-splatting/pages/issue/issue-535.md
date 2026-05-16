---
title: Unable to install the submodules with pip
type: issue
slug: issue-535
createdAt: '2023-12-09T01:37:18Z'
number: 535
state: closed
labels: []
author: karthikey97
assignees: []
comments: 12
created_at: '2023-12-09T01:37:18Z'
closed_at: '2023-12-30T09:47:39Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/535'
---
# Unable to install the submodules with pip

**State**: closed | **Labels**: none
**Author**: karthikey97 | **Comments**: 12

I have been trying quite a bit to get this repo to work. I am getting stuck at the installation of the sub modules. 
Here is the error log I'm getting getting. Any help is greatly appreciated.

```
Processing ./submodules/diff-gaussian-rasterization
  Preparing metadata (setup.py): started
  Preparing metadata (setup.py): finished with status 'done'
Building wheels for collected packages: diff-gaussian-rasterization
  Building wheel for diff-gaussian-rasterization (setup.py): started
  Building wheel for diff-gaussian-rasterization (setup.py): finished with status 'error'
  error: subprocess-exited-with-error
  
  × python setup.py bdist_wheel did not run successfully.
  │ exit code: 1
  ╰─> [94 lines of output]
      running bdist_wheel
      running build
      running build_py
      creating build
      creating build/lib.linux-x86_64-cpython-38
      creating build/lib.linux-x86_64-cpython-38/diff_gaussian_rasterization
      copying diff_gaussian_rasterization/__init__.py -> build/lib.linux-x86_64-cpython-38/diff_gaussian_rasterization
      running build_ext
      /home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/utils/cpp_extension.py:398: UserWarning: There are no g++ version bounds defined for CUDA version 11.8
        warnings.warn(f'There are no {compiler_name} version bounds defined for CUDA version {cuda_str_version}')
      building 'diff_gaussian_rasterization._C' extension
      creating /home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-38
      creating /home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-38/cuda_rasterizer
      Emitting ninja build file /home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-38/build.ninja...
      Compiling objects...
      Using envvar MAX_JOBS (1) as the number of workers...
      [1/5] /home/sp53252/anaconda3/pkgs/cuda-nvcc-11.8.89-0/bin/nvcc  -I/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/include -I/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/include/torch/csrc/api/include -I/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/include/TH -I/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/include/THC -I/home/sp53252/anaconda3/pkgs/cuda-nvcc-11.8.89-0/include -I/home/sp53252/anaconda3/envs/gsplat/include/python3.8 -c -c /home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/backward.cu -o /home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-38/cuda_rasterizer/backward.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1011"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_89,code=compute_89 -gencode=arch=compute_89,code=sm_89 -std=c++17
      /home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/auxiliary.h(151): warning #177-D: variable "p_proj" was declared but never referenced
      
      [2/5] /home/sp53252/anaconda3/pkgs/cuda-nvcc-11.8.89-0/bin/nvcc  -I/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/include -I/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/include/torch/csrc/api/include -I/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/include/TH -I/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/include/THC -I/home/sp53252/anaconda3/pkgs/cuda-nvcc-11.8.89-0/include -I/home/sp53252/anaconda3/envs/gsplat/include/python3.8 -c -c /home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/forward.cu -o /home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-38/cuda_rasterizer/forward.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1011"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_89,code=compute_89 -gencode=arch=compute_89,code=sm_89 -std=c++17
      /home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/auxiliary.h(151): warning #177-D: variable "p_proj" was declared but never referenced
      
      [3/5] /home/sp53252/anaconda3/pkgs/cuda-nvcc-11.8.89-0/bin/nvcc  -I/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/include -I/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/include/torch/csrc/api/include -I/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/include/TH -I/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/include/THC -I/home/sp53252/anaconda3/pkgs/cuda-nvcc-11.8.89-0/include -I/home/sp53252/anaconda3/envs/gsplat/include/python3.8 -c -c /home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/rasterizer_impl.cu -o /home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-38/cuda_rasterizer/rasterizer_impl.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1011"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_89,code=compute_89 -gencode=arch=compute_89,code=sm_89 -std=c++17
      FAILED: /home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-38/cuda_rasterizer/rasterizer_impl.o
      /home/sp53252/anaconda3/pkgs/cuda-nvcc-11.8.89-0/bin/nvcc  -I/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/include -I/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/include/torch/csrc/api/include -I/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/include/TH -I/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/include/THC -I/home/sp53252/anaconda3/pkgs/cuda-nvcc-11.8.89-0/include -I/home/sp53252/anaconda3/envs/gsplat/include/python3.8 -c -c /home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/rasterizer_impl.cu -o /home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/build/temp.linux-x86_64-cpython-38/cuda_rasterizer/rasterizer_impl.o -D__CUDA_NO_HALF_OPERATORS__ -D__CUDA_NO_HALF_CONVERSIONS__ -D__CUDA_NO_BFLOAT16_CONVERSIONS__ -D__CUDA_NO_HALF2_OPERATORS__ --expt-relaxed-constexpr --compiler-options ''"'"'-fPIC'"'"'' -I/home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/third_party/glm/ -DTORCH_API_INCLUDE_EXTENSION_H '-DPYBIND11_COMPILER_TYPE="_gcc"' '-DPYBIND11_STDLIB="_libstdcpp"' '-DPYBIND11_BUILD_ABI="_cxxabi1011"' -DTORCH_EXTENSION_NAME=_C -D_GLIBCXX_USE_CXX11_ABI=0 -gencode=arch=compute_89,code=compute_89 -gencode=arch=compute_89,code=sm_89 -std=c++17
      /home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/auxiliary.h(151): warning #177-D: variable "p_proj" was declared but never referenced
      
      /usr/include/cub/detail/device_synchronize.cuh(53): error: identifier "__cudaDeviceSynchronizeDeprecationAvoidance" is undefined
      
      1 error detected in the compilation of "/home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/cuda_rasterizer/rasterizer_impl.cu".
      ninja: build stopped: subcommand failed.
      Traceback (most recent call last):
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/utils/cpp_extension.py", line 1893, in _run_ninja_build
          subprocess.run(
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/subprocess.py", line 516, in run
          raise CalledProcessError(retcode, process.args,
      subprocess.CalledProcessError: Command '['ninja', '-v', '-j', '1']' returned non-zero exit status 1.
      
      The above exception was the direct cause of the following exception:
      
      Traceback (most recent call last):
        File "<string>", line 2, in <module>
        File "<pip-setuptools-caller>", line 34, in <module>
        File "/home/sp53252/gaussian-splatting/submodules/diff-gaussian-rasterization/setup.py", line 17, in <module>
          setup(
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/__init__.py", line 107, in setup
          return distutils.core.setup(**attrs)
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/_distutils/core.py", line 185, in setup
          return run_commands(dist)
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/_distutils/core.py", line 201, in run_commands
          dist.run_commands()
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/_distutils/dist.py", line 969, in run_commands
          self.run_command(cmd)
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/dist.py", line 1234, in run_command
          super().run_command(command)
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/_distutils/dist.py", line 988, in run_command
          cmd_obj.run()
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/wheel/bdist_wheel.py", line 364, in run
          self.run_command("build")
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/_distutils/cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/dist.py", line 1234, in run_command
          super().run_command(command)
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/_distutils/dist.py", line 988, in run_command
          cmd_obj.run()
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/_distutils/command/build.py", line 131, in run
          self.run_command(cmd_name)
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/_distutils/cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/dist.py", line 1234, in run_command
          super().run_command(command)
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/_distutils/dist.py", line 988, in run_command
          cmd_obj.run()
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/command/build_ext.py", line 84, in run
          _build_ext.run(self)
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/_distutils/command/build_ext.py", line 345, in run
          self.build_extensions()
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/utils/cpp_extension.py", line 843, in build_extensions
          build_ext.build_extensions(self)
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/_distutils/command/build_ext.py", line 467, in build_extensions
          self._build_extensions_serial()
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/_distutils/command/build_ext.py", line 493, in _build_extensions_serial
          self.build_extension(ext)
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/command/build_ext.py", line 246, in build_extension
          _build_ext.build_extension(self, ext)
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/setuptools/_distutils/command/build_ext.py", line 548, in build_extension
          objects = self.compiler.compile(
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/utils/cpp_extension.py", line 658, in unix_wrap_ninja_compile
          _write_ninja_file_and_compile_objects(
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/utils/cpp_extension.py", line 1574, in _write_ninja_file_and_compile_objects
          _run_ninja_build(
        File "/home/sp53252/anaconda3/envs/gsplat/lib/python3.8/site-packages/torch/utils/cpp_extension.py", line 1909, in _run_ninja_build
          raise RuntimeError(message) from e
      RuntimeError: Error compiling objects for extension
      [end of output]
  
  note: This error originates from a subprocess, and is likely not a problem with pip.
  ERROR: Failed building wheel for diff-gaussian-rasterization
  Running setup.py clean for diff-gaussian-rasterization
Failed to build diff-gaussian-rasterization
ERROR: Could not build wheels for diff-gaussian-rasterization, which is required to install pyproject.toml-based projects
'''
