---
title: Could not show results with SIBR_gaussian_viewer
type: issue
slug: issue-910
createdAt: '2024-07-28T11:06:13Z'
number: 910
state: open
labels: []
author: JackeyLee007
assignees: []
comments: 1
created_at: '2024-07-28T11:06:13Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/910'
---
# Could not show results with SIBR_gaussian_viewer

**State**: open | **Labels**: none
**Author**: JackeyLee007 | **Comments**: 1

I have trained the model with the provided scene of truck on my ubuntu server which has no GUI.

As suggessted, I use xvfb-run like the following:
```shell
xvfb-run -s "-screen 0 1400x900x24" SIBR_viewers/install/bin/SIBR_gaussianViewer_app -m /root/onethingai-tmp/3dgs/output/truck/
```
But it reports some errors and stucks after that, as the following:
![image](https://github.com/user-attachments/assets/f08e3919-482f-436e-99ef-5d718852e764)

How to tackle the error and show the 3D scene?

