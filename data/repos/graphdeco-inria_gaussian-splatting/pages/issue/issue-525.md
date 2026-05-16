---
title: 'Large scene, but generated less point'
type: issue
slug: issue-525
createdAt: '2023-12-06T08:32:46Z'
number: 525
state: open
labels: []
author: HungNgoCT
assignees: []
comments: 10
created_at: '2023-12-06T08:32:46Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/525'
---
# Large scene, but generated less point

**State**: open | **Labels**: none
**Author**: HungNgoCT | **Comments**: 10

Hi,

Thank you for the wonderful work.

I have referred to the previous post #161 , but here the number of generated points are less, not decrease.

I captured 3k images on a street around 200m. After training, my result is relative good but not detailed (blur) as the picture below.

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/110378166/4a9c132c-c6a3-46a0-8063-a230e32bb6e6)

* I checked the number of generated points. For the first 7k steps, num of points was 198K+. After 30k steps, number of points was 281,801+ points, and then this number is not changed for 60k, 90k and even 300k steps. The parameters and other setting referred and changed including learning rate, scale, threshold.

* However, if I captured 300 images around a tree on the street, the number of generated points was 2.7+M, ten times bigger than the street scene.

![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/110378166/71f46371-fe6a-45ad-a4e7-9a2d3a8ec925)

Can anybody help me to understand the reason like that? And how can I improve result for street?

Thank you very much.


