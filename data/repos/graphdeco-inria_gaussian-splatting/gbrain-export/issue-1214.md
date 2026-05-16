---
title: >-
  I encountered a problem when running "pip install
  submodules/diff-gaussian-rasterization". Help is urgently needed!
type: issue
tags:
  - issue
---
# I encountered a problem when running "pip install submodules/diff-gaussian-rasterization". Help is urgently needed!

**State**: open | **Labels**: none
**Author**: Rone4567 | **Comments**: 3

Processing d:\3dgs\gaussian-splatting\submodules\diff-gaussian-rasterization
  Preparing metadata (setup.py) ... done
Building wheels for collected packages: diff_gaussian_rasterization
  Building wheel for diff_gaussian_rasterization (setup.py) ... error
  error: subprocess-exited-with-error

  × python setup.py bdist_wheel did not run successfully.
  │ exit code: 1
  ╰─> [7 lines of output]
      running bdist_wheel
      running build
      running build_py
      creating build\lib.win-amd64-cpython-39\diff_gaussian_rasterization
      copying diff_gaussian_rasterization\__init__.py -> build\lib.win-amd64-cpython-39\diff_gaussian_rasterization
      running build_ext
      error: [WinError 2] 系统找不到指定的文件。
      [end of output]

  note: This error originates from a subprocess, and is likely not a problem with pip.
  ERROR: Failed building wheel for diff_gaussian_rasterization
  Running setup.py clean for diff_gaussian_rasterization
Failed to build diff_gaussian_rasterization
ERROR: Failed to build installable wheels for some pyproject.toml based projects (diff_gaussian_rasterization)

(gaussian-splatting2) D:\3dgs\gaussian-splatting>ERROR: Failed to build installable wheels for some pyproject.toml based projects (diff_gaussian_rasterization)
'ERROR:' 不是内部或外部命令，也不是可运行的程序
或批处理文件。

