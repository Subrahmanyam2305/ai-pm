---
title: 'Confusing results for DTU dataset with known official pose '
type: issue
slug: issue-684
createdAt: '2024-03-04T07:17:57Z'
number: 684
state: open
labels: []
author: Gaozihui
assignees: []
comments: 2
created_at: '2024-03-04T07:17:57Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/684'
---
# Confusing results for DTU dataset with known official pose 

**State**: open | **Labels**: none
**Author**: Gaozihui | **Comments**: 2

Hi, I use DTU official pose as known prior to get colmap results by [triangulation with known camera poses](https://colmap.github.io/faq.html#reconstruct-sparse-dense-model-from-known-camera-poses)and then put it into gs for rendering. However, I found the rendering images are not good as original colmap resutls( PSNR now 29 VS original 35) and the image is a little bit blurred.  Also the convergence now takes longer time with worse results.
Here i give an example: I train the gs for 10k iteration but the image is still blurred.
![image](https://github.com/graphdeco-inria/gaussian-splatting/assets/58518515/be007a09-c74d-4d2c-87f3-fb63d5e95036)

