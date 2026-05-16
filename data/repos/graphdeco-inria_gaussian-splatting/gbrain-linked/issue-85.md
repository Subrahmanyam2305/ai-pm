---
title: >-
  Use torch.cuda.empty_cache() in each iteration for large speedup and reduced
  memory use?
type: issue
tags:
  - issue
---
# Use torch.cuda.empty_cache() in each iteration for large speedup and reduced memory use?

**State**: closed | **Labels**: none
**Author**: oliver-batchelor | **Comments**: 1

I have not verified this on a large scale but on all the examples I have tried adding a `torch.empty_cache()` into the main training loop makes a large speedup and reduces memory use by around a factor of four!


