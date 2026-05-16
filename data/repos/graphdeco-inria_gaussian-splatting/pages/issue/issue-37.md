---
title: SIBR installation failed at linking texturedMesh_app
type: issue
slug: issue-37
createdAt: '2023-07-14T12:20:01Z'
number: 37
state: closed
labels: []
author: antonzub99
assignees: []
comments: 8
created_at: '2023-07-14T12:20:01Z'
closed_at: '2023-07-23T19:54:33Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/37'
---
# SIBR installation failed at linking texturedMesh_app

**State**: closed | **Labels**: none
**Author**: antonzub99 | **Comments**: 8

Hey, thanks a lot for releasing the code for such an outstanding paper! Couldn't wait to try it out on my data.

Unfortunately, I bumped into this:

## Environment

- Ubuntu 20.04
- GCC 9.4.0
- nvcc V11.8.89
- cmake 3.25.0 
- Followed installation instructions from readme (installed libs for ubuntu, checked out git branch)

Anyway, maybe anyone has any idea how to fix the following problem during the compilation of SIBR?

```
[ 89%] Linking CXX executable SIBR_texturedMesh_app
/usr/bin/ld: ../../../../core/system/libsibr_system.so: undefined reference to `gtk_file_chooser_set_do_overwrite_confirmation'
/usr/bin/ld: ../../../../core/system/libsibr_system.so: undefined reference to `gtk_main_iteration'
/usr/bin/ld: ../../../../core/system/libsibr_system.so: undefined reference to `gtk_widget_destroy'
/usr/bin/ld: ../../../../core/system/libsibr_system.so: undefined reference to `gtk_dialog_run'
/usr/bin/ld: ../../../../core/system/libsibr_system.so: undefined reference to `gtk_file_chooser_set_select_multiple'
/usr/bin/ld: ../../../../core/system/libsibr_system.so: undefined reference to `gtk_file_chooser_set_current_folder'
/usr/bin/ld: ../../../../core/system/libsibr_system.so: undefined reference to `gtk_file_chooser_add_filter'
/usr/bin/ld: ../../../../core/system/libsibr_system.so: undefined reference to `gtk_file_filter_new'
/usr/bin/ld: ../../../../core/system/libsibr_system.so: undefined reference to `gtk_file_chooser_get_filenames'
/usr/bin/ld: ../../../../core/system/libsibr_system.so: undefined reference to `gtk_dialog_get_type'
/usr/bin/ld: ../../../../core/system/libsibr_system.so: undefined reference to `gtk_file_filter_add_pattern'
/usr/bin/ld: ../../../../core/system/libsibr_system.so: undefined reference to `gtk_file_chooser_get_type'
/usr/bin/ld: ../../../../core/system/libsibr_system.so: undefined reference to `gtk_file_chooser_get_filename'
/usr/bin/ld: ../../../../core/system/libsibr_system.so: undefined reference to `gtk_init_check'
/usr/bin/ld: ../../../../core/system/libsibr_system.so: undefined reference to `gtk_file_filter_set_name'
/usr/bin/ld: ../../../../core/system/libsibr_system.so: undefined reference to `gtk_events_pending'
/usr/bin/ld: ../../../../core/system/libsibr_system.so: undefined reference to `gtk_file_chooser_dialog_new'
collect2: error: ld returned 1 exit status
make[2]: *** [src/projects/basic/apps/texturedMesh/CMakeFiles/SIBR_texturedMesh_app.dir/build.make:202: src/projects/basic/apps/texturedMesh/SIBR_texturedMesh_app] Error 1
make[1]: *** [CMakeFiles/Makefile2:1335: src/projects/basic/apps/texturedMesh/CMakeFiles/SIBR_texturedMesh_app.dir/all] Error 2
make: *** [Makefile:136: all] Error 2
```

The thing is, I have `libgtk3-dev` correctly installed 
`dpkg -l libgtk-3-dev`
```
Desired=Unknown/Install/Remove/Purge/Hold
| Status=Not/Inst/Conf-files/Unpacked/halF-conf/Half-inst/trig-aWait/Trig-pend
|/ Err?=(none)/Reinst-required (Status,Err: uppercase=bad)
||/ Name               Version            Architecture Description
+++-==================-==================-============-=====================================
ii  libgtk-3-dev:amd64 3.24.20-0ubuntu1.1 amd64        development files for the GTK library
```

and cmake also finds it during configuration:
```
-- Checking for module 'gtk+-3.0'
--   Found gtk+-3.0, version 3.24.20
```

