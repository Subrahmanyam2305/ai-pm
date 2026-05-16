---
title: Install SIBR_viewers on windows failed
type: issue
slug: issue-919
createdAt: '2024-08-02T14:36:09Z'
number: 919
state: open
labels: []
author: xuncpp
assignees: []
comments: 2
created_at: '2024-08-02T14:36:09Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/919'
---
# Install SIBR_viewers on windows failed

**State**: open | **Labels**: none
**Author**: xuncpp | **Comments**: 2

Has anyone tried building SIBR_viewers with cmake on Windows?
I encountered a problem in cmake, which should be caused by opencv, but I still couldn't solve it.
and the error message is as follows:
```
-- Found a 3rdParty OPENCV dir : D:/project/studytwo/gaussian-splatting/SIBR_viewers/extlibs/opencv.
-- OpenCV ARCH: x64
-- OpenCV RUNTIME:
-- OpenCV STATIC: OFF
CMake Warning at extlibs/opencv/install/OpenCVConfig.cmake:190 (message):
  Found OpenCV Windows Pack but it has no binaries compatible with your
  configuration.

  You should manually point CMake variable OpenCV_DIR to your build of OpenCV
  library.
Call Stack (most recent call first):
  cmake/windows/dependencies.cmake:233 (find_package)
  cmake/windows/include_once.cmake:20 (include)
  src/CMakeLists.txt:46 (include_once)


CMake Error at cmake/windows/dependencies.cmake:233 (find_package):
  Found package configuration file:

    D:/project/studytwo/gaussian-splatting/SIBR_viewers/extlibs/opencv/install/OpenCVConfig.cmake

  but it set OpenCV_FOUND to FALSE so package "OpenCV" is considered to be
  NOT FOUND.
Call Stack (most recent call first):
  cmake/windows/include_once.cmake:20 (include)
  src/CMakeLists.txt:46 (include_once)


-- Configuring incomplete, errors occurred!
```
Does anyone know how to solve this? Thank you so much!
