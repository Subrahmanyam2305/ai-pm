---
title: '''chcp'' is not recognized as an internal or external command'
type: issue
slug: issue-1111
createdAt: '2024-12-16T16:48:05Z'
number: 1111
state: open
labels: []
author: eizoxx
assignees: []
comments: 0
created_at: '2024-12-16T16:48:05Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1111'
---
# 'chcp' is not recognized as an internal or external command

**State**: open | **Labels**: none
**Author**: eizoxx | **Comments**: 0

```
ERROR conda.core.link:_execute(951): An error occurred while installing package 'conda-forge::cudatoolkit-11.8.0-h09e9e62_13'.
Rolling back transaction: done

LinkError: post-link script failed for package conda-forge::cudatoolkit-11.8.0-h09e9e62_13
location of failed script: C:\Users\user\.conda\envs\gaussian_splatting\Scripts\.cudatoolkit-post-link.bat
==> script messages <==
"By downloading and using the CUDA Toolkit conda packages, you accept the terms and conditions of the CUDA End User License Agreement (EULA): https://docs.nvidia.com/cuda/eula/index.html"

==> script output <==
stdout:
stderr: 'chcp' is not recognized as an internal or external command,
operable program or batch file.
'chcp' is not recognized as an internal or external command,
operable program or batch file.
'chcp' is not recognized as an internal or external command,
operable program or batch file.

return code: 1

()


E:\AI\gaussian-splatting>
```
This is the error I got, when trying to run the conda env: environment.yml

Can ayone help please


