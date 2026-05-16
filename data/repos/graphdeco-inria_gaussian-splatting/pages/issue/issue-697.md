---
title: Meaning of buffers
type: issue
slug: issue-697
createdAt: '2024-03-07T10:09:20Z'
number: 697
state: open
labels: []
author: LoickCh
assignees: []
comments: 0
created_at: '2024-03-07T10:09:20Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/697'
---
# Meaning of buffers

**State**: open | **Labels**: none
**Author**: LoickCh | **Comments**: 0

Hi,
Thank you for your great work. My question is the following:
- What are ```geomBuffer```, ```binningBuffer``` and ```imgBuffer```?

Apparently, they are used in "CudaRasterizer::Rasterizer::forward" to create BinningState, ImageState and GeometryState objects, but each contain several arguments, and I do not see where in the code we write in the buffer. When I call the python debugger after the CUDA/C++ execution, I see these are lists. What do they correspond to ?

Thank you in advance, my understanding of CUDa is rather limited.
