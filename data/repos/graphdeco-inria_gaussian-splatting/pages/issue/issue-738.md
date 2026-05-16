---
title: Rescaling the images
type: issue
slug: issue-738
createdAt: '2024-04-05T14:23:09Z'
number: 738
state: open
labels: []
author: fifi1ous
assignees: []
comments: 4
created_at: '2024-04-05T14:23:09Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/738'
---
# Rescaling the images

**State**: open | **Labels**: none
**Author**: fifi1ous | **Comments**: 4

It's not an issue but it is more a question about some parts of the process.
One of the initial steps is to rescale the image into 1.6k x 1.6k, I assume that this step is because of the afterwards rasterizer process when they split the screen into 16x16 pixel tiles. I wonder why they chose the 16x16 pixel tiles? 
If someone chooses not to resize the images into different sizes than 1.6k x 1.6k, how does it affect the use of 16x16 pixel tiles? Also, what happens if the image dimensions aren't divisible by 16?
Lastly, could you tell me what kind of resizing algorithm you use?
