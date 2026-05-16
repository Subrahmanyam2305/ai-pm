---
title: Failed to build viewer in ubuntu20.04
type: issue
slug: issue-1098
createdAt: '2024-12-06T13:58:26Z'
number: 1098
state: open
labels: []
author: 2gouziqi
assignees: []
comments: 5
created_at: '2024-12-06T13:58:26Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1098'
---
# Failed to build viewer in ubuntu20.04

**State**: open | **Labels**: none
**Author**: 2gouziqi | **Comments**: 5

Hi, 

I met a problem while trying to build SIBR viewer in my ubuntu20.04, Andmy error starts from: [ 95%] Linking CXX executable SIBR_PointBased_app
/usr/bin/ld: CMakeFiles/SIBR_PointBased_app.dir/main.cpp.o: undefined reference to symbol '_ZTVN10__cxxabiv121__vmi_class_type_infoE@@CXXABI_1.3'
/usr/bin/ld: /usr/lib/x86_64-linux-gnu/libstdc++.so.6: error adding symbols: DSO missing from command line
collect2: error: ld returned 1 exit status
make[2]: *** [src/projects/basic/apps/pointBased/CMakeFiles/SIBR_PointBased_app.dir/build.make:170: src/projects/basic/apps/pointBased/SIBR_PointBased_app] Error 1
make[1]: *** [CMakeFiles/Makefile2:1564: src/projects/basic/apps/pointBased/CMakeFiles/SIBR_PointBased_app.dir/all] Error 2

Could you please help a little bit if you have some idea why it occurred? Thanks
