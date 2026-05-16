---
title: 'SIBR viewer build error on ubuntu '
type: issue
slug: issue-395
createdAt: '2023-10-26T16:27:05Z'
number: 395
state: open
labels: []
author: ZejunMa
assignees: []
comments: 1
created_at: '2023-10-26T16:27:05Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/395'
---
# SIBR viewer build error on ubuntu 

**State**: open | **Labels**: none
**Author**: ZejunMa | **Comments**: 1

[ 88%] Linking CXX executable SIBR_texturedMesh_app
/usr/bin/ld: /usr/lib/gcc/x86_64-linux-gnu/12/../../../x86_64-linux-gnu/libgtk-3.so: undefined reference to `g_task_set_static_name'
/usr/bin/ld: /usr/lib/gcc/x86_64-linux-gnu/12/../../../x86_64-linux-gnu/libgtk-3.so: undefined reference to `g_string_free_and_steal'
/usr/bin/ld: /usr/lib/x86_64-linux-gnu/libgstreamer-1.0.so.0: undefined reference to `g_pattern_spec_match_string'
collect2: error: ld returned 1 exit status
make[2]: *** [src/projects/basic/apps/texturedMesh/CMakeFiles/SIBR_texturedMesh_app.dir/build.make:187: src/projects/basic/apps/texturedMesh/SIBR_texturedMesh_app] Error 1
make[1]: *** [CMakeFiles/Makefile2:1189: src/projects/basic/apps/texturedMesh/CMakeFiles/SIBR_texturedMesh_app.dir/all] Error 2
make: *** [Makefile:136: all] Error 2

