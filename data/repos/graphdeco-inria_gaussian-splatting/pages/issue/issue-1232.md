---
title: 'ERROR: Failed building wheel for diff_gaussian_rasterization'
type: issue
slug: issue-1232
createdAt: '2025-05-23T05:36:44Z'
number: 1232
state: open
labels: []
author: DiZhang980
assignees: []
comments: 2
created_at: '2025-05-23T05:36:44Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1232'
---
# ERROR: Failed building wheel for diff_gaussian_rasterization

**State**: open | **Labels**: none
**Author**: DiZhang980 | **Comments**: 2

Nvidia RTX 5070Ti
System: Ubuntu 24.04 
 Name                    Version                   Build  Channel
torch                     2.8.0.dev20250420+cu128          pypi_0    pypi
torchaudio                2.6.0.dev20250420+cu128          pypi_0    pypi
torchvision               0.22.0.dev20250420+cu128          pypi_0    pypi

And it's ok if I run "python -c "import torch; print(torch.cuda.is_available())""

When I run "pip install submodules/diff-gaussian-rasterization/",  there is a issue:

```
Traceback (most recent call last):
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/torch/utils/cpp_extension.py", line 2556, in _run_ninja_build
          subprocess.run(
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/subprocess.py", line 526, in run
          raise CalledProcessError(retcode, process.args,
      subprocess.CalledProcessError: Command '['ninja', '-v']' returned non-zero exit status 1.
      
      The above exception was the direct cause of the following exception:
      
      Traceback (most recent call last):
        File "<string>", line 2, in <module>
        File "<pip-setuptools-caller>", line 35, in <module>
        File "/home/dizhang/Projects/learning/gaussian-splatting/submodules/diff-gaussian-rasterization/setup.py", line 17, in <module>
          setup(
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/__init__.py", line 115, in setup
          return distutils.core.setup(**attrs)
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/_distutils/core.py", line 186, in setup
          return run_commands(dist)
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/_distutils/core.py", line 202, in run_commands
          dist.run_commands()
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/_distutils/dist.py", line 1002, in run_commands
          self.run_command(cmd)
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/dist.py", line 1102, in run_command
          super().run_command(command)
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/_distutils/dist.py", line 1021, in run_command
          cmd_obj.run()
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/command/bdist_wheel.py", line 370, in run
          self.run_command("build")
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/_distutils/cmd.py", line 357, in run_command
          self.distribution.run_command(command)
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/dist.py", line 1102, in run_command
          super().run_command(command)
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/_distutils/dist.py", line 1021, in run_command
          cmd_obj.run()
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/_distutils/command/build.py", line 135, in run
          self.run_command(cmd_name)
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/_distutils/cmd.py", line 357, in run_command
          self.distribution.run_command(command)
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/dist.py", line 1102, in run_command
          super().run_command(command)
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/_distutils/dist.py", line 1021, in run_command
          cmd_obj.run()
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/command/build_ext.py", line 96, in run
          _build_ext.run(self)
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/_distutils/command/build_ext.py", line 368, in run
          self.build_extensions()
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/torch/utils/cpp_extension.py", line 1052, in build_extensions
          build_ext.build_extensions(self)
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/_distutils/command/build_ext.py", line 484, in build_extensions
          self._build_extensions_serial()
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/_distutils/command/build_ext.py", line 510, in _build_extensions_serial
          self.build_extension(ext)
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/command/build_ext.py", line 261, in build_extension
          _build_ext.build_extension(self, ext)
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/Cython/Distutils/build_ext.py", line 135, in build_extension
          super(build_ext, self).build_extension(ext)
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/setuptools/_distutils/command/build_ext.py", line 565, in build_extension
          objects = self.compiler.compile(
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/torch/utils/cpp_extension.py", line 836, in unix_wrap_ninja_compile
          _write_ninja_file_and_compile_objects(
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/torch/utils/cpp_extension.py", line 2209, in _write_ninja_file_and_compile_objects
          _run_ninja_build(
        File "/home/dizhang/.conda/envs/pytorch2.6/lib/python3.10/site-packages/torch/utils/cpp_extension.py", line 2573, in _run_ninja_build
          raise RuntimeError(message) from e
      RuntimeError: Error compiling objects for extension
      [end of output]
  
  note: This error originates from a subprocess, and is likely not a problem with pip.
  ERROR: Failed building wheel for diff_gaussian_rasterization
  Running setup.py clean for diff_gaussian_rasterization
Failed to build diff_gaussian_rasterization
ERROR: Failed to build installable wheels for some pyproject.toml based projects (diff_gaussian_rasterization)


```


