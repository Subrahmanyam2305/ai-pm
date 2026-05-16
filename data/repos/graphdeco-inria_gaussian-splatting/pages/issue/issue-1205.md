---
title: Match failed
type: issue
slug: issue-1205
createdAt: '2025-04-10T02:58:06Z'
number: 1205
state: open
labels: []
author: wantasci
assignees: []
comments: 0
created_at: '2025-04-10T02:58:06Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1205'
---
# Match failed

**State**: open | **Labels**: none
**Author**: wantasci | **Comments**: 0

> Hi I would look at this error first;> 
> `error: command 'cl.exe' failed: None`> 
> > 
> You can you try adding the visual studio path to your environment variables `path` user variable (your version number might differ);> 
> `C:\Program Files (x86)\Microsoft Visual Studio\2019\Community\VC\Tools\MSVC\14.29.30133\bin\Hostx64\x64`> 
> > 
> Then make sure you start a new conda prompt and try this (make sure you cd to your repo location);> 
> > 
> ```> 
> conda activate gaussian_splatting> 
> cd <dir_to_repo>/gaussian-splatting> 
> git submodule update --init --recursive> 
> pip install submodules\diff-gaussian-rasterization> 
> pip install submodules\simple-knn> 
> ```> 
>  

 _Originally posted by @henrypearce4D in [#146](https://github.com/graphdeco-inria/gaussian-splatting/issues/146#issuecomment-1697780349)_
