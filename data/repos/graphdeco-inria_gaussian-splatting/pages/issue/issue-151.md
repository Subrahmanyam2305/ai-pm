---
title: 'SIBR viewer install fails (Ubuntu 22.04) '
type: issue
slug: issue-151
createdAt: '2023-08-30T22:56:55Z'
number: 151
state: open
labels: []
author: dialectrics
assignees: []
comments: 7
created_at: '2023-08-30T22:56:55Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/151'
---
# SIBR viewer install fails (Ubuntu 22.04) 

**State**: open | **Labels**: none
**Author**: dialectrics | **Comments**: 7

Building the SIBR viewer was successful, but cmake fails when installing the target seemingly due to use of deprecated FFMPEG functions. Curious if anyone else building SIBR from source on linux has succeeded and if so what was the formula for success. I've tried a couple versions of FFMPEG and libavcodec but they turn up same results. For the record, I'm able to train successfully and used the forked nerfstudio viewer to visualize the result with zero issues. Any input appreciated, maybe the answer is right under my nose and I just can't see it. Here's the command line output when I follow the SIBR install instructions:

```
(nerfstudio) mrpibb@mrpibb:~/gaussian-splatting/SIBR_viewers$ cmake -Bbuild . -DCMAKE_BUILD_TYPE=Release 
-- Git found: /usr/bin/git
-- SIBR version :
 BRANCH HEAD
 COMMIT_HASH 14199886ae3f42358092c16ada909c1e0b1cba20
 TAG 
 VERSION 0.9.6-141-g1419988
-- Install path set to /home/mrpibb/gaussian-splatting/SIBR_viewers/install.
Note you can provide default program options for Visual Studio target properties by either setting a value for the cmake cached variable 'SIBR_PROGRAMARGS' or by setting a new environment variable 'SIBR_PROGRAMARGS'
-- 
****************** Handling core dependencies ******************
Activating EGL support for headless GLFW/GLEW
There is no provided GLEW library for your compiler, relying on find_package to find it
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
There is no provided ASSIMP library for your compiler, relying on find_package to find it
NO ASSIMP DIR ASSIMP_DIR
SETTING ASSIMP DIR ASSIMP_DIR
ASSIMP DIR ASSIMP_DIR
There is no provided OpenCV library for your compiler, relying on find_package to find it
-- Library imgui already available, skipping.
-- Library nativefiledialog already available, skipping.
-- Library mrf already available, skipping.
-- Library nanoflann already available, skipping.
-- Library picojson already available, skipping.
-- Library rapidxml already available, skipping.
-- Library xatlas already available, skipping.
-- ****************************************************************
-- Adding dataset_tools project
-- BUILD_IBR_DATASET_TOOLS is OFF
-- Adding ulr project
-- BUILD_IBR_ULR is OFF
-- Adding basic project
-- BUILD_IBR_BASIC is ON
-- Adding gaussianviewer project
-- BUILD_IBR_GAUSSIANVIEWER is ON
-- Library CudaRasterizer already available, skipping.
-- Adding remote project
-- BUILD_IBR_REMOTE is ON
-- Configuring done (0.2s)
-- Generating done (0.1s)
-- Build files have been written to: /home/mrpibb/gaussian-splatting/SIBR_viewers/build

(nerfstudio) mrpibb@mrpibb:~/gaussian-splatting/SIBR_viewers$ cmake --build build -j24 --target install
[  0%] Built target sibr_graphics_resources
[  2%] Built target mrf
[  2%] Built target SIBR_texturedMesh_app_resources
[  6%] Built target imgui
[  8%] Built target xatlas
[ 11%] Built target nativefiledialog
[ 11%] Built target sibr_gaussian_shaders
[ 13%] Built target CudaRasterizer
[ 23%] Built target sibr_system
[ 23%] Built target sibr_renderer_shaders
[ 23%] Built target sibr_view_shaders
[ 23%] Built target PREBUILD
[ 35%] Built target sibr_graphics
[ 37%] Building CXX object src/core/video/CMakeFiles/sibr_video.dir/FFmpegVideoEncoder.cpp.o
[ 42%] Built target sibr_assets
[ 48%] Built target sibr_raycaster
[ 52%] Built target sibr_imgproc
[ 58%] Built target sibr_scene
/home/mrpibb/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp: In constructor ‘sibr::FFVideoEncoder::FFVideoEncoder(const string&, double, const Vector2i&, bool)’:
/home/mrpibb/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp:46:4: error: ‘av_register_all’ was not declared in this scope
   46 |    av_register_all();
      |    ^~~~~~~~~~~~~~~
/home/mrpibb/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp: In member function ‘void sibr::FFVideoEncoder::close()’:
/home/mrpibb/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp:82:28: error: ‘struct AVStream’ has no member named ‘codec’
   82 |    avcodec_close(video_st->codec);
      |                            ^~~~~
/home/mrpibb/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp: In member function ‘void sibr::FFVideoEncoder::init(const Vector2i&)’:
/home/mrpibb/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp:111:24: warning: invalid conversion from ‘const AVOutputFormat*’ to ‘AVOutputFormat*’ [-fpermissive]
  111 |   fmt = av_guess_format(NULL, out_file, NULL);
      |         ~~~~~~~~~~~~~~~^~~~~~~~~~~~~~~~~~~~~~
      |                        |
      |                        const AVOutputFormat*
/home/mrpibb/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp:126:32: warning: invalid conversion from ‘const AVCodec*’ to ‘AVCodec*’ [-fpermissive]
  126 |   pCodec = avcodec_find_encoder(pFormatCtx->oformat->video_codec);
      |            ~~~~~~~~~~~~~~~~~~~~^~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
      |                                |
      |                                const AVCodec*
/home/mrpibb/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp:139:25: error: ‘struct AVStream’ has no member named ‘codec’
  139 |   pCodecCtx = video_st->codec;
      |                         ^~~~~
/home/mrpibb/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp: In member function ‘bool sibr::FFVideoEncoder::encode(AVFrame*)’:
/home/mrpibb/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp:234:13: error: ‘avcodec_encode_video2’ was not declared in this scope; did you mean ‘avcodec_encode_subtitle’?
  234 |   int ret = avcodec_encode_video2(pCodecCtx, pkt, frameYUV, &got_picture);
      |             ^~~~~~~~~~~~~~~~~~~~~
      |             avcodec_encode_subtitle
/home/mrpibb/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp: In member function ‘void sibr::FFVideoEncoder::init(const Vector2i&)’:
/home/mrpibb/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp:169:24: warning: ignoring return value of ‘int avformat_write_header(AVFormatContext*, AVDictionary**)’ declared with attribute ‘warn_unused_result’ [-Wunused-result]
  169 |   avformat_write_header(pFormatCtx, NULL);
      |   ~~~~~~~~~~~~~~~~~~~~~^~~~~~~~~~~~~~~~~~
gmake[2]: *** [src/core/video/CMakeFiles/sibr_video.dir/build.make:76: src/core/video/CMakeFiles/sibr_video.dir/FFmpegVideoEncoder.cpp.o] Error 1
gmake[1]: *** [CMakeFiles/Makefile2:1239: src/core/video/CMakeFiles/sibr_video.dir/all] Error 2
gmake: *** [Makefile:136: all] Error 2
```
