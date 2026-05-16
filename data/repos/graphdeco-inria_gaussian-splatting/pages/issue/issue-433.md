---
title: '"pip install submodules\simple-knn" doesn''t work!'
type: issue
slug: issue-433
createdAt: '2023-11-06T15:54:49Z'
number: 433
state: closed
labels: []
author: YJ-142150
assignees: []
comments: 6
created_at: '2023-11-06T15:54:49Z'
closed_at: '2023-11-08T12:07:41Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/433'
---
# "pip install submodules\simple-knn" doesn't work!

**State**: closed | **Labels**: none
**Author**: YJ-142150 | **Comments**: 6

```
(gaussian_splatting) lambdasix@lambdasix-MS-7D32:~/gaussian-splatting$ python train.py -s ./data/360_v2/garden
Traceback (most recent call last):
  File "train.py", line 16, in <module>
    from gaussian_renderer import render, network_gui
  File "/home/lambdasix/gaussian-splatting/gaussian_renderer/__init__.py", line 14, in <module>
    from diff_gaussian_rasterization import GaussianRasterizationSettings, GaussianRasterizer
ModuleNotFoundError: No module named 'diff_gaussian_rasterization'
```
I tried to train it with 360_v2 dataset. But I got thiss error message. 

So I installed  'pip install submodules\simple-knn' and 'pip install submodules\diff-gaussian-rasterization'.
But it results these error.
How can I fix this?
```
(gaussian_splatting) lambdasix@lambdasix-MS-7D32:~/gaussian-splatting$ pip install submodules\simple-knn
ERROR: Could not find a version that satisfies the requirement submodulessimple-knn (from versions: none)
ERROR: No matching distribution found for submodulessimple-knn
(gaussian_splatting) lambdasix@lambdasix-MS-7D32:~/gaussian-splatting$ pip install submodules\diff-gaussian-rasterization
ERROR: Could not find a version that satisfies the requirement submodulesdiff-gaussian-rasterization (from versions: none)
ERROR: No matching distribution found for submodulesdiff-gaussian-rasterization
```


