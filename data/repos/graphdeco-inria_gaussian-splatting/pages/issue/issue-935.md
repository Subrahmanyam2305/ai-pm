---
title: ' cmake --build build -j24 --target install'
type: issue
slug: issue-935
createdAt: '2024-08-17T12:50:14Z'
number: 935
state: open
labels: []
author: kae1111
assignees: []
comments: 1
created_at: '2024-08-17T12:50:14Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/935'
---
#  cmake --build build -j24 --target install

**State**: open | **Labels**: none
**Author**: kae1111 | **Comments**: 1

when i run ' cmake --build build -j24 --target install' ,something wrong happens:
ubuntu:20.04  opencv:4.5.5


/usr/bin/ld: /home/iiau/miniconda3/envs/sibr/lib/libopencv_core.so.4.6.0: undefined reference to `std::condition_variable::wait(std::unique_lock<std::mutex>&)@GLIBCXX_3.4.30'
/usr/bin/ld: /home/iiau/miniconda3/envs/sibr/lib/libavcodec.so.59: undefined reference to `vaSyncBuffer'
/usr/bin/ld: /home/iiau/miniconda3/envs/sibr/lib/libQt5Core.so.5: undefined reference to `std::__exception_ptr::exception_ptr::_M_release()@CXXABI_1.3.13'
/usr/bin/ld: /home/iiau/miniconda3/envs/sibr/lib/libQt5Widgets.so.5: undefined reference to `std::__throw_bad_array_new_length()@GLIBCXX_3.4.29'
/usr/bin/ld: /home/iiau/miniconda3/envs/sibr/lib/libQt5Core.so.5: undefined reference to `std::__exception_ptr::exception_ptr::_M_addref()@CXXABI_1.3.13'
/usr/bin/ld: /home/iiau/miniconda3/envs/sibr/lib/libopencv_core.so.4.6.0: undefined reference to `std::condition_variable::wait(std::unique_lock<std::mutex>&)@GLIBCXX_3.4.30'
/usr/bin/ld: /home/iiau/miniconda3/envs/sibr/lib/libavcodec.so.59: undefined reference to `vaSyncBuffer'
/usr/bin/ld: /home/iiau/miniconda3/envs/sibr/lib/libQt5Core.so.5: undefined reference to `std::__exception_ptr::exception_ptr::_M_release()@CXXABI_1.3.13'
/usr/bin/ld: /home/iiau/miniconda3/envs/sibr/lib/libQt5Widgets.so.5: undefined reference to `std::__throw_bad_array_new_length()@GLIBCXX_3.4.29'
/usr/bin/ld: /home/iiau/miniconda3/envs/sibr/lib/libQt5Core.so.5: undefined reference to `std::__exception_ptr::exception_ptr::_M_addref()@CXXABI_1.3.13'
collect2: error: ld returned 1 exit status
collect2: error: ld returned 1 exit status
make[2]: *** [src/projects/basic/apps/pointBased/CMakeFiles/SIBR_PointBased_app.dir/build.make:191：src/projects/basic/apps/pointBased/SIBR_PointBased_app] 错误 1
make[2]: *** [src/projects/basic/apps/texturedMesh/CMakeFiles/SIBR_texturedMesh_app.dir/build.make:191：src/projects/basic/apps/texturedMesh/SIBR_texturedMesh_app] 错误 1
make[1]: *** [CMakeFiles/Makefile2:1335：src/projects/basic/apps/texturedMesh/CMakeFiles/SIBR_texturedMesh_app.dir/all] 错误 2
make[1]: *** 正在等待未完成的任务....

