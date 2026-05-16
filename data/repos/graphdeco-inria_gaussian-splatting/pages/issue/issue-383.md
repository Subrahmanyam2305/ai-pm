---
title: '[Ubuntu20.04] SIBR Viewer build error'
type: issue
slug: issue-383
createdAt: '2023-10-24T15:23:48Z'
number: 383
state: closed
labels: []
author: APPZ99
assignees: []
comments: 3
created_at: '2023-10-24T15:23:48Z'
closed_at: '2023-10-31T14:10:41Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/383'
---
# [Ubuntu20.04] SIBR Viewer build error

**State**: closed | **Labels**: none
**Author**: APPZ99 | **Comments**: 3

Hello authors! Thank you very much for such an excellent project!

I encountered the following error message when installing SIRB Viewer on Ubuntu 20.04 system.

`cmake -Bbuild . -DCMAKE_BUILD_TYPE=Release`

`-- Populating library imgui...
CMake Error: Error: generator : Ninja
Does not match the generator used previously: Unix Makefiles
Either remove the CMakeCache.txt file and CMakeFiles directory or choose a different binary directory.

CMake Error at /usr/local/share/cmake-3.22/Modules/FetchContent.cmake:1075 (message):
  CMake step for imgui failed: 1
Call Stack (most recent call first):
  /usr/local/share/cmake-3.22/Modules/FetchContent.cmake:1111 (__FetchContent_directPopulate)
  cmake/linux/sibr_library.cmake:143 (FetchContent_Populate)
  cmake/linux/dependencies.cmake:286 (sibr_gitlibrary)
  cmake/linux/include_once.cmake:20 (include)
  src/CMakeLists.txt:46 (include_once)


-- Configuring incomplete, errors occurred!
`

This problem seems to be caused by imgui, but I couldn't find a corresponding solution. I'd be very grateful if you could help.
