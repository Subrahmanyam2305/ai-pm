---
title: Error when using full_eval.py with --skip_training
type: issue
slug: issue-1082
createdAt: '2024-11-22T16:44:14Z'
number: 1082
state: open
labels: []
author: dasoumao
assignees: []
comments: 0
created_at: '2024-11-22T16:44:14Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1082'
---
# Error when using full_eval.py with --skip_training

**State**: open | **Labels**: none
**Author**: dasoumao | **Comments**: 0

The error happens at line 82 and 83 in full_eval.py. These lines try to store the time cost of training. But skip_training argument skip the training process. So the datas that try to write are not defined. This two line should indented to the training code block.
