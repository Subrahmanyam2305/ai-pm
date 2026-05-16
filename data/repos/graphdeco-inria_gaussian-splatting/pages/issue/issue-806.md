---
title: 'only 4 images selected by COLMAP as view directions optimized by 3dGS '
type: issue
slug: issue-806
createdAt: '2024-05-11T15:12:45Z'
number: 806
state: closed
labels: []
author: Furkathertaha
assignees: []
comments: 6
created_at: '2024-05-11T15:12:45Z'
closed_at: '2024-05-24T03:20:46Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/806'
---
# only 4 images selected by COLMAP as view directions optimized by 3dGS 

**State**: closed | **Labels**: none
**Author**: Furkathertaha | **Comments**: 6

Hi everyone,
I recently tried to use 3dGS reconstructing objects from 2d images rendered by blender. I have taken around 90 pictures orbitting as a sphere (maybe in a bad way for colmap). 
<img src="https://github.com/graphdeco-inria/gaussian-splatting/assets/84897537/bf510382-3990-4d99-b4de-c85feafe91ad" width = 40%>
Taking certain latitude, the incremental angle varys from 22.5 to 45 degree. I guess this is even too large for colmap?
Because the convert.py only select 4 images from these 90, and only  such narrow view is optimized by 3dGS, which results vey poor reconstruction. 
<img src="https://github.com/graphdeco-inria/gaussian-splatting/assets/84897537/c1460859-fa2a-406e-80c9-e3ced897c423" width = 70%>
[log.txt](https://github.com/graphdeco-inria/gaussian-splatting/files/15283237/log.txt) As seen from the log, only 4 iamges are chosen to reconstruct.
I'm wondering if there's a standard for image selection, is it essential to have very continous viewport transfer?
