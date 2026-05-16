---
title: SIBR_viewers  cmake issues
type: issue
slug: issue-627
createdAt: '2024-01-22T09:09:15Z'
number: 627
state: open
labels: []
author: jyh-fort
assignees: []
comments: 1
created_at: '2024-01-22T09:09:15Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/627'
---
# SIBR_viewers  cmake issues

**State**: open | **Labels**: none
**Author**: jyh-fort | **Comments**: 1

CMake Warning at src/projects/gaussianviewer/apps/gaussianViewer/CMakeLists.txt:21 (add_executable):
  Cannot generate a safe runtime search path for target
  SIBR_gaussianViewer_app because files in some directories may conflict with
  libraries in implicit directories:

    runtime library [libgomp.so.1] in /usr/lib/gcc/x86_64-linux-gnu/11 may be hidden by files in:
      /data/YHJiang/.conda/envs/gaussian_splatting/lib

  Some of these libraries may not be found correctly.


CMake Warning at src/projects/gaussianviewer/renderer/CMakeLists.txt:30 (add_library):
  Cannot generate a safe runtime search path for target sibr_gaussian because
  files in some directories may conflict with libraries in implicit
  directories:

    runtime library [libgomp.so.1] in /usr/lib/gcc/x86_64-linux-gnu/11 may be hidden by files in:
      /data/YHJiang/.conda/envs/gaussian_splatting/lib

  Some of these libraries may not be found correctly.
