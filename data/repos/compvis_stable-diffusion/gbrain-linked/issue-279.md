---
title: Specify which cuda gpu to use without using export CUDA_VISIBLE
type: issue
tags:
  - issue
---
# Specify which cuda gpu to use without using export CUDA_VISIBLE

**State**: open | **Labels**: none
**Author**: sarmientoj24 | **Comments**: 1

The easiest is using `export CUDA_VISIBLE_DEVICES` in CLI. But what is the best way to do this? Use `os.environ`?
