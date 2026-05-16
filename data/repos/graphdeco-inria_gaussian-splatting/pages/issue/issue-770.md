---
title: Question About Discontinuous Color
type: issue
slug: issue-770
createdAt: '2024-04-24T12:18:03Z'
number: 770
state: open
labels: []
author: xerokjames
assignees: []
comments: 1
created_at: '2024-04-24T12:18:03Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/770'
---
# Question About Discontinuous Color

**State**: open | **Labels**: none
**Author**: xerokjames | **Comments**: 1

Hello, thanks to your great work! I have a question about the continuity of rendering color. 
When I reconstructed a model of a reflective object and rendered it according to my camera path, I found that the colors in some regions were not continuous. In other words, when a camera position made a small change, the colors in these areas had a large jump.
I analyze that this is most likely because of the sorting mechanism. I first found that the transparency of some 3d gaussian points in the reflective regions is close to 0.5, neither high nor low. Sometimes when I change the camera position in a small value, the order of these gaussian points changes, which leads to a jump in the cumulative transmittance, which leads to a jump in color.
The sorting process itself is discontinuous, but is there a continuous way that can achieve the similar effect as sorting? Looking forward to your answers very much!
