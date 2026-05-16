---
title: 安装diff-gaussian-rasterization后进行测试，报错
type: issue
slug: issue-1302
createdAt: '2025-12-28T13:13:15Z'
number: 1302
state: open
labels: []
author: Harryhaozhu
assignees: []
comments: 0
created_at: '2025-12-28T13:13:15Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1302'
---
# 安装diff-gaussian-rasterization后进行测试，报错

**State**: open | **Labels**: none
**Author**: Harryhaozhu | **Comments**: 0

>>> from diff_gaussian_rasterization import SparseGaussianAdam
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
  File "/home/zhn/3dgs/submodules/diff-gaussian-rasterization/diff_gaussian_rasterization/__init__.py", line 15, in <module>
    from . import _C
ImportError: cannot import name '_C' from partially initialized module 'diff_gaussian_rasterization' (most likely due to a circular import) (/home/zhn/3dgs/submodules/diff-gaussian-rasterization/diff_gaussian_rasterization/__init__.py)
