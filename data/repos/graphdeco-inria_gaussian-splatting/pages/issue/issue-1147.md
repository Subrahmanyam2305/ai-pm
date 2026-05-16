---
title: Required steps for rendering a point cloud
type: issue
slug: issue-1147
createdAt: '2025-01-29T20:45:49Z'
number: 1147
state: open
labels: []
author: ur10
assignees: []
comments: 6
created_at: '2025-01-29T20:45:49Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1147'
---
# Required steps for rendering a point cloud

**State**: open | **Labels**: none
**Author**: ur10 | **Comments**: 6

Hi I am trying to render point clouds but I have some confusion. Here are the steps that I have followed.
- Used the standard Playroom dataset with the required directory structure for colmap generation.
- Ran `python convert.py --camera PINHOLE -s tandt_db/db/playroom` to generate sfm based sparse data.
- Then I run the training script -  `python train.py -s /home/ur10/gaussian-splatting/tandt_db/db/playroom`.
- Finally I run the render script -  `python render.py -m /home/ur10/models/playroom -s /home/ur10/gaussian-splatting/tandt_db/db/playroom/ --data_device cuda`

I have the following questions - 
- I can locate the rendered images however I am not sure where the rendered point clouds are located/how do I render them.
-  Moreover I  believe running the training script every time is an overkill but is it valid to generate a random point cloud with the scale of my scene and place it in the required directory. As currently I get the following error when I do this - "ValueError: no field of name opacity"
