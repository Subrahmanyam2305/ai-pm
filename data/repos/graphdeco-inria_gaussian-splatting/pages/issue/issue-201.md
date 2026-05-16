---
title: Help - Problem Installing pip dependencies
type: issue
slug: issue-201
createdAt: '2023-09-15T18:23:19Z'
number: 201
state: closed
labels: []
author: gcorrfoto
assignees: []
comments: 2
created_at: '2023-09-15T18:23:19Z'
closed_at: '2023-09-22T13:10:36Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/201'
---
# Help - Problem Installing pip dependencies

**State**: closed | **Labels**: none
**Author**: gcorrfoto | **Comments**: 2

Hi, after:

> (gaussian-splatting) C:\Users\gcorr\gaussian-splatting>pip install submodules\diff-gaussian-rasterization


I am receiving this errors and I don't know how to solve them:

> Processing c:\users\gcorr\gaussian-splatting\submodules\diff-gaussian-rasterization
  Preparing metadata (setup.py) ... done
Building wheels for collected packages: diff-gaussian-rasterization
  Building wheel for diff-gaussian-rasterization (setup.py) ... error
  error: subprocess-exited-with-error

  × python setup.py bdist_wheel did not run successfully.
  │ exit code: 1
  ╰─> [54 lines of output]
      No CUDA runtime is found, using CUDA_HOME='C:/Program Files/NVIDIA GPU Computing Toolkit/CUDA\v11.8'
      running bdist_wheel
      running build
      running build_py
      creating build\lib.win-amd64-cpython-38
      creating build\lib.win-amd64-cpython-38\diff_gaussian_rasterization
      copying diff_gaussian_rasterization\__init__.py -> build\lib.win-amd64-cpython-38\diff_gaussian_rasterization
      running build_ext
      Traceback (most recent call last):
        File "<string>", line 2, in <module>
        File "<pip-setuptools-caller>", line 34, in <module>
        File "C:\Users\gcorr\gaussian-splatting\submodules\diff-gaussian-rasterization\setup.py", line 17, in <module>
          setup(
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\setuptools\__init__.py", line 107, in setup
          return distutils.core.setup(**attrs)
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\setuptools\_distutils\core.py", line 185, in setup
          return run_commands(dist)
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\setuptools\_distutils\core.py", line 201, in run_commands
          dist.run_commands()
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\setuptools\_distutils\dist.py", line 969, in run_commands
          self.run_command(cmd)
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\setuptools\dist.py", line 1234, in run_command
          super().run_command(command)
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\wheel\bdist_wheel.py", line 325, in run
          self.run_command("build")
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\setuptools\_distutils\cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\setuptools\dist.py", line 1234, in run_command
          super().run_command(command)
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\setuptools\_distutils\command\build.py", line 131, in run
          self.run_command(cmd_name)
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\setuptools\_distutils\cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\setuptools\dist.py", line 1234, in run_command
          super().run_command(command)
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\setuptools\command\build_ext.py", line 84, in run
          _build_ext.run(self)
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\setuptools\_distutils\command\build_ext.py", line 345, in run
          self.build_extensions()
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\torch\utils\cpp_extension.py", line 499, in build_extensions
          _check_cuda_version(compiler_name, compiler_version)
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\torch\utils\cpp_extension.py", line 383, in _check_cuda_version
          torch_cuda_version = packaging.version.parse(torch.version.cuda)
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\pkg_resources\_vendor\packaging\version.py", line 52, in parse
          return Version(version)
        File "C:\Users\gcorr\miniconda3\envs\gaussian-splatting\lib\site-packages\pkg_resources\_vendor\packaging\version.py", line 196, in __init__
          match = self._regex.search(version)
      TypeError: expected string or bytes-like object
      [end of output]

  note: This error originates from a subprocess, and is likely not a problem with pip.
  ERROR: Failed building wheel for diff-gaussian-rasterization
  Running setup.py clean for diff-gaussian-rasterization
Failed to build diff-gaussian-rasterization
ERROR: Could not build wheels for diff-gaussian-rasterization, which is required to install pyproject.toml-based projects
