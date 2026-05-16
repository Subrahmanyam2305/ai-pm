---
title: >-
  submodules installation: error: [WinError 2] The system cannot find the file
  specified
type: issue
slug: issue-841
createdAt: '2024-06-07T13:31:24Z'
number: 841
state: closed
labels: []
author: nguyenhuykhang
assignees: []
comments: 2
created_at: '2024-06-07T13:31:24Z'
closed_at: '2024-06-07T14:55:53Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/841'
---
# submodules installation: error: [WinError 2] The system cannot find the file specified

**State**: closed | **Labels**: none
**Author**: nguyenhuykhang | **Comments**: 2

  Preparing metadata (setup.py) ... done
Building wheels for collected packages: diff_gaussian_rasterization
  Building wheel for diff_gaussian_rasterization (setup.py) ... error
  error: subprocess-exited-with-error

  × python setup.py bdist_wheel did not run successfully.
  │ exit code: 1
  ╰─> [8 lines of output]
      running bdist_wheel
      running build
      running build_py
      creating build\lib.win-amd64-cpython-310
      creating build\lib.win-amd64-cpython-310\diff_gaussian_rasterization
      copying diff_gaussian_rasterization\__init__.py -> build\lib.win-amd64-cpython-310\diff_gaussian_rasterization
      running build_ext
      error: [WinError 2] The system cannot find the file specified
      [end of output]

  note: This error originates from a subprocess, and is likely not a problem with pip.
  ERROR: Failed building wheel for diff_gaussian_rasterization
  Running setup.py clean for diff_gaussian_rasterization
Failed to build diff_gaussian_rasterization
ERROR: Could not build wheels for diff_gaussian_rasterization, which is required to install pyproject.toml-based projects
