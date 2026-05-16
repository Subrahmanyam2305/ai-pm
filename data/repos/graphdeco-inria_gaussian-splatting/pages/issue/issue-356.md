---
title: '[Ubuntu 18.04] Can I use SIBR viewer in ubuntu 18.04?'
type: issue
slug: issue-356
createdAt: '2023-10-21T12:08:08Z'
number: 356
state: closed
labels: []
author: hyoseok1223
assignees: []
comments: 1
created_at: '2023-10-21T12:08:08Z'
closed_at: '2023-10-21T13:56:58Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/356'
---
# [Ubuntu 18.04] Can I use SIBR viewer in ubuntu 18.04?

**State**: closed | **Labels**: none
**Author**: hyoseok1223 | **Comments**: 1

Thanks for awesome project!

Can I use SIBR viewer in ubuntu 18.04?
In my environment, i met below error
I guess it is because of none install of libglew-dev, but i do in my lab server with using other project people. So, i'm afraid of installing these dependencies with sudo. Can i solve this problem with only conda environment?


```
-- Git found: /usr/bin/git                                                                                                                    
-- SIBR version :
 BRANCH HEAD
 COMMIT_HASH 14199886ae3f42358092c16ada909c1e0b1cba20
 TAG 
 VERSION 0.9.6-141-g1419988
-- Install path set to /home/hyoseok/gaussian-splatting/SIBR_viewers/install.
Note you can provide default program options for Visual Studio target properties by either setting a value for the cmake cached variable 'SIBR_PROGRAMARGS' or by setting a new environment variable 'SIBR_PROGRAMARGS'
-- 

****************** Handling core dependencies ******************
EGL not found : EGL support for headless GLFW/GLEW is disabled
There is no provided GLEW library for your compiler, relying on find_package to find it
-- FindGLEW: did not find GLEW CMake config file. Searching for libraries.
-- FindGLEW: GLEW_USE_STATIC_LIBS is undefined. Treated as FALSE.
-- FindGLEW: GLEW_INCLUDE_DIR: GLEW_INCLUDE_DIR-NOTFOUND
-- FindGLEW: GLEW_INCLUDE_DIRS: GLEW_INCLUDE_DIR-NOTFOUND
-- FindGLEW: CMAKE_FIND_LIBRARY_SUFFIXES for SHARED: .so;.a
-- FindGLEW: CMAKE_FIND_LIBRARY_SUFFIXES for STATIC: .so
-- FindGLEW: GLEW_SHARED_LIBRARY_RELEASE: GLEW_SHARED_LIBRARY_RELEASE-NOTFOUND
-- FindGLEW: GLEW_STATIC_LIBRARY_RELEASE: GLEW_STATIC_LIBRARY_RELEASE-NOTFOUND
-- FindGLEW: GLEW_SHARED_LIBRARY_DEBUG: GLEW_SHARED_LIBRARY_DEBUG-NOTFOUND
-- FindGLEW: GLEW_STATIC_LIBRARY_DEBUG: GLEW_STATIC_LIBRARY_DEBUG-NOTFOUND
-- FindGLEW: GLEW_SHARED_LIBRARY: GLEW_SHARED_LIBRARY-NOTFOUND
-- FindGLEW: GLEW_STATIC_LIBRARY: GLEW_STATIC_LIBRARY-NOTFOUND
-- FindGLEW: GLEW_LIBRARIES: GLEW_SHARED_LIBRARY-NOTFOUND
-- FindGLEW: GLEW_VERSION_MAJOR: 
-- FindGLEW: GLEW_VERSION_MINOR: 
-- FindGLEW: GLEW_VERSION_MICRO: 
-- FindGLEW: GLEW_VERSION: 
CMake Error at /node_data/hyoseok/env_dirs/gaussian-splatting/lib/python3.10/site-packages/cmake/data/share/cmake-3.27/Modules/FindPackageHandleStandardArgs.cmake:230 (message):
  Could NOT find GLEW (missing: GLEW_INCLUDE_DIRS GLEW_LIBRARIES)
Call Stack (most recent call first):
  /node_data/hyoseok/env_dirs/gaussian-splatting/lib/python3.10/site-packages/cmake/data/share/cmake-3.27/Modules/FindPackageHandleStandardArgs.cmake:600 (_FPHSA_FAILURE_MESSAGE)
  /node_data/hyoseok/env_dirs/gaussian-splatting/lib/python3.10/site-packages/cmake/data/share/cmake-3.27/Modules/FindGLEW.cmake:238 (find_package_handle_standard_args)
  cmake/linux/dependencies.cmake:69 (FIND_PACKAGE)
  cmake/linux/include_once.cmake:20 (include)
  src/CMakeLists.txt:46 (include_once)

```

