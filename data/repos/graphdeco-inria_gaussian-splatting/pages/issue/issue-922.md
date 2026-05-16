---
title: >-
  Error for render.py. Executing instruction: "Python render.exe - m
  output/Output_data" reports an error(有没有大佬知道怎么回事QAQ)
type: issue
slug: issue-922
createdAt: '2024-08-03T15:52:15Z'
number: 922
state: closed
labels: []
author: jiutaojushi
assignees: []
comments: 3
created_at: '2024-08-03T15:52:15Z'
closed_at: '2024-08-21T04:25:48Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/922'
---
# Error for render.py. Executing instruction: "Python render.exe - m output/Output_data" reports an error(有没有大佬知道怎么回事QAQ)

**State**: closed | **Labels**: none
**Author**: jiutaojushi | **Comments**: 3

Executing instruction: "Python render.exe - m output/Output_data" reports an error:
File "render.py", line 66, in <module>
    render_sets(model.extract(args), args.iteration, pipeline.extract(args), args.skip_train, args.skip_test)
  File "render.py", line 40, in render_sets
    scene = Scene(dataset, gaussians, load_iteration=iteration, shuffle=False)
  File "/home/cver/4TDisk/thj/3DGS/gaussian-splatting/scene/__init__.py", line 49, in __init__
    assert False, "Could not recognize scene type!"
AssertionError: Could not recognize scene type!

I am not lacking the directory file, but it has encountered the error
