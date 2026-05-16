---
title: submodules/ installation error
type: issue
slug: issue-1167
createdAt: '2025-02-17T09:52:10Z'
number: 1167
state: open
labels: []
author: HSIN-0309
assignees: []
comments: 11
created_at: '2025-02-17T09:52:10Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1167'
---
# submodules/ installation error

**State**: open | **Labels**: none
**Author**: HSIN-0309 | **Comments**: 11

I've tried many different kinda approaches to **`pip install submodules/simple-knn`**, **`pip install submodules/diff-gaussian-rasterization`**, and **`pip install submodules/fused-ssim`**.
However it doesn't work. 
So I try the way from another model:
https://github.com/NVlabs/InstantSplat
However, I still met errors....

**HELP!**

(gaussian_splatting) hsin@DESKTOP-RH30P88:/mnt/c/Users/HSIN/NeRF_self/gaussian-splatting$ **`pip install submodules/simple-knn`**
Processing ./submodules/simple-knn
  Preparing metadata (setup.py) ... done
Building wheels for collected packages: simple_knn
  Building wheel for simple_knn (setup.py) ... error
  error: subprocess-exited-with-error

  **× python setup.py bdist_wheel did not run successfully.**
  │ exit code: 1
  ╰─> [48 lines of output]
      running bdist_wheel
      running build
      running build_ext
      Traceback (most recent call last):
        File "<string>", line 2, in <module>
        File "<pip-setuptools-caller>", line 34, in <module>
        File "/mnt/c/Users/HSIN/NeRF_self/gaussian-splatting/submodules/simple-knn/setup.py", line 21, in <module>
          setup(
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/setuptools/__init__.py", line 117, in setup
          return distutils.core.setup(**attrs)
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/setuptools/_distutils/core.py", line 186, in setup
          return run_commands(dist)
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/setuptools/_distutils/core.py", line 202, in run_commands
          dist.run_commands()
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/setuptools/_distutils/dist.py", line 983, in run_commands
          self.run_command(cmd)
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/setuptools/dist.py", line 999, in run_command
          super().run_command(command)
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/setuptools/_distutils/dist.py", line 1002, in run_command
          cmd_obj.run()
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/setuptools/command/bdist_wheel.py", line 379, in run
          self.run_command("build")
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/setuptools/_distutils/cmd.py", line 339, in run_command
          self.distribution.run_command(command)
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/setuptools/dist.py", line 999, in run_command
          super().run_command(command)
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/setuptools/_distutils/dist.py", line 1002, in run_command
          cmd_obj.run()
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/setuptools/_distutils/command/build.py", line 136, in run
          self.run_command(cmd_name)
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/setuptools/_distutils/cmd.py", line 339, in run_command
          self.distribution.run_command(command)
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/setuptools/dist.py", line 999, in run_command
          super().run_command(command)
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/setuptools/_distutils/dist.py", line 1002, in run_command
          cmd_obj.run()
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/setuptools/command/build_ext.py", line 99, in run
          _build_ext.run(self)
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/setuptools/_distutils/command/build_ext.py", line 365, in run
          self.build_extensions()
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/torch/utils/cpp_extension.py", line 552, in build_extensions
          _check_cuda_version(compiler_name, compiler_version)
        File "/home/hsin/miniconda3/envs/gaussian_splatting/lib/python3.10/site-packages/torch/utils/cpp_extension.py", line 447, in _check_cuda_version
          raise RuntimeError(CUDA_MISMATCH_MESSAGE.format(cuda_str_version, torch.version.cuda))
      RuntimeError:
      The detected CUDA version (12.0) mismatches the version that was used to compile
      PyTorch (11.8). Please make sure to use the same CUDA versions.

      [end of output]

  note: This error originates from a subprocess, and is likely not a problem with pip.
  ERROR: Failed building wheel for simple_knn
  Running setup.py clean for simple_knn
Failed to build simple_knn
ERROR: Failed to build installable wheels for some pyproject.toml based projects (simple_knn)
