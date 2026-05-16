---
title: SIBR_viewers dependence on old ffmpeg leading to build errors
type: issue
slug: issue-1060
createdAt: '2024-11-13T10:51:23Z'
number: 1060
state: open
labels: []
author: isharma25
assignees: []
comments: 4
created_at: '2024-11-13T10:51:23Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1060'
---
# SIBR_viewers dependence on old ffmpeg leading to build errors

**State**: open | **Labels**: none
**Author**: isharma25 | **Comments**: 4

Function calls such as following, to really old versions of ffmpeg are leading to build errors such as:

```
gs/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp:46:25: error: ‘av_register_all’ was not declared in this scope
   46 |                         av_register_all();
      |                         ^~~~~~~~~~~~~~~
gs/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp: In member function ‘void sibr::FFVideoEncoder::close()’:
/home/isharma/gs/SIBR_viewers/src/core/video/FFmpegVideoEncoder.cpp:82:49: error: ‘struct AVStream’ has no member named ‘codec’
   82 |                         avcodec_close(video_st->codec);
```

Has anyone got their SIBR_Viewers app compiled from source after pulling in the latest changes?

I was able to get an old version compiled around a month back. 

