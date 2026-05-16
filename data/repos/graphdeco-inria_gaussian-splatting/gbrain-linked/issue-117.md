---
title: How to reduce batch_size for large dataset
type: issue
tags:
  - issue
---
# How to reduce batch_size for large dataset

**State**: closed | **Labels**: none
**Author**: HungNgoCT | **Comments**: 5

Hi,

Thank you for your so wonderful work.

I used the codebase, and 2000 images for training. Then, I got an out of vRAM memory (OOM). If I down sampling to the size of images to 640, don't have problem with OOM. But in fact, the down sampling cannot solve problem in general case, and I also would like to use 1.600 resolution as default value in the code.

Can any body help me on how reduce the batch_size so that I can solve OOM?

Thank you in advance for your help
