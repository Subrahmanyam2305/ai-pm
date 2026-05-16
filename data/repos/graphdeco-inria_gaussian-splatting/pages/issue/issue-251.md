---
title: COLMAP.exe error - Missing DLLs when running python convert.py
type: issue
slug: issue-251
createdAt: '2023-09-28T15:58:51Z'
number: 251
state: closed
labels: []
author: trevorroth
assignees: []
comments: 4
created_at: '2023-09-28T15:58:51Z'
closed_at: '2023-10-01T15:04:15Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/251'
---
# COLMAP.exe error - Missing DLLs when running python convert.py

**State**: closed | **Labels**: none
**Author**: trevorroth | **Comments**: 4

I was following along with Jonathan Stephens tutorial, but when I enter the command:

python convert.py -s <location>
(with location pointing to my dataset of images)

... I get a colmap.exe error stating "The code execution cannot proceed because glew32.dll was not found.  Reinstalling the program may fix this problem."  Followed by another couple errors with other DLLs.

I suspected this may have something to do with setting environment paths, as I see both of those DLLs in the Colmap/lib folder.  But my path seems to be set to the proper top level COLMAP folder.

Any ideas?
