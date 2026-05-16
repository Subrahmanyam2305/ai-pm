---
title: Automated way to remove dynamic object via mask
type: issue
slug: issue-127
createdAt: '2023-08-26T04:24:19Z'
number: 127
state: closed
labels: []
author: smandava98
assignees: []
comments: 16
created_at: '2023-08-26T04:24:19Z'
closed_at: '2023-08-27T11:14:31Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/127'
---
# Automated way to remove dynamic object via mask

**State**: closed | **Labels**: none
**Author**: smandava98 | **Comments**: 16

Hi. Thanks for the great work. I have a video of an indoor scene with an object bouncing around it but I want to mask away the object. How is this possible?

I have the segmentation masks for it. I saw #101 that mentioned to append an A channel where the 0 means the pixel should not be rendered but I had some questions about that.

Will it still work if in some frames, parts of my scene are blocked by the object but are again visible in future frames if I mask this way?

My goal is the get a fully fleshed 3D representation of the scene minus the object
