---
title: ' SIBR installation failed at linking '
type: issue
tags:
  - issue
---
#  SIBR installation failed at linking 

**State**: closed | **Labels**: none
**Author**: iwander-all | **Comments**: 1

Hi, when following the command：

`cmake -Bbuild .
cmake --build build --target install`

it shows:

`/usr/bin/ld: /usr/local/anaconda3/lib/libgio-2.0.so: undefined reference to `g_module_open_full'
/usr/bin/ld: /usr/local/anaconda3/lib/libcurl.so.4: undefined reference to `nghttp2_option_set_no_rfc9113_leading_and_trailing_ws_validation'
collect2: error: ld returned 1 exit status
make[2]: *** [src/projects/basic/apps/texturedMesh/CMakeFiles/SIBR_texturedMesh_app.dir/build.make:179：src/projects/basic/apps/texturedMesh/SIBR_texturedMesh_app] 错误 1
make[1]: *** [CMakeFiles/Makefile2:1189：src/projects/basic/apps/texturedMesh/CMakeFiles/SIBR_texturedMesh_app.dir/all] 错误 2
make: *** [Makefile:136：all] 错误 2
`

could you please offer a help, thanks
