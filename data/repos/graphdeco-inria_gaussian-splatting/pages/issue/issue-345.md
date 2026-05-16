---
title: Rendering the scene up to a certain depth
type: issue
slug: issue-345
createdAt: '2023-10-19T22:11:23Z'
number: 345
state: open
labels: []
author: xxnz
assignees: []
comments: 3
created_at: '2023-10-19T22:11:23Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/345'
---
# Rendering the scene up to a certain depth

**State**: open | **Labels**: none
**Author**: xxnz | **Comments**: 3

Dear 3DGS crew,

I have encountered difficulty while trying to render a scene up to a specified depth. 

Instead of simply excluding Gaussians outside of the viewing frustum I defined (as I suspect this would lead to loss in rendering quality), my attempt was to adjust the values of 'znear' and 'zfar'. However, the resulting renders did not align with my expectations. I assume I might be missing something. Could you please provide some insights or guidance on how I could achieve this?

Your help is greatly appreciated. 

Thank you. 
