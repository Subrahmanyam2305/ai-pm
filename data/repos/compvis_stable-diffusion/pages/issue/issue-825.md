---
title: Fails when creating an environment
type: issue
slug: issue-825
createdAt: '2024-01-13T10:05:58Z'
number: 825
state: closed
labels: []
author: c0debreaker
assignees: []
comments: 2
created_at: '2024-01-13T10:05:58Z'
closed_at: '2024-01-26T04:29:15Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/825'
---
# Fails when creating an environment

**State**: closed | **Labels**: none
**Author**: c0debreaker | **Comments**: 2

I ran this command
```
$ conda env create -f environment.yaml                                                                                                                  ─╯
```

and I encountered these errors. What am I doing wrong?
```
Channels:
 - pytorch
 - defaults
Platform: linux-64
Collecting package metadata (repodata.json): done
Solving environment: done

Downloading and Extracting Packages:

Preparing transaction: done
Verifying transaction: failed

CondaVerificationError: The package for pytorch located at /home/admin/anaconda3/pkgs/pytorch-1.11.0-py3.8_cuda11.3_cudnn8.2.0_0
appears to be corrupted. The path 'lib/python3.8/site-packages/torch-1.11.0-py3.8.egg-info/SOURCES.txt'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at /home/admin/anaconda3/pkgs/pytorch-1.11.0-py3.8_cuda11.3_cudnn8.2.0_0
appears to be corrupted. The path 'lib/python3.8/site-packages/torch-1.11.0-py3.8.egg-info/dependency_links.txt'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at /home/admin/anaconda3/pkgs/pytorch-1.11.0-py3.8_cuda11.3_cudnn8.2.0_0
appears to be corrupted. The path 'lib/python3.8/site-packages/torch-1.11.0-py3.8.egg-info/entry_points.txt'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at /home/admin/anaconda3/pkgs/pytorch-1.11.0-py3.8_cuda11.3_cudnn8.2.0_0
appears to be corrupted. The path 'lib/python3.8/site-packages/torch-1.11.0-py3.8.egg-info/requires.txt'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at /home/admin/anaconda3/pkgs/pytorch-1.11.0-py3.8_cuda11.3_cudnn8.2.0_0
appears to be corrupted. The path 'lib/python3.8/site-packages/torch-1.11.0-py3.8.egg-info/top_level.txt'
specified in the package manifest cannot be found.

SafetyError: The package for pytorch located at /home/admin/anaconda3/pkgs/pytorch-1.11.0-py3.8_cuda11.3_cudnn8.2.0_0
appears to be corrupted. The path 'lib/python3.8/site-packages/torch/lib/libtorch_cuda_cpp.so'
has an incorrect size.
  reported size: 1229792968 bytes
  actual size: 630800384 bytes

CondaVerificationError: The package for pytorch located at /home/admin/anaconda3/pkgs/pytorch-1.11.0-py3.8_cuda11.3_cudnn8.2.0_0
appears to be corrupted. The path 'lib/python3.8/site-packages/torch/utils/model_dump/htm.mjs'
specified in the package manifest cannot be found.

CondaVerificationError: The package for pytorch located at /home/admin/anaconda3/pkgs/pytorch-1.11.0-py3.8_cuda11.3_cudnn8.2.0_0
appears to be corrupted. The path 'lib/python3.8/site-packages/torch/utils/model_dump/preact.mjs'
specified in the package manifest cannot be found.

```
