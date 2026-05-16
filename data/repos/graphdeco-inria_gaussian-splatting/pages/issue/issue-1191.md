---
title: >-
  Could not find a version that satisfies the requirement opencv-python (from
  versions: none)
type: issue
slug: issue-1191
createdAt: '2025-03-17T12:39:11Z'
number: 1191
state: open
labels: []
author: guodaxaaa
assignees: []
comments: 0
created_at: '2025-03-17T12:39:11Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1191'
---
# Could not find a version that satisfies the requirement opencv-python (from versions: none)

**State**: open | **Labels**: none
**Author**: guodaxaaa | **Comments**: 0

when conda env create --file environment.yml

```
Installing pip dependencies: / Ran pip subprocess with arguments:
['C:\\Users\\32173\\miniconda3\\envs\\gaussian_splatting\\python.exe', '-m', 'pip', 'install', '-U', '-r', 'C:\\Users\\]
Pip subprocess output:
Looking in indexes: https://pypi.tuna.tsinghua.edu.cn/simple
Processing c:\users\32173\gaussian-splatting\submodules\diff-gaussian-rasterization
  Preparing metadata (setup.py): started
  Preparing metadata (setup.py): finished with status 'done'
Processing c:\users\32173\gaussian-splatting\submodules\simple-knn
  Preparing metadata (setup.py): started
  Preparing metadata (setup.py): finished with status 'done'
Processing c:\users\32173\gaussian-splatting\submodules\fused-ssim
  Preparing metadata (setup.py): started
  Preparing metadata (setup.py): finished with status 'done'

Pip subprocess error:
WARNING: Retrying (Retry(total=4, connect=None, read=None, redirect=None, status=None)) after connection broken by 'Pro/
WARNING: Retrying (Retry(total=3, connect=None, read=None, redirect=None, status=None)) after connection broken by 'Pro/
WARNING: Retrying (Retry(total=2, connect=None, read=None, redirect=None, status=None)) after connection broken by 'Pro/
WARNING: Retrying (Retry(total=1, connect=None, read=None, redirect=None, status=None)) after connection broken by 'Pro/
WARNING: Retrying (Retry(total=0, connect=None, read=None, redirect=None, status=None)) after connection broken by 'Pro/
ERROR: Could not find a version that satisfies the requirement opencv-python (from versions: none)
ERROR: No matching distribution found for opencv-python

failed

CondaEnvException: Pip failed

```
can you help me
