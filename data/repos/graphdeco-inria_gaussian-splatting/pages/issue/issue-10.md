---
title: Installing SIBR - cannot find correct version of OpenCV
type: issue
slug: issue-10
createdAt: '2023-07-10T22:59:50Z'
number: 10
state: closed
labels: []
author: JonathonLuiten
assignees: []
comments: 18
created_at: '2023-07-10T22:59:50Z'
closed_at: '2023-07-14T11:37:10Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/10'
---
# Installing SIBR - cannot find correct version of OpenCV

**State**: closed | **Labels**: none
**Author**: JonathonLuiten | **Comments**: 18

I get the following error upon running "cmake -Bbuild ." while trying to install SIBR:

```
CMake Error at cmake/linux/dependencies.cmake:248 (find_package):
  Could not find a configuration file for package "OpenCV" that is compatible
  with requested version "4.5".

  The following configuration files were considered but not accepted:

    /usr/lib/x86_64-linux-gnu/cmake/opencv4/OpenCVConfig.cmake, version: 4.2.0
    /lib/x86_64-linux-gnu/cmake/opencv4/OpenCVConfig.cmake, version: 4.2.0

Call Stack (most recent call first):
  cmake/linux/include_once.cmake:20 (include)
  src/CMakeLists.txt:46 (include_once)
```

I am not very familiar with cmake, so although I am sure there is a quick and easy fix, I am not able to easily find it.
