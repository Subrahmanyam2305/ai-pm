---
title: >-
  Specular reflections rendering with transparency and the relation to sparse
  points size
type: issue
slug: issue-63
createdAt: '2023-07-28T16:07:06Z'
number: 63
state: closed
labels: []
author: henrypearce4D
assignees: []
comments: 8
created_at: '2023-07-28T16:07:06Z'
closed_at: '2023-07-31T15:55:33Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/63'
---
# Specular reflections rendering with transparency and the relation to sparse points size

**State**: closed | **Labels**: none
**Author**: henrypearce4D | **Comments**: 8

I have a question for the rendering appearance of specular reflections, and transparency in general.

It seems that specular reflections are handled by assigning them to the back side of the ellipsoids to create the view dependant reflections. We are seeing issues that if the gaussians are too large, the reflections shining through make the appearance of skin transparent.

We notice that the gaussians are larger on darker shaded areas and denser on better lit areas, and using a dense cloud with even distributing of points does not effect the outcome, in fact it doesn't make much difference of we use the same dense cloud across multiple different poses where the person has moved.
How close is the relation to the point cloud and the result, what is the purpose of using a sparse cloud it you can use a random cloud of points?

Can you suggest any settings to create a more unified size of gaussians or a limit on the largest size? we think if they are smaller the transparency issue should be reduced. 
Also any other settings to try in general based on human sized isolated subjects.

thankyou
Henry

