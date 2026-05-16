---
title: Simple_knn wheel not building in colab with cuda version 12.4
type: issue
slug: issue-1150
createdAt: '2025-02-03T03:34:12Z'
number: 1150
state: open
labels: []
author: shirshabose
assignees: []
comments: 3
created_at: '2025-02-03T03:34:12Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1150'
---
# Simple_knn wheel not building in colab with cuda version 12.4

**State**: open | **Labels**: none
**Author**: shirshabose | **Comments**: 3

I am trying to install the gaussian-splatting in colab as given in the repo.
While install the file - simple_knn through this line:

!pip install -q /content/gaussian-splatting/submodules/simple-knn

I am getting errors like this:

  **error: subprocess-exited-with-error**
  
  **× python setup.py bdist_wheel did not run successfully.**
  **│ exit code: 1**
  **╰─> See above for output.**
  
  **note: This error originates from a subprocess, and is likely not a problem with pip.**
  **Building wheel for simple_knn (setup.py) ... error**
  **ERROR: Failed building wheel for simple_knn**
**ERROR: ERROR: Failed to build installable wheels for some pyproject.toml based projects (simple_knn)**


After doing !nvidia-smi, i get the configuration of my cuda system as:
+-----------------------------------------------------------------------------------------+
| NVIDIA-SMI 550.54.15              Driver Version: 550.54.15      CUDA Version: 12.4     |
|-----------------------------------------+------------------------+----------------------+
| GPU  Name                 Persistence-M | Bus-Id          Disp.A | Volatile Uncorr. ECC |
| Fan  Temp   Perf          Pwr:Usage/Cap |           Memory-Usage | GPU-Util  Compute M. |
|                                         |                        |               MIG M. |
|=========================================+========================+======================|
|   0  Tesla T4                       Off |   00000000:00:04.0 Off |                    0 |
| N/A   45C    P8             11W /   70W |       0MiB /  15360MiB |      0%      Default |
|                                         |                        |                  N/A |
+-----------------------------------------+------------------------+----------------------+
                                                                                         
+-----------------------------------------------------------------------------------------+
| Processes:                                                                              |
|  GPU   GI   CI        PID   Type   Process name                              GPU Memory |
|        ID   ID                                                               Usage      |
|=========================================================================================|
|  No running processes found                                                             |
+-----------------------------------------------------------------------------------------+

The torch version in colab used is **2.5.1+cu124**

Please help regarding how to solve this issue
