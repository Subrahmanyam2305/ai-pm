---
title: Error when trying to open SIBR viewer
type: issue
slug: issue-1017
createdAt: '2024-10-18T07:32:24Z'
number: 1017
state: open
labels: []
author: acsgn95
assignees: []
comments: 1
created_at: '2024-10-18T07:32:24Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1017'
---
# Error when trying to open SIBR viewer

**State**: open | **Labels**: none
**Author**: acsgn95 | **Comments**: 1

```
[SIBR] ##  ERROR  ##:	FILE /home/atlas-8/gaussian-splatting/SIBR_viewers/src/core/system/Utils.cpp
			LINE 82, FUNC loadFile
			File not found: uv_mesh.vert
terminate called after throwing an instance of 'std::runtime_error'
  what():  See log for message errors
Aborted (core dumped)
```

I have checked also us_mesh.vert file and it was there
