---
title: On the issue that the mask constraint doesn't work for 3D Gaussian
type: issue
slug: issue-699
createdAt: '2024-03-08T08:25:29Z'
number: 699
state: open
labels: []
author: 520jz
assignees: []
comments: 2
created_at: '2024-03-08T08:25:29Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/699'
---
# On the issue that the mask constraint doesn't work for 3D Gaussian

**State**: open | **Labels**: none
**Author**: 520jz | **Comments**: 2

Hello, I made a mask, the white part of the mask is the object, the black part is the background, I added the constraint of this mask to the loss, I hope the Gaussian ellipsoid does not rebuild the background part, but the reality is that the Gaussian ellipsoid will still rebuild the background part. 
Do you know how to fix this? Or is it that the Gaussian ellipsoid itself can't fit into the constraints of the mask, I think it's because the Gaussian ellipsoid is too large for pixels to precisely control the pixel-level area.
