---
title: Rendered Output Image Quality Far Exceeds Viewer Display
type: issue
slug: issue-1012
createdAt: '2024-10-14T07:53:18Z'
number: 1012
state: closed
labels: []
author: Golbstein
assignees: []
comments: 1
created_at: '2024-10-14T07:53:18Z'
closed_at: '2024-10-14T08:41:07Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1012'
---
# Rendered Output Image Quality Far Exceeds Viewer Display

**State**: closed | **Labels**: none
**Author**: Golbstein | **Comments**: 1

Hi, I've trained the model and used `render.py` to generate render images for my camera setup, and the results look great. However, when I visualize the splats (the point_cloud.ply) from the exact same camera in the viewer, the quality appears significantly worse. Could you help me understand why there's such a difference in the visualization?


### Examples:

**Rendered output**
<img width="1079" alt="image" src="https://github.com/user-attachments/assets/af5a1b5a-824f-4294-be62-bad53704c78a">

**Viewer display**
<img width="1718" alt="image" src="https://github.com/user-attachments/assets/ed126420-44ee-429e-b8a6-c87e1de06d0f">

**Rendered output**
<img width="1074" alt="image" src="https://github.com/user-attachments/assets/887ba8bf-a83c-418f-9a51-f504f97abfd9">
**Viewer display**
<img width="1725" alt="image" src="https://github.com/user-attachments/assets/1df5619a-980f-4785-80e7-e22b27f2960d">


PS
solved - the web GL viewer on full screen was zoomed, resized the screen and got same scenes
