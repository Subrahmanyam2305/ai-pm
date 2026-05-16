---
title: >-
  How do I find the internal coordinate transformation between the input data
  and the output, like dataparser_transforms.json in NerfStudio 
type: issue
tags:
  - issue
---
# How do I find the internal coordinate transformation between the input data and the output, like dataparser_transforms.json in NerfStudio 

**State**: closed | **Labels**: none
**Author**: cyz2727327 | **Comments**: 3

Hey guys, 

I'm new to Gaussian Splatting but I've been playing with NerfStudio for a while. What I want to achieve is to align the .glb mesh model with the Gaussian NeRF rendering in the web viewer, which are both create from the same data captured with Polycam. 

I understand for training purposed you probably did some coordinate transformation, and I need this information in order to align the Gaussian NeRF rendering with the original mesh model. I can do this already in NerfStudio because they provide a _**dataparser_transforms.json**_ file in the output folder, which contains a transform matrix with the scale factor.

How do I get this in Gaussian Splatting? Thanks a lot in advance !


