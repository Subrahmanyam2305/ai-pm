---
title: 'sibr_viewer, cmake -Bbuild . -D..... '
type: issue
slug: issue-840
createdAt: '2024-06-06T13:25:26Z'
number: 840
state: open
labels: []
author: heicool
assignees: []
comments: 5
created_at: '2024-06-06T13:25:26Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/840'
---
# sibr_viewer, cmake -Bbuild . -D..... 

**State**: open | **Labels**: none
**Author**: heicool | **Comments**: 5

hk@Hk:/SIBR_viewers$ cmake -Bbuild . -DCMAKE_BUILD_TYPE=Release
CMake Warning at CMakeLists.txt:21 (message):
  Untested version of cmake.  If you checked everything is working properly,
  please update 3.18.4 in the main CmakeLists.txt with the version you
  tested.


-- Git found: /usr/bin/git
-- SIBR version :
 BRANCH main
 COMMIT_HASH 472689c0dc70417448fb451bf529ae532d32c095
 TAG 
 VERSION main-472689c
-- Install path set to /home/hk/Program/3d/3DGS/gaussian-splatting/SIBR_viewers/install.
Note you can provide default program options for Visual Studio target properties by either setting a value for the cmake cached variable 'SIBR_PROGRAMARGS' or by setting a new environment variable 'SIBR_PROGRAMARGS'
-- 

****************** Handling core dependencies ******************
There is no provided GLEW library for your version of MSVC
-- FindGLEW: did not find GLEW CMake config file. Searching for libraries.
-- FindGLEW: GLEW_USE_STATIC_LIBS is undefined. Treated as FALSE.
-- FindGLEW: GLEW_INCLUDE_DIR: /usr/include
-- FindGLEW: GLEW_INCLUDE_DIRS: /usr/include
-- FindGLEW: CMAKE_FIND_LIBRARY_SUFFIXES for SHARED: .so;.a
-- FindGLEW: CMAKE_FIND_LIBRARY_SUFFIXES for STATIC: .so
-- FindGLEW: GLEW_SHARED_LIBRARY_RELEASE: /usr/lib/x86_64-linux-gnu/libGLEW.so
-- FindGLEW: GLEW_STATIC_LIBRARY_RELEASE: /usr/lib/x86_64-linux-gnu/libGLEW.a
-- FindGLEW: GLEW_SHARED_LIBRARY_DEBUG: GLEW_SHARED_LIBRARY_DEBUG-NOTFOUND
-- FindGLEW: GLEW_STATIC_LIBRARY_DEBUG: GLEW_STATIC_LIBRARY_DEBUG-NOTFOUND
-- FindGLEW: GLEW_SHARED_LIBRARY: /usr/lib/x86_64-linux-gnu/libGLEW.so
-- FindGLEW: GLEW_STATIC_LIBRARY: /usr/lib/x86_64-linux-gnu/libGLEW.a
-- FindGLEW: GLEW_LIBRARIES: /usr/lib/x86_64-linux-gnu/libGLEW.so
-- FindGLEW: GLEW_VERSION_MAJOR: 2
-- FindGLEW: GLEW_VERSION_MINOR: 2
-- FindGLEW: GLEW_VERSION_MICRO: 0
-- FindGLEW: GLEW_VERSION: 2.2.0
-- FindGLEW: Creating GLEW::glew imported target.
-- FindGLEW: Creating GLEW::GLEW imported target.
There is no provided ASSIMP library for your version of MSVC
CMake Error at /usr/share/cmake-3.22/Modules/FindPackageHandleStandardArgs.cmake:230 (message):
  ASSIMP wasn't found correctly.  Set ASSIMP_DIR to the root SDK installation
  directory.  (missing: ASSIMP_LIBRARIES)
Call Stack (most recent call first):
  /usr/share/cmake-3.22/Modules/FindPackageHandleStandardArgs.cmake:594 (_FPHSA_FAILURE_MESSAGE)
  cmake/Modules/FindASSIMP.cmake:97 (FIND_PACKAGE_HANDLE_STANDARD_ARGS)
  cmake/dependencies.cmake:88 (find_package)
  cmake/include_once.cmake:20 (include)
  src/CMakeLists.txt:46 (include_once)


