---
title: SIBR Viewer connection constantly dropping
type: issue
slug: issue-1287
createdAt: '2025-11-01T07:17:23Z'
number: 1287
state: open
labels: []
author: deream-king
assignees: []
comments: 1
created_at: '2025-11-01T07:17:23Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1287'
---
# SIBR Viewer connection constantly dropping

**State**: open | **Labels**: none
**Author**: deream-king | **Comments**: 1

Thank you for your excellent work. I encountered some issues while using SIBR_remoteGaussian_app to view the training process in real-time. When training with point clouds obtained from SLAM, the port keeps disconnecting and no image is displayed. The specific log is as follows:

C:\Users\XXX\Desktop\code\viewers\bin>.\SIBR_remoteGaussian_app  
[SIBR] -- INFOS --: Initialization of GLFW  
[SIBR] -- INFOS --: OpenGL Version: 4.6.0 NVIDIA 576.88[major: 4, minor: 6]  
Warning: GLParameter user_color does not exist in shader PointBased  
[SIBR] -- INFOS --: Trying to connect...  
[SIBR] -- INFOS --: Connected!  
[SIBR] -- INFOS --: Connection dropped  
[SIBR] -- INFOS --: Trying to connect...  
[SIBR] -- INFOS --: Connected!  
[SIBR] -- INFOS --: Connection dropped  
... (repeating)  

<img width="1819" height="1007" alt="Image" src="https://github.com/user-attachments/assets/8187c7c4-3dc6-46e0-922f-4b53b4177615" />

However, this issue does not occur when using results from COLMAP. Do you have any solutions for this? Thank you.
