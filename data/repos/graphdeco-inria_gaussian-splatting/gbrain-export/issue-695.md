---
title: Issue with Simple-KNN's distCUDA2 function
type: issue
tags:
  - issue
---
# Issue with Simple-KNN's distCUDA2 function

**State**: closed | **Labels**: none
**Author**: PeizhiYan | **Comments**: 1

I found a strange problem when using the ```distCUDA2``` function. If the input tensor is on my second GPU ```cuda:1```, this function will cause the following error (please also see attached screenshot):
>terminate called after throwing an instance of 'thrust::system::system_error'
>  what():  CUDA free failed: cudaErrorIllegalAddress: an illegal memory access was encountered
> Aborted (core dumped)

<img width="605" alt="image" src="https://github.com/graphdeco-inria/gaussian-splatting/assets/34731246/924183b4-18d4-4049-b06c-3673c67d3976">

However, it works fine when I use ```cuda:0```.


