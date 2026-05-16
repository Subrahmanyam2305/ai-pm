---
title: Logarithm scale initialization
type: issue
slug: issue-847
createdAt: '2024-06-13T08:11:48Z'
number: 847
state: open
labels: []
author: smileyenot983
assignees: []
comments: 3
created_at: '2024-06-13T08:11:48Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/847'
---
# Logarithm scale initialization

**State**: open | **Labels**: none
**Author**: smileyenot983 | **Comments**: 3

A very interesting approach for scale initialization of gaussians. Bigger distance to closest points -> higher scale. Could you elaborate on why have you decided to take the logarithm of mean distances instead of using mean distance as is? Is it just to bound the values of scales?
