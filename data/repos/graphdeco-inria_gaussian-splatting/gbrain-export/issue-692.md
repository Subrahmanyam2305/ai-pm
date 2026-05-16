---
title: The tandt_db datasets have some mismatches
type: issue
tags:
  - issue
---
# The tandt_db datasets have some mismatches

**State**: open | **Labels**: none
**Author**: cxzhou35 | **Comments**: 0

I found that the preprocessed tandt_db datasets(colmap format) have mismatches.

The image resolution of truck scene is 979x546.

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/80182956/aef069a6-d358-40bf-b3bc-d7acba853930)

But in colmap sparse model, the parsed camera intrinsics with the resolution of 1957x1091.

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/80182956/0c1f0815-db8a-4b5a-97e7-3959f1958b74)

