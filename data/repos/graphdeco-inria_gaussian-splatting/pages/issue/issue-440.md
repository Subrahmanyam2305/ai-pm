---
title: Some guidance to create GS from existing 3D render.
type: issue
slug: issue-440
createdAt: '2023-11-08T00:28:44Z'
number: 440
state: open
labels: []
author: paqwak
assignees: []
comments: 7
created_at: '2023-11-08T00:28:44Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/440'
---
# Some guidance to create GS from existing 3D render.

**State**: open | **Labels**: none
**Author**: paqwak | **Comments**: 7

Hello,

I really apologize for using this issue system to ask questions, I hope you don't mind.

I'm not a very tech person, and I would like to experiment crafting GS from existing 3D scenes.
The few nice tutorials available are extracting data from real footage (or even 3d render images) using Colmap, data that then get trained (optimized).

In the case of existing 3d content, all this reconstruction part is not needed (I guess ?). For every image rendered, I could output what we call an AOV (arbitrary output variables).  So not only do I have the final pixel color, alpha, I can also output the position in space (usually called P), his geometry normal (N), and tons of other features. Usually the preferred image format for this is .exr, as we can store float32 attributes, and all those AOV are stored in different layers.

For every image I could potentially also output the camera world position, orientation, and other parameters (focal, etc) from the 3d scene.

Following questions :

Has anybody ever tried to produce a GS using this kind of data ?
Where can I find the exact data formatting the optimizer needs to do the training ?

I badly need some guidance here.

Thank you
Pascal.
