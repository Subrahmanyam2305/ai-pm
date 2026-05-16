---
title: Errors building SIBR_viewers from source
type: issue
slug: issue-133
createdAt: '2023-08-28T09:20:54Z'
number: 133
state: closed
labels: []
author: keli95566
assignees: []
comments: 1
created_at: '2023-08-28T09:20:54Z'
closed_at: '2023-08-28T10:28:22Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/133'
---
# Errors building SIBR_viewers from source

**State**: closed | **Labels**: none
**Author**: keli95566 | **Comments**: 1

Thank you all very much for this great work!

I would like to extend the SIBR_viewers and need to compile it from scratch. 
But ran into the following error: 

```
FFmpegVideoEncoder.cpp(20,10): fatal error C1083: Cannot open include file: 'libswscale/swscale.h': No such file or directory
```

even if the ffmpeg package is downloaded and can be found in the "extlibs" folder:

can anyone hint at where in the cmake file I need to modify to resolve this error? Thank you!

I am building with Windows 10, cmake 3.26.5 and cuda 11.8.


