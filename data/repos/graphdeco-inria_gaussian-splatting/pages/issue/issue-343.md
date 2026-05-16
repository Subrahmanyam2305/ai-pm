---
title: Can't find subfolder resources for viewer
type: issue
slug: issue-343
createdAt: '2023-10-19T09:55:23Z'
number: 343
state: closed
labels: []
author: H-tr
assignees: []
comments: 5
created_at: '2023-10-19T09:55:23Z'
closed_at: '2023-11-08T03:05:54Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/343'
---
# Can't find subfolder resources for viewer

**State**: closed | **Labels**: none
**Author**: H-tr | **Comments**: 5

Hi! I built the viewer successfully. But when I'm trying to visualize my result, it comes out
```bash
[SIBR] --  INFOS  --:   Initialization of GLFW
[SIBR] --  INFOS  --:   OpenGL Version: 4.6.0 NVIDIA 535.113.01[major: 4, minor: 6]
[SIBR] ##  ERROR  ##:   FILE /volume/SIBR_viewers/src/core/system/Utils.cpp
                        LINE 420, FUNC getInstallSubDirectory
                        Can't find subfolder resources in /volume/SIBR_viewers/install/bin/SIBR_gaussianViewer_appfilesystems,48x48@2/filesystems,48x48/intl,48x48@2/intl,48x48/mimetypes,48x48@2/mimetypes,48x48/places,48x48@2/places,48x48/status,48x48@2/status,48x48/stock/chart,48x48@2/stock/chart,48x48/stock/code,48x48@2/stock/code,48x48/stock/data,48x48@2/stock/data,48x48/stock/form,48x48@2/stock/form,48x48/stock/image,48x48@2/stock/image,48x48/stock/io,48x48@2/stock/io,48x48/stock/media,48x48@2/stock/media,48x48/stock/navigation,48x48@2/stock/navigation,48x48/stock/net,48x48@2/stock/net,48x48/stock/object,48x48@2/stock/object,48x48/stock/table,48x48@2/stock/table,48x48/stock/text,48x48@2/stock/text,64x64/actions,64x64@2/actions,64x64/animations,64x64@2/animations,64x64/apps,64x64@2/apps,64x64/categories,64x64@2/categories,64x64/devices,64x64@2/devices,64x64. Please specify correct app folder as command-line option using --appPath option!
terminate called after throwing an instance of 'std::runtime_error'
  what():  See log for message errors
Aborted (core dumped)
```

Does anyone know why this happened?
