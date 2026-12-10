---
title: OOM with Tesla T4 and small images
type: issue
tags:
  - issue
---
# OOM with Tesla T4 and small images

**State**: open | **Labels**: none
**Author**: oconnoob | **Comments**: 14

Hi there,

I'm running into OOM error using a Tesla T4 on GCP Ubuntu 18.04 using the v1.4 checkpoint. I see `Global seed set to 42` and `Loading model from sd-v1-4.ckpt` followed by `killed`, even when I tried making the images 128x128 and then 32x32 and finally 2x2.

Any tips for figuring out what the issue is would be greatly appreciated!
