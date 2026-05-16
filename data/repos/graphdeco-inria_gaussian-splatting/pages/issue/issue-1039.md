---
title: >-
  Trained with Segmented Images, Results with Many Additional Black Ellipses
  Around the Object.
type: issue
slug: issue-1039
createdAt: '2024-10-30T04:30:58Z'
number: 1039
state: open
labels: []
author: VichyTong
assignees: []
comments: 7
created_at: '2024-10-30T04:30:58Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1039'
---
# Trained with Segmented Images, Results with Many Additional Black Ellipses Around the Object.

**State**: open | **Labels**: none
**Author**: VichyTong | **Comments**: 7

Hi everyone,

I'm trying to train a `.ply` model for a single object, e.g., a sofa.

Here are the steps I took:
1. Segmented the images of the sofa with [SAM2](https://github.com/facebookresearch/sam2). (Since some people mentioned there is an edge translucency issue, I also tried [BiRefNet](https://github.com/ZhengPeng7/BiRefNet) but got the same result.)
   Sample segmented image:
   <img src="https://github.com/user-attachments/assets/21b82ef1-18e0-470e-a418-1624265b34db" width="250">

2. Provided the segmented images with black backgrounds as `.png` files to Colmap.
3. Trained the model using the Colmap dataset output.

The issue is that there are some additional black ellipses around the sofa.
   <img src="https://github.com/user-attachments/assets/8c48cc25-253c-47b9-9a27-8c4ea96a214d" width="250">

There might be two ways to solve this issue:
- Identify the cause of these additional ellipses and fix it.
- Post-process the `.ply` file by filtering out the black ellipses using rule-based algorithms, similar to what [supersplat](https://github.com/playcanvas/supersplat) does.

For the first method, I haven't yet figured out the reason for the ellipses.
For the second method, I've tried filtering by distance to the object center, by the tail end of the xyz axis, and by color, but none of these experiments worked. The result is either that the black ellipses remain, or some necessary points are removed.

I also find #542 seems related to my issue, but what I need is a model without the information in the mask.

If anyone has experience with this or suggestions on how to effectively remove these unwanted black ellipses without affecting the main object, I'd really appreciate any guidance. I'm open to trying different approaches or specific configurations in the segmentation or post-processing steps. Thanks in advance for your help!
