---
title: Install submodules\diff-gaussian-rasterization failed
type: issue
slug: issue-572
createdAt: '2023-12-24T12:57:21Z'
number: 572
state: open
labels: []
author: amberhappy
assignees: []
comments: 12
created_at: '2023-12-24T12:57:21Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/572'
---
# Install submodules\diff-gaussian-rasterization failed

**State**: open | **Labels**: none
**Author**: amberhappy | **Comments**: 12


Problems occur when installing submodules. Windows11, cuda version:11.8, python 3.7, torch: 1.13.1

Processing d:\work\gaussian-splatting\submodules\diff-gaussian-rasterization
  Preparing metadata (setup.py) ... done
Building wheels for collected packages: diff-gaussian-rasterization
  Building wheel for diff-gaussian-rasterization (setup.py) ... error
  error: subprocess-exited-with-error

  × python setup.py bdist_wheel did not run successfully.
  │ exit code: 1
  ╰─> [53 lines of output]
      No CUDA runtime is found, using CUDA_HOME='C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8'
      running bdist_wheel
      running build
      running build_py
      running build_ext
      D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py:358: UserWarning: Error checking compiler version for cl.exe: 'cp1' codec can't decode bytes in position 0--1: No mapping for the Unicode character exists in the target code page.
        warnings.warn(f'Error checking compiler version for {compiler}: {error}')
      Traceback (most recent call last):
        File "<string>", line 36, in <module>
        File "<pip-setuptools-caller>", line 34, in <module>
        File "D:\work\gaussian-splatting\submodules\diff-gaussian-rasterization\setup.py", line 32, in <module>
          'build_ext': BuildExtension
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\__init__.py", line 87, in setup
          return distutils.core.setup(**attrs)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\core.py", line 185, in setup
          return run_commands(dist)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\core.py", line 201, in run_commands
          dist.run_commands()
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 969, in run_commands
          self.run_command(cmd)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\dist.py", line 1208, in run_command
          super().run_command(command)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\wheel\bdist_wheel.py", line 325, in run
          self.run_command("build")
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\dist.py", line 1208, in run_command
          super().run_command(command)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build.py", line 132, in run
          self.run_command(cmd_name)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\dist.py", line 1208, in run_command
          super().run_command(command)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\command\build_ext.py", line 84, in run
          _build_ext.run(self)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build_ext.py", line 346, in run
          self.build_extensions()
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 499, in build_extensions
          _check_cuda_version(compiler_name, compiler_version)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 382, in _check_cuda_version
          torch_cuda_version = packaging.version.parse(torch.version.cuda)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\pkg_resources\_vendor\packaging\version.py", line 49, in parse
          return Version(version)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\pkg_resources\_vendor\packaging\version.py", line 264, in __init__
          match = self._regex.search(version)
      TypeError: expected string or bytes-like object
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
  ╰─> [60 lines of output]
      No CUDA runtime is found, using CUDA_HOME='C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v11.8'
      running install
      D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\command\install.py:37: SetuptoolsDeprecationWarning: setup.py install is deprecated. Use build and pip and other standards-based tools.
        setuptools.SetuptoolsDeprecationWarning,
      running build
      running build_py
      creating build\lib.win-amd64-cpython-37
      creating build\lib.win-amd64-cpython-37\diff_gaussian_rasterization
      copying diff_gaussian_rasterization\__init__.py -> build\lib.win-amd64-cpython-37\diff_gaussian_rasterization
      running build_ext
      D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py:358: UserWarning: Error checking compiler version for cl.exe: 'cp1' codec can't decode bytes in position 0--1: No mapping for the Unicode character exists in the target code page.
        warnings.warn(f'Error checking compiler version for {compiler}: {error}')
      Traceback (most recent call last):
        File "<string>", line 36, in <module>
        File "<pip-setuptools-caller>", line 34, in <module>
        File "D:\work\gaussian-splatting\submodules\diff-gaussian-rasterization\setup.py", line 32, in <module>
          'build_ext': BuildExtension
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\__init__.py", line 87, in setup
          return distutils.core.setup(**attrs)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\core.py", line 185, in setup
          return run_commands(dist)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\core.py", line 201, in run_commands
          dist.run_commands()
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 969, in run_commands
          self.run_command(cmd)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\dist.py", line 1208, in run_command
          super().run_command(command)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\command\install.py", line 68, in run
          return orig.install.run(self)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\install.py", line 698, in run
          self.run_command('build')
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\dist.py", line 1208, in run_command
          super().run_command(command)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build.py", line 132, in run
          self.run_command(cmd_name)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\cmd.py", line 318, in run_command
          self.distribution.run_command(command)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\dist.py", line 1208, in run_command
          super().run_command(command)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\dist.py", line 988, in run_command
          cmd_obj.run()
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\command\build_ext.py", line 84, in run
          _build_ext.run(self)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\command\build_ext.py", line 346, in run
          self.build_extensions()
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 499, in build_extensions
          _check_cuda_version(compiler_name, compiler_version)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\torch\utils\cpp_extension.py", line 382, in _check_cuda_version
          torch_cuda_version = packaging.version.parse(torch.version.cuda)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\pkg_resources\_vendor\packaging\version.py", line 49, in parse
          return Version(version)
        File "D:\SoftWare\anaconda3\envs\gaussian_splatting\lib\site-packages\pkg_resources\_vendor\packaging\version.py", line 264, in __init__
          match = self._regex.search(version)
      TypeError: expected string or bytes-like object
      [end of output]

  note: This error originates from a subprocess, and is likely not a problem with pip.
error: legacy-install-failure

× Encountered error while trying to install package.
╰─> diff-gaussian-rasterization

note: This is an issue with the package mentioned above, not pip.
hint: See above for output from the failure.
