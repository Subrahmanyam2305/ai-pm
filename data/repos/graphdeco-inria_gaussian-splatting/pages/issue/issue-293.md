---
title: Failed to build SIBR Viewer
type: issue
slug: issue-293
createdAt: '2023-10-09T12:13:22Z'
number: 293
state: closed
labels: []
author: lingchen1991
assignees: []
comments: 3
created_at: '2023-10-09T12:13:22Z'
closed_at: '2023-10-19T06:56:54Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/293'
---
# Failed to build SIBR Viewer

**State**: closed | **Labels**: none
**Author**: lingchen1991 | **Comments**: 3

[ 83%] Built target sibr_imgproc
[ 86%] Built target sibr_basic
[ 87%] Linking CXX executable SIBR_texturedMesh_app
/usr/bin/ld: ../../../../core/video/libsibr_video.so: undefined reference to `cv::optflow::calcOpticalFlowSF(cv::_InputArray const&, cv::_InputArray const&, cv::_OutputArray const&, int, int, int)'
/usr/bin/ld: ../../../../core/video/libsibr_video.so: undefined reference to `cv::ximgproc::guidedFilter(cv::_InputArray const&, cv::_InputArray const&, cv::_OutputArray const&, int, double, int)'
/usr/bin/ld: ../../../../core/video/libsibr_video.so: undefined reference to `cv::optflow::createOptFlow_DeepFlow()'
collect2: error: ld returned 1 exit status
make[2]: *** [src/projects/basic/apps/texturedMesh/CMakeFiles/SIBR_texturedMesh_app.dir/build.make:149: src/projects/basic/apps/texturedMesh/SIBR_texturedMesh_app] Error 1
make[1]: *** [CMakeFiles/Makefile2:1189: src/projects/basic/apps/texturedMesh/CMakeFiles/SIBR_texturedMesh_app.dir/all] Error 2
make: *** [Makefile:136: all] Error 2

Sorry I am a fresh to C++. When I followed the instruction to build the SIBR Viewer, the built was failed. May I ask for some suggestion?
