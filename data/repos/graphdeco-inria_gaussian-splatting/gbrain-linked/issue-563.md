---
title: 'Real time renderer '
type: issue
tags:
  - issue
---
# Real time renderer 

**State**: open | **Labels**: none
**Author**: jh27kim | **Comments**: 12

Hi, 
When I used the SIBR real time viewer, it gives me this warning. 
<img width="1197" alt="image" src="https://github.com/graphdeco-inria/gaussian-splatting/assets/58447982/c26b1f94-9893-45e5-b5a3-4a11ced008bc">

Also when I switch rendering type to Ellipsoids, the whole system seems to stop and I cannot move around the scene. 
Is this also related to the former warning ? 

The command I used is 
`./<SIBR install dir>/bin/SIBR_gaussianViewer_app -m <path to trained model> --device 0`

```
PyTorch: 1.12.1
CUDA: 11.7 
OpenGL: 4.5 (Mesa 21.2.6)
Device: NVIDIA A6000 (48G)
```
