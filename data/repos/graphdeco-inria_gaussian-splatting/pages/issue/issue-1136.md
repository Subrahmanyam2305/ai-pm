---
title: cudart64_12.dll missing on pre-built Real-Time Viewer for Windows
type: issue
slug: issue-1136
createdAt: '2025-01-08T10:07:51Z'
number: 1136
state: open
labels: []
author: Blattvorhang
assignees: []
comments: 5
created_at: '2025-01-08T10:07:51Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1136'
---
# cudart64_12.dll missing on pre-built Real-Time Viewer for Windows

**State**: open | **Labels**: none
**Author**: Blattvorhang | **Comments**: 5

**Describe the bug**
On run pre-built SIBR_gaussianViewer_app.exe:

```bash
./<SIBR install dir>/bin/SIBR_gaussianViewer_app -m <path to trained model>
```

 I've got System error - cudart64_12.dll not found

**Screenshots**
This error is similar to the one reported in colmap:
![image](https://github.com/user-attachments/assets/18b8da19-a3e8-436d-8b1d-25128fdffba3)

See: [colmap: cudart64_12.dll missing on V3.9.1 for Windows #2342](https://github.com/colmap/colmap/issues/2342)

**Fix**
Download dll from https://www.dllme.com/dll/files/cudart64_12 and put it to the `bin` folder as follows:

```bash
./<SIBR install dir>/bin/CUDART64_12.DLL
```

**Environment:**

- OS: Windows 11
- GPU: RTX 4050 Laptop


