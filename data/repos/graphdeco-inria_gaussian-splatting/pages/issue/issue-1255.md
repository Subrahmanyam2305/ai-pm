---
title: COLMAP fails in EC2
type: issue
slug: issue-1255
createdAt: '2025-07-14T13:23:50Z'
number: 1255
state: open
labels: []
author: Chamud
assignees: []
comments: 4
created_at: '2025-07-14T13:23:50Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1255'
---
# COLMAP fails in EC2

**State**: open | **Labels**: none
**Author**: Chamud | **Comments**: 4

```
python3 convert.py -s ../data/upload
E0714 12:48:36.849566 106988 option_manager.cc:923] Failed to parse options - unrecognised option '--SiftExtraction.use_gpu'.
ERROR:root:Feature extraction failed with code 256. Exiting.
```

Anyone has experienced this before? I could get this working before but now I am stuck with this error
