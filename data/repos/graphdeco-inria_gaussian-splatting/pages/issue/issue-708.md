---
title: images.zip file seems corrupt
type: issue
slug: issue-708
createdAt: '2024-03-15T00:00:13Z'
number: 708
state: open
labels: []
author: XueyingJia
assignees: []
comments: 3
created_at: '2024-03-15T00:00:13Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/708'
---
# images.zip file seems corrupt

**State**: open | **Labels**: none
**Author**: XueyingJia | **Comments**: 3

I tried to downloade the zip file via wget and via downloading link, when I try to unzip the file, I got this error:

Archive:  images.zip
warning [images.zip]:  2768895098 extra bytes at beginning or within zipfile
  (attempting to process anyway)
error [images.zip]:  start of central directory not found;
  zipfile corrupt.
  (please check that you have transferred or created the zipfile in the
  appropriate BINARY mode and that you have compiled UnZip properly)
  
  I seems like something wrong with the mode or complie way.
