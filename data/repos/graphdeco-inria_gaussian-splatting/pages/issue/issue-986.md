---
title: Error when installing the SIBR viewer on Ubuntu 22.04
type: issue
slug: issue-986
createdAt: '2024-09-13T00:09:47Z'
number: 986
state: open
labels: []
author: yiduohao
assignees: []
comments: 0
created_at: '2024-09-13T00:09:47Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/986'
---
# Error when installing the SIBR viewer on Ubuntu 22.04

**State**: open | **Labels**: none
**Author**: yiduohao | **Comments**: 0

Hi! I had this error when I ran the installation command
`cmake -Bbuild . -DCMAKE_BUILD_TYPE=Release`

> There is no provided OpenCV library for your compiler, relying on find_package to find it
-- Found OpenCV: /usr (found suitable version "4.5.4", minimum required is "4.5") 
-- Populating library imgui...
-- Populating library nativefiledialog...
-- Checking for module 'gtk+-3.0'
--   Package 'Lerc', required by 'libtiff-4', not found
CMake Error at /usr/share/cmake-3.22/Modules/FindPkgConfig.cmake:603 (message):
  A required package was not found
Call Stack (most recent call first):
  /usr/share/cmake-3.22/Modules/FindPkgConfig.cmake:825 (_pkg_check_modules_internal)
  extlibs/nativefiledialog/nativefiledialog/CMakeLists.txt:20 (pkg_check_modules)
-- Configuring incomplete, errors occurred!
See also "/home/yiduo/projects/code/gs/SIBR_viewers/build/CMakeFiles/CMakeOutput.log".


System: Ubuntu 22.04.5 LTS
Cmake version: 3.22.1

![Screenshot from 2024-09-12 20-01-10](https://github.com/user-attachments/assets/d39bb96c-eb5c-446b-a2c8-a839ae124b3d)


It seems like this is not necessarily related to the codebase here. But does anyone have any idea how to solve this? Thanks a lot!

