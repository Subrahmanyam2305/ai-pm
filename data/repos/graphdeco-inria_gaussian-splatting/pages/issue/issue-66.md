---
title: cannot build Interactive Viewers
type: issue
slug: issue-66
createdAt: '2023-07-31T14:27:24Z'
number: 66
state: closed
labels: []
author: colin-de
assignees: []
comments: 4
created_at: '2023-07-31T14:27:24Z'
closed_at: '2023-08-23T10:36:20Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/66'
---
# cannot build Interactive Viewers

**State**: closed | **Labels**: none
**Author**: colin-de | **Comments**: 4

hi, when I was trying to run 
```
sudo apt install -y libglew-dev libassimp-dev libboost-all-dev libgtk-3-dev libopencv-dev libglfw3-dev libavdevice-dev libavcodec-dev libeigen3-dev libxxf86vm-dev libembree-dev
cd SIBR_viewers
cmake -Bbuild . -DCMAKE_BUILD_TYPE=Release # add -G Ninja to build faster
cmake --build build -j24 --target install
```

I got

```
[ 48%] Built target PREBUILD
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/video/VideoUtils.cpp:19:10: fatal error: opencv2/ximgproc/edge_filter.hpp: No such file or directory
   19 | #include <opencv2/ximgproc/edge_filter.hpp>
      |          ^~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
compilation terminated.
gmake[2]: *** [src/core/video/CMakeFiles/sibr_video.dir/build.make:104: src/core/video/CMakeFiles/sibr_video.dir/VideoUtils.cpp.o] Error 1
gmake[2]: *** Waiting for unfinished jobs....
In file included from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp:16,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/Intersector2D.h:18,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/Intersector2D.cpp:13:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/Camera.hpp: In constructor ‘sibr::Camera::Camera()’:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/Camera.hpp:275:18: warning: ‘sibr::Camera::_dirtyViewProj’ will be initialized after [-Wreorder]
  275 |   mutable bool   _dirtyViewProj; ///< Does the camera matrix need an update.
      |                  ^~~~~~~~~~~~~~
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/Camera.hpp:271:18: warning:   ‘std::string sibr::Camera::_savePath’ [-Wreorder]
  271 |   std::string    _savePath; ///< Save destination path when reocrding images.
      |                  ^~~~~~~~~
In file included from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp:16,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/Intersector2D.h:18,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/Intersector2D.cpp:13:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/Camera.hpp:34:3: warning:   when initialized here [-Wreorder]
   34 |   Camera( void ):
      |   ^~~~~~
In file included from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp:16,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/Intersector2D.h:18,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/Intersector2D.cpp:13:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/Camera.hpp:285:10: warning: ‘sibr::Camera::_isOrtho’ will be initialized after [-Wreorder]
  285 |   bool   _isOrtho; ///< Is the camera orthographic.
      |          ^~~~~~~~
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/Camera.hpp:284:20: warning:   ‘sibr::Vector2f sibr::Camera::_p’ [-Wreorder]
  284 |   sibr::Vector2f   _p = {0.5f, 0.5}; ///< Principal point.
      |                    ^~
In file included from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp:16,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/Intersector2D.h:18,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/Intersector2D.cpp:13:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/Camera.hpp:34:3: warning:   when initialized here [-Wreorder]
   34 |   Camera( void ):
      |   ^~~~~~
In file included from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/Intersector2D.h:18,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/Intersector2D.cpp:13:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp: At global scope:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp:275:40: warning: extra qualification ‘sibr::InputCamera::’ on member ‘loadTransform’ [-fpermissive]
  275 |   static std::vector<InputCamera::Ptr> InputCamera::loadTransform(const std::string& transformPath, int w, int h, std::string extension, const float zNear = 0.01f, const float zFar = 1000.0f, const int offset = 0, const int fovXfovYFlag = 0);
      |                                        ^~~~~~~~~~~
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp: In constructor ‘sibr::InputCamera::InputCamera()’:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp:328:8: warning: ‘sibr::InputCamera::_h’ will be initialized after [-Wreorder]
  328 |   uint _h; ///< Image height
      |        ^~
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp:319:8: warning:   ‘uint sibr::InputCamera::_id’ [-Wreorder]
  319 |   uint _id; ///< Input camera id
      |        ^~~
In file included from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/Intersector2D.h:18,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/Intersector2D.cpp:13:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp:50:3: warning:   when initialized here [-Wreorder]
   50 |   InputCamera() :
      |   ^~~~~~~~~~~
In file included from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp:16,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/raycaster/CameraRaycaster.hpp:17,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/CameraRaycaster.cpp:15:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/Camera.hpp: In constructor ‘sibr::Camera::Camera()’:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/Camera.hpp:275:18: warning: ‘sibr::Camera::_dirtyViewProj’ will be initialized after [-Wreorder]
  275 |   mutable bool   _dirtyViewProj; ///< Does the camera matrix need an update.
      |                  ^~~~~~~~~~~~~~
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/Camera.hpp:271:18: warning:   ‘std::string sibr::Camera::_savePath’ [-Wreorder]
  271 |   std::string    _savePath; ///< Save destination path when reocrding images.
      |                  ^~~~~~~~~
In file included from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp:16,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/raycaster/CameraRaycaster.hpp:17,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/CameraRaycaster.cpp:15:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/Camera.hpp:34:3: warning:   when initialized here [-Wreorder]
   34 |   Camera( void ):
      |   ^~~~~~
In file included from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp:16,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/raycaster/CameraRaycaster.hpp:17,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/CameraRaycaster.cpp:15:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/Camera.hpp:285:10: warning: ‘sibr::Camera::_isOrtho’ will be initialized after [-Wreorder]
  285 |   bool   _isOrtho; ///< Is the camera orthographic.
      |          ^~~~~~~~
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/Camera.hpp:284:20: warning:   ‘sibr::Vector2f sibr::Camera::_p’ [-Wreorder]
  284 |   sibr::Vector2f   _p = {0.5f, 0.5}; ///< Principal point.
      |                    ^~
In file included from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp:16,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/raycaster/CameraRaycaster.hpp:17,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/CameraRaycaster.cpp:15:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/Camera.hpp:34:3: warning:   when initialized here [-Wreorder]
   34 |   Camera( void ):
      |   ^~~~~~
In file included from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/raycaster/CameraRaycaster.hpp:17,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/CameraRaycaster.cpp:15:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp: At global scope:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp:275:40: warning: extra qualification ‘sibr::InputCamera::’ on member ‘loadTransform’ [-fpermissive]
  275 |   static std::vector<InputCamera::Ptr> InputCamera::loadTransform(const std::string& transformPath, int w, int h, std::string extension, const float zNear = 0.01f, const float zFar = 1000.0f, const int offset = 0, const int fovXfovYFlag = 0);
      |                                        ^~~~~~~~~~~
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp: In constructor ‘sibr::InputCamera::InputCamera()’:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp:328:8: warning: ‘sibr::InputCamera::_h’ will be initialized after [-Wreorder]
  328 |   uint _h; ///< Image height
      |        ^~
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp:319:8: warning:   ‘uint sibr::InputCamera::_id’ [-Wreorder]
  319 |   uint _id; ///< Input camera id
      |        ^~~
In file included from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/raycaster/CameraRaycaster.hpp:17,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/CameraRaycaster.cpp:15:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/assets/InputCamera.hpp:50:3: warning:   when initialized here [-Wreorder]
   50 |   InputCamera() :
      |   ^~~~~~~~~~~
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp: In constructor ‘sibr::FFVideoEncoder::FFVideoEncoder(const string&, double, const Vector2i&, bool)’:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp:46:4: error: ‘av_register_all’ was not declared in this scope
   46 |    av_register_all();
      |    ^~~~~~~~~~~~~~~
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp: In member function ‘void sibr::FFVideoEncoder::close()’:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp:82:28: error: ‘struct AVStream’ has no member named ‘codec’
   82 |    avcodec_close(video_st->codec);
      |                            ^~~~~
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp: In member function ‘void sibr::FFVideoEncoder::init(const Vector2i&)’:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp:111:24: warning: invalid conversion from ‘const AVOutputFormat*’ to ‘AVOutputFormat*’ [-fpermissive]
  111 |   fmt = av_guess_format(NULL, out_file, NULL);
      |         ~~~~~~~~~~~~~~~^~~~~~~~~~~~~~~~~~~~~~
      |                        |
      |                        const AVOutputFormat*
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp:126:32: warning: invalid conversion from ‘const AVCodec*’ to ‘AVCodec*’ [-fpermissive]
  126 |   pCodec = avcodec_find_encoder(pFormatCtx->oformat->video_codec);
      |            ~~~~~~~~~~~~~~~~~~~~^~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
      |                                |
      |                                const AVCodec*
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp:139:25: error: ‘struct AVStream’ has no member named ‘codec’
  139 |   pCodecCtx = video_st->codec;
      |                         ^~~~~
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp: In member function ‘bool sibr::FFVideoEncoder::encode(AVFrame*)’:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp:234:13: error: ‘avcodec_encode_video2’ was not declared in this scope; did you mean ‘avcodec_encode_subtitle’?
  234 |   int ret = avcodec_encode_video2(pCodecCtx, pkt, frameYUV, &got_picture);
      |             ^~~~~~~~~~~~~~~~~~~~~
      |             avcodec_encode_subtitle
In file included from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/VoxelGrid.cpp:13:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/VoxelGrid.hpp: In constructor ‘sibr::VoxelGridBase::VoxelGridBase(const Box&, const Vector3i&, bool)’:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/VoxelGrid.hpp:227:7: warning: ‘sibr::VoxelGridBase::box’ will be initialized after [-Wreorder]
  227 |   Box box; ///< Grid bounding box.
      |       ^~~
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/VoxelGrid.hpp:224:18: warning:   ‘sibr::Vector3i sibr::VoxelGridBase::dims’ [-Wreorder]
  224 |   sibr::Vector3i dims; ///< Integer grid dimensions.
      |                  ^~~~
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/VoxelGrid.cpp:22:2: warning:   when initialized here [-Wreorder]
   22 |  VoxelGridBase::VoxelGridBase(const Box & boundingBox, const sibr::Vector3i & numsPerDim, bool forceCube)
      |  ^~~~~~~~~~~~~
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp: In member function ‘void sibr::FFVideoEncoder::init(const Vector2i&)’:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp:169:24: warning: ignoring return value of ‘int avformat_write_header(AVFormatContext*, AVDictionary**)’ declared with attribute ‘warn_unused_result’ [-Wunused-result]
  169 |   avformat_write_header(pFormatCtx, NULL);
      |   ~~~~~~~~~~~~~~~~~~~~~^~~~~~~~~~~~~~~~~~
gmake[2]: *** [src/core/video/CMakeFiles/sibr_video.dir/build.make:76: src/core/video/CMakeFiles/sibr_video.dir/FFmpegVideoEncoder.cpp.o] Error 1
gmake[1]: *** [CMakeFiles/Makefile2:1239: src/core/video/CMakeFiles/sibr_video.dir/all] Error 2
gmake[1]: *** Waiting for unfinished jobs....
In file included from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/RenderTarget.hpp:17,
                 from /home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/core/raycaster/Intersector2D.cpp:15:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/Image.hpp: In member function ‘bool sibr::Image<T_Type, T_NumComp>::loadByteStream(const string&, bool) [with T_Type = unsigned char; unsigned int T_NumComp = 1]’:
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/Image.hpp:884:7: warning: ‘hIm’ may be used uninitialized in this function [-Wmaybe-uninitialized]
  884 |   int hIm;
      |       ^~~
/home/workstationpatrick/code/gaussian-splatting/SIBR_viewers/src/./core/graphics/Image.hpp:883:7: warning: ‘wIm’ may be used uninitialized in this function [-Wmaybe-uninitialized]
  883 |   int wIm;
      |       ^~~
[ 48%] Linking CXX shared library libsibr_raycaster.so
[ 48%] Built target sibr_raycaster
gmake: *** [Makefile:136: all] Error 2
```
any idea of fixing this issue?
