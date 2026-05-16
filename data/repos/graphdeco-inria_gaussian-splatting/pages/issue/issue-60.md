---
title: '`do_shs_python` related to `convert_SHs_python`?'
type: issue
slug: issue-60
createdAt: '2023-07-26T07:31:44Z'
number: 60
state: closed
labels: []
author: penguinflys
assignees: []
comments: 2
created_at: '2023-07-26T07:31:44Z'
closed_at: '2023-07-26T08:39:11Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/60'
---
# `do_shs_python` related to `convert_SHs_python`?

**State**: closed | **Labels**: none
**Author**: penguinflys | **Comments**: 2

Hallo, Thanks for the great work!

I saw the remote Gaussian visualizer return the message `do_shs_python`, and the assigned params is not used anywhere.

https://github.com/graphdeco-inria/gaussian-splatting/blob/add0ada0e47493cda91f743019f99e39bdeb0657/train.py#L57

and the param is assigned to `pipe` the config for pipeline, and there has been a param `convert_SHs_python`. 

https://github.com/graphdeco-inria/gaussian-splatting/blob/add0ada0e47493cda91f743019f99e39bdeb0657/arguments/__init__.py#L64-L69


Is there any relation between the 2 params? what is the logic behind it?
