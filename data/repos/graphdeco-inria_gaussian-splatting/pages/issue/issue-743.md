---
title: Error when build SIBR Viewer
type: issue
slug: issue-743
createdAt: '2024-04-09T05:17:37Z'
number: 743
state: open
labels: []
author: Zaki0207
assignees: []
comments: 0
created_at: '2024-04-09T05:17:37Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/743'
---
# Error when build SIBR Viewer

**State**: open | **Labels**: none
**Author**: Zaki0207 | **Comments**: 0

`[ 88%] Linking CXX executable SIBR_texturedMesh_app
/usr/bin/ld: ../../../../core/video/libsibr_video.so: undefined reference to `aacEncEncode'
/usr/bin/ld: ../../../../core/video/libsibr_video.so: undefined reference to `aacDecoder_Close'
/usr/bin/ld: ../../../../core/video/libsibr_video.so: undefined reference to `aacEncoder_SetParam'
/usr/bin/ld: ../../../../core/video/libsibr_video.so: undefined reference to `aacDecoder_GetStreamInfo'
/usr/bin/ld: ../../../../core/video/libsibr_video.so: undefined reference to `aacDecoder_Fill'
/usr/bin/ld: ../../../../core/video/libsibr_video.so: undefined reference to `aacDecoder_DecodeFrame'
/usr/bin/ld: ../../../../core/video/libsibr_video.so: undefined reference to `aacDecoder_AncDataInit'
/usr/bin/ld: ../../../../core/video/libsibr_video.so: undefined reference to `aacDecoder_SetParam'
/usr/bin/ld: ../../../../core/video/libsibr_video.so: undefined reference to `aacDecoder_ConfigRaw'
/usr/bin/ld: ../../../../core/video/libsibr_video.so: undefined reference to `aacEncClose'
/usr/bin/ld: ../../../../core/video/libsibr_video.so: undefined reference to `aacEncOpen'
/usr/bin/ld: ../../../../core/video/libsibr_video.so: undefined reference to `aacEncInfo'
/usr/bin/ld: ../../../../core/video/libsibr_video.so: undefined reference to `aacDecoder_Open'
collect2: error: ld returned 1 exit status
make[2]: *** [src/projects/basic/apps/texturedMesh/CMakeFiles/SIBR_texturedMesh_app.dir/build.make:183: src/projects/basic/apps/texturedMesh/SIBR_texturedMesh_app] Error 1
make[1]: *** [CMakeFiles/Makefile2:1189: src/projects/basic/apps/texturedMesh/CMakeFiles/SIBR_texturedMesh_app.dir/all] Error 2
make: *** [Makefile:136: all] Error 2`
