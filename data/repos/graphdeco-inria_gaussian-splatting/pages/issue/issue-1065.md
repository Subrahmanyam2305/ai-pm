---
title: Fail to instll SIBR_viewers in windows
type: issue
slug: issue-1065
createdAt: '2024-11-15T06:11:21Z'
number: 1065
state: open
labels: []
author: curryxjh
assignees: []
comments: 2
created_at: '2024-11-15T06:11:21Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1065'
---
# Fail to instll SIBR_viewers in windows

**State**: open | **Labels**: none
**Author**: curryxjh | **Comments**: 2

Hi, I meet problem when I install the SIBR viewer:

`
The downloadAndExtractZipFile didn't work...?
-- Found a 3rdParty ASSIMP dir : E:/3DGS_Recurrence/gaussian-splatting/SIBR_viewers/extlibs/assimp.
CMake Error at D:/cmake_3.30.5/share/cmake-3.30/Modules/FindPackageHandleStandardArgs.cmake:233 (message):
  ASSIMP wasn't found correctly.  Set ASSIMP_DIR to the root SDK installation
  directory.  (missing: ASSIMP_INCLUDE_DIR ASSIMP_LIBRARIES)
Call Stack (most recent call first):
  D:/cmake_3.30.5/share/cmake-3.30/Modules/FindPackageHandleStandardArgs.cmake:603 (_FPHSA_FAILURE_MESSAGE)
  cmake/windows/Modules/FindASSIMP.cmake:98 (FIND_PACKAGE_HANDLE_STANDARD_ARGS)
  cmake/windows/dependencies.cmake:88 (find_package)
  cmake/windows/include_once.cmake:20 (include)
  src/CMakeLists.txt:46 (include_once)
`


Is there anyone know why it is?
