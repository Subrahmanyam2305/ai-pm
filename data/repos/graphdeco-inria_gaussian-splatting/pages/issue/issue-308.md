---
title: 'ImportError: DLL load failed'
type: issue
slug: issue-308
createdAt: '2023-10-10T21:21:36Z'
number: 308
state: open
labels: []
author: Schmidi321
assignees: []
comments: 1
created_at: '2023-10-10T21:21:36Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/308'
---
# ImportError: DLL load failed

**State**: open | **Labels**: none
**Author**: Schmidi321 | **Comments**: 1

I have been struggling through the installation for 2 days, now I am getting the following error message

(gaussian_splatting) C:\Users\Michael\gaussian-splatting>python train.py data/meingarten
Traceback (most recent call last):
  File "train.py", line 16, in <module>
    from gaussian_renderer import render, network_gui
  File "C:\Users\Michael\gaussian-splatting\gaussian_renderer\__init__.py", line 15, in <module>
    from scene.gaussian_model import GaussianModel
  File "C:\Users\Michael\gaussian-splatting\scene\__init__.py", line 16, in <module>
    from scene.dataset_readers import sceneLoadTypeCallbacks
  File "C:\Users\Michael\gaussian-splatting\scene\dataset_readers.py", line 24, in <module>
    from scene.gaussian_model import BasicPointCloud
  File "C:\Users\Michael\gaussian-splatting\scene\gaussian_model.py", line 20, in <module>
    from simple_knn._C import distCUDA2
ImportError: DLL load failed: Die angegebene Prozedur wurde nicht gefunden.

(gaussian_splatting) C:\Users\Michael\gaussian-splatting>
