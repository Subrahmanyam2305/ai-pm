---
title: Coordinate System Explanation of SIBR viewer
type: issue
slug: issue-274
createdAt: '2023-10-03T10:32:53Z'
number: 274
state: open
labels: []
author: keli95566
assignees: []
comments: 0
created_at: '2023-10-03T10:32:53Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/274'
---
# Coordinate System Explanation of SIBR viewer

**State**: open | **Labels**: none
**Author**: keli95566 | **Comments**: 0

Hi there! Thank you for this amazing work.

While working with the SIBR viewer and Gaussian viewer source code, I still struggle to understand the coordinate system transform. 
In ```GaussianView.cpp```, the following code modifies both the projection matrix and the view matrix to the " target coordinate system".

```c++
// Convert view and projection to target coordinate system
auto view_mat = eye.view();
auto proj_mat = eye.viewproj();
view_mat.row(1) *= -1;
view_mat.row(2) *= -1;
proj_mat.row(1) *= -1;
```

I am wondering what exactly is the "target coordinate system"? What are we converting from? Seems that the intention was to invert the up and the forward camera direction, but why would it be necessary to modify the projection matrix as well in the end?

Thank you so much in advance for your attention and help!
