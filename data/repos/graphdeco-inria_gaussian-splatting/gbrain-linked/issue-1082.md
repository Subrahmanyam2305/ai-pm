---
title: Error when using full_eval.py with --skip_training
type: issue
tags:
  - issue
---
# Error when using full_eval.py with --skip_training

**State**: open | **Labels**: none
**Author**: dasoumao | **Comments**: 0

The error happens at line 82 and 83 in full_eval.py. These lines try to store the time cost of training. But skip_training argument skip the training process. So the datas that try to write are not defined. This two line should indented to the training code block.
