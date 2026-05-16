---
title: Issue with environment - simple-knn
type: issue
slug: issue-83
createdAt: '2023-08-10T15:22:14Z'
number: 83
state: closed
labels: []
author: niconielsen32
assignees: []
comments: 5
created_at: '2023-08-10T15:22:14Z'
closed_at: '2023-08-10T22:01:12Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/83'
---
# Issue with environment - simple-knn

**State**: closed | **Labels**: none
**Author**: niconielsen32 | **Comments**: 5

I get the following error when i try to create a conda environment with the provided file:



  × Running setup.py install for simple-knn did not run successfully.
  │ exit code: 1
  ╰─> [28 lines of output]
      running install
      C:\Users\USER\miniconda3\envs\gaussian_splatting\lib\site-packages\setuptools\_distutils\cmd.py:66: SetuptoolsDeprecationWarning: setup.py install is deprecated.
      !!

              ********************************************************************************
              Please avoid running ``setup.py`` directly.
              Instead, use pypa/build, pypa/installer or other
              standards-based tools.

              See https://blog.ganssle.io/articles/2021/10/setup-py-deprecated.html for details.
              ********************************************************************************

 note: This error originates from a subprocess, and is likely not a problem with pip.


error: legacy-install-failure

× Encountered error while trying to install package.
╰─> simple-knn

note: This is an issue with the package mentioned above, not pip.
hint: See above for output from the failure.

failed

CondaEnvException: Pip failed
