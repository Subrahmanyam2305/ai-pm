---
title: failed to install diff_gaussian_rasterization
type: issue
slug: issue-659
createdAt: '2024-02-16T09:51:02Z'
number: 659
state: open
labels: []
author: ymy1946676292
assignees: []
comments: 0
created_at: '2024-02-16T09:51:02Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/659'
---
# failed to install diff_gaussian_rasterization

**State**: open | **Labels**: none
**Author**: ymy1946676292 | **Comments**: 0

The following error always occurs when installing this module, please ask which expert can give a solution
``conda activate gaussian_splatting
(gaussian_splatting) root:/splatter-image-main# pip install submodules/diff-gaussian-rasterization/
Looking in indexes: https://pypi.tuna.tsinghua.edu.cn/simple
Processing ./submodules/diff-gaussian-rasterization
  Preparing metadata (setup.py) ... done
Building wheels for collected packages: diff_gaussian_rasterization
  Building wheel for diff_gaussian_rasterization (setup.py) ... error
  error: subprocess-exited-with-error
  
  × python setup.py bdist_wheel did not run successfully.
  │ exit code: 1
  ╰─> [9 lines of output]
      running bdist_wheel
      running build
      running build_py
      creating build
      creating build/lib.linux-x86_64-cpython-37
      creating build/lib.linux-x86_64-cpython-37/diff_gaussian_rasterization
      copying diff_gaussian_rasterization/__init__.py -> build/lib.linux-x86_64-cpython-37/diff_gaussian_rasterization
      running build_ext
      error: [Errno 2] No such file or directory: ':/usr/local/cuda/bin/nvcc': ':/usr/local/cuda/bin/nvcc'
      [end of output]``
