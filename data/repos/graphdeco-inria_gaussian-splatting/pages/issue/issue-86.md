---
title: Can't save camera and video in SIBR_gaussianViewer_app on Windows 11
type: issue
slug: issue-86
createdAt: '2023-08-11T13:16:54Z'
number: 86
state: closed
labels: []
author: wzy-99
assignees: []
comments: 3
created_at: '2023-08-11T13:16:54Z'
closed_at: '2023-08-20T04:53:59Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/86'
---
# Can't save camera and video in SIBR_gaussianViewer_app on Windows 11

**State**: closed | **Labels**: none
**Author**: wzy-99 | **Comments**: 3

Hi,

I am unable to save camera and video in SIBR_gaussianViewer_app on Windows 11. I am using the compiled binary file.

The command I am running is as follows:

```powershell
PS D:\wzy\viewers\bin> ./SIBR_gaussianViewer_app.exe --s "D:\wsl\data\ship" --m "D:\wsl\output\gaussian-splatting\ship" --appPath "D:\wzy\viewers\output"
```

When I click the "Save camera (bin)" and "Save key cameras" buttons, no files are generated.
When I select the "Save video (from playing)" and "Save frame (from playing)" options, and then record, stop, and play, no files are generated.


In addition, I have also found the following problems:

1. When I click the "Capture" menu in the upper left corner and select "Set export directory...", nothing happens (no pop-up window).
2. When I click the "Capture" menu in the upper left corner and select "Point view/Top view", a screenshot can be saved to the current "screenshots" subfolder.

I would appreciate it if you could help me to troubleshoot this issue.

Thank you for your time.
