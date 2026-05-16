---
title: make_depth_scale.py - No module named 'read_write_model'
type: issue
slug: issue-966
createdAt: '2024-08-31T19:22:31Z'
number: 966
state: closed
labels: []
author: lileaLab
assignees: []
comments: 2
created_at: '2024-08-31T19:22:31Z'
closed_at: '2024-09-06T06:34:53Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/966'
---
# make_depth_scale.py - No module named 'read_write_model'

**State**: closed | **Labels**: none
**Author**: lileaLab | **Comments**: 2

I created a depth image and tried to run `make_depth_scale.py`.
However, I got the following error
`ModuleNotFoundError: No module named 'joblib'`
I did `conda install joblib` to install the module.

However, when I ran python again, I got the following error
`ModuleNotFoundError: No module named 'read_write_model'`
The module was not found by either `conda install` or `pip install`.

Where can I get this from?
