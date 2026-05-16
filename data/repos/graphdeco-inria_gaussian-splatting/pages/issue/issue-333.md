---
title: CUDA error when using gpu other than 0
type: issue
slug: issue-333
createdAt: '2023-10-18T07:27:00Z'
number: 333
state: open
labels: []
author: eyalgomel
assignees: []
comments: 1
created_at: '2023-10-18T07:27:00Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/333'
---
# CUDA error when using gpu other than 0

**State**: open | **Labels**: none
**Author**: eyalgomel | **Comments**: 1

Hello,

I'm encountering an error while training on GPUs 1, 2, or 3. The error message reads:

```
RuntimeError: CUDA error: invalid device ordinal
CUDA kernel errors might be reported asynchronously at a different API call, so the stacktrace below may not be accurate. To aid in debugging, please consider setting CUDA_LAUNCH_BLOCKING=1. You can also compile with `TORCH_USE_CUDA_DSA` to enable device-side assertions.
```

I'm using the command "export CUDA_VISIBLE_DEVICES=x" to switch between GPUs. When x is set to 0, everything works as expected. However, when x is not equal to 0, I encounter the error described above.

Could someone assist me in resolving this issue? Thank you!
