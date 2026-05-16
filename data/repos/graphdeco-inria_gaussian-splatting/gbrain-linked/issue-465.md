---
title: background removal
type: issue
tags:
  - issue
---
# background removal

**State**: open | **Labels**: none
**Author**: mikebilly | **Comments**: 13

I'm trying to separate the background from the foreground by making the background transparent. I tried making the background transparent on the input images before giving to gaussian-splatting but it doesn't work. If I give it RGBA images where the background's alpha is 0, gaussian-splatting just ignores it and still gives out model with visible background. Can anyone help me?
