---
title: >-
  Stable diffusion gues through about half of the sampling stages before image
  returning
type: issue
slug: issue-502
createdAt: '2022-11-23T02:48:12Z'
number: 502
state: open
labels: []
author: CoiloverCat
assignees: []
comments: 0
created_at: '2022-11-23T02:48:12Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/502'
---
# Stable diffusion gues through about half of the sampling stages before image returning

**State**: open | **Labels**: none
**Author**: CoiloverCat | **Comments**: 0

Essentially, it's what's in the title. (specs and stuff at the bottom) For any sampling step count over roughly 20, stable diffusion will give up and output all of the selected images at roughly 19-27 steps. The progress bar in the console shows the process as incomplete, yet the images are returned anyway. I've looked and don't see anyone else with this problem.

I've tried restarting the program by closing out of that tab and the CMD window, but the same problem happens. I'm going to restart my computer once I post this.

I'm using an 8GB GTX 1070 as the processing unit, and I'm using waifu diffusion version 1.3, and haven't encountered this issue until just now. (pictures below)

edit: it seems like any images generated after this point don't show up in the log

![incomplete](https://user-images.githubusercontent.com/101688391/203460416-c48baec0-dd3d-41d1-9525-b2e18a944a05.PNG)


