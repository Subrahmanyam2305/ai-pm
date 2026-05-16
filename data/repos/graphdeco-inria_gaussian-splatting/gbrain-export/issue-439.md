---
title: >-
  Our world needs a hero: abstract and design a common differentable-render
  framework for CUDA.  (this is Nvidia's task :-)
type: issue
tags:
  - issue
---
# Our world needs a hero: abstract and design a common differentable-render framework for CUDA.  (this is Nvidia's task :-)

**State**: closed | **Labels**: none
**Author**: yuedajiong | **Comments**: 0

1.  python-pytorch to cpp-CUDA binding interface.
2. expose the parallel control interface to python-pytorch, and rendering necessary operators(and backward).
3. all stereo vision AI researchers can directly implement own new render in python, use pytorch OPs and this DR OPs.  even need not to write backward(), just based on pytorch AD.


good DRs:

1906.04173  Differentiable Surface Splatting for Point-based Geometry Processing  #DSS  surface, with normal
2205.14330  Differentiable Point-Based Radiance Fields for Efficient View Synthesis

pytorch3d
nvdiffrast

and our great GS





