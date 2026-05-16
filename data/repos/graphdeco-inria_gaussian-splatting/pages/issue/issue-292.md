---
title: How important is `distCUDA2`?
type: issue
slug: issue-292
createdAt: '2023-10-08T11:27:23Z'
number: 292
state: closed
labels: []
author: expenses
assignees: []
comments: 4
created_at: '2023-10-08T11:27:23Z'
closed_at: '2023-10-10T19:16:43Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/292'
---
# How important is `distCUDA2`?

**State**: closed | **Labels**: none
**Author**: expenses | **Comments**: 4

As far as I can tell, the only use of `simple-knn` is to import this `distCUDA2` function:

https://github.com/graphdeco-inria/gaussian-splatting/blob/414b553ef1d3032ea634b7b7a1d121173f36592c/scene/gaussian_model.py#L20

This is used presumably to set up sensible initial values for gaussian scales:

https://github.com/graphdeco-inria/gaussian-splatting/blob/414b553ef1d3032ea634b7b7a1d121173f36592c/scene/gaussian_model.py#L134-L135

It'd be great to get rid of `simple-knn` if possible as it would make building a bit easier and be one less thing in the way of a purely pytorch implementation.

A few questions:

1. Could a different KNN or other spatial-data-structure library be used?
2. Is there a simpler way to setting up default values for scales? Could they be initialised to zero like rotations?
