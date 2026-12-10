---
title: 'img2img fails after launch or model load, but still works on gtx1660s'
type: issue
tags:
  - issue
---
# img2img fails after launch or model load, but still works on gtx1660s

**State**: closed | **Labels**: none
**Author**: Leozolt | **Comments**: 1

I have a reproducible failure to produce 512x512 or bigger image to image if I try to generate an image after I newly load invoke ai 2.2.5. , or load a different Model.

**If I first create an text to image, it will also successfully generate an img2img afterwards!**

Same behavior on stablediffusion1.5 and papercut1 models.

Using --free_gpu_mem

Maybe this can help pin down memory usage issues with the 16xx series

- Ubuntu 20.04
- default install script except 1 modification (modified call function with python3.9 instead stock python3/python, install worked fine)
