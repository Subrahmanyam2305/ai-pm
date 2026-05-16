---
title: COLMAP does not use the entire input images
type: issue
slug: issue-1033
createdAt: '2024-10-27T08:16:24Z'
number: 1033
state: open
labels: []
author: Ujjwal-Rohilla
assignees: []
comments: 5
created_at: '2024-10-27T08:16:24Z'
url: 'https://github.com/graphdeco-inria/gaussian-splatting/issues/1033'
---
# COLMAP does not use the entire input images

**State**: open | **Labels**: none
**Author**: Ujjwal-Rohilla | **Comments**: 5

I have been trying to generate a Gaussian splat of my school's staircase, however it is failing at the COLMAP part. And the fact that it takes some time for it to process I decided to use a smaller dataset of my apartment's hallway.

The video is completely stable and stuff and using ffmpeg I got 613 Images. Running COLMAP goes as expected, however in the end it just says "Undistorting Image [1/2]" and "Undistorting Image [2/2]" for whatever processing it needs to do, which generates poor Gaussian splats in the end.

Here is my [dataset](https://drive.google.com/drive/folders/1ZRQ3M020ls1PKf2apDde-j2HKXJfeMyP?usp=drive_link)

Also, the "images" that the COLMAP produces are like very distorted, as if the undistorting didnt work (or overworked idk)

Any help would be appreciated
