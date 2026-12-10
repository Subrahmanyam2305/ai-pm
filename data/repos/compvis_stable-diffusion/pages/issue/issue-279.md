---
title: Specify which cuda gpu to use without using export CUDA_VISIBLE
type: issue
slug: issue-279
createdAt: '2022-09-14T17:24:51Z'
number: 279
state: open
labels: []
author: sarmientoj24
assignees: []
comments: 1
created_at: '2022-09-14T17:24:51Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/279'
---
# Specify which cuda gpu to use without using export CUDA_VISIBLE

**State**: open | **Labels**: none
**Author**: sarmientoj24 | **Comments**: 1

The easiest is using `export CUDA_VISIBLE_DEVICES` in CLI. But what is the best way to do this? Use `os.environ`?
