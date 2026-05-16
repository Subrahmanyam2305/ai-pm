---
title: Issue with Simple-KNN's distCUDA2 function
type: issue
slug: issue-695
createdAt: '2024-03-06T23:12:17Z'
number: 695
state: closed
labels: []
author: PeizhiYan
assignees: []
comments: 1
created_at: '2024-03-06T23:12:17Z'
closed_at: '2024-03-06T23:25:11Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/695'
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


