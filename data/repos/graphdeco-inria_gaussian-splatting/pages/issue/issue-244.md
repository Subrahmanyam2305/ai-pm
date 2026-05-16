---
title: >-
  SIBR compile error in windows: There is no provided GLEW library for your
  version of MSVC
type: issue
slug: issue-244
createdAt: '2023-09-26T16:50:41Z'
number: 244
state: closed
labels: []
author: Chuan-10
assignees: []
comments: 1
created_at: '2023-09-26T16:50:41Z'
closed_at: '2023-10-10T19:54:21Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/244'
---
# SIBR compile error in windows: There is no provided GLEW library for your version of MSVC

**State**: closed | **Labels**: none
**Author**: Chuan-10 | **Comments**: 1

Hi, I tried to compile the SIBR Viewer in Windows11, but I got error below. 
I just installed the MinGW, Cmake and git. Do I need to install the MSVC?

Is there any advice? And is there a more detailed instruction about what to be installed? Thank you!

```
PS C:\Users\17670\Desktop\SIBR_viewers> cmake -Bbuild .
-- Building for: Ninja
-- The C compiler identification is GNU 13.1.0
-- The CXX compiler identification is GNU 13.1.0
-- Detecting C compiler ABI info
-- Detecting C compiler ABI info - done
-- Check for working C compiler: F:/msys64/mingw64/bin/cc.exe - skipped
-- Detecting C compile features
-- Detecting C compile features - done
-- Detecting CXX compiler ABI info
-- Detecting CXX compiler ABI info - done
-- Check for working CXX compiler: F:/msys64/mingw64/bin/c++.exe - skipped
-- Detecting CXX compile features
-- Detecting CXX compile features - done
-- Found Git: F:/msys64/usr/bin/git.exe (found version "2.41.0")
-- Git found: F:/msys64/usr/bin/git.exe
-- SIBR version :
 BRANCH
 COMMIT_HASH
 TAG
 VERSION -
-- Install path set to C:/Users/17670/Desktop/SIBR_viewers/install.
Note you can provide default program options for Visual Studio target properties by either setting a value for the cmake cached variable 'SIBR_PROGRAMARGS' or by setting a new environment variable 'SIBR_PROGRAMARGS'
--

****************** Handling core dependencies ******************
-- Found OpenGL: opengl32
There is no provided GLEW library for your version of MSVC
CMake Error at cmake/windows/Win3rdParty.cmake:173 (if):
  if given arguments:

    "MSVC17" "AND" "w3p_MSVC17" "OR" "EQUAL" "143" "AND" "MSVC17" "STREQUAL" "MSVC17"

  Unknown arguments specified
Call Stack (most recent call first):
  cmake/windows/sibr_library.cmake:55 (win3rdParty)
  cmake/windows/dependencies.cmake:50 (sibr_addlibrary)
  cmake/windows/include_once.cmake:20 (include)
  src/CMakeLists.txt:46 (include_once)


-- Configuring incomplete, errors occurred!
```
