---
title: Render.py require a lot more VRAM than the SIBR viewer
type: issue
slug: issue-44
createdAt: '2023-07-20T10:11:19Z'
number: 44
state: closed
labels: []
author: HrsPythonix
assignees: []
comments: 3
created_at: '2023-07-20T10:11:19Z'
closed_at: '2023-08-13T15:40:01Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/44'
---
# Render.py require a lot more VRAM than the SIBR viewer

**State**: closed | **Labels**: none
**Author**: HrsPythonix | **Comments**: 3

Using the same model, it cost 6GB-16GB VRAM when use render.py to render on my A10 card. But on my 2080 card with only 8GB it can run the viewer smoothly. How could that happen?

Any idea to reduce the VRAM requirment when use  render.py 
