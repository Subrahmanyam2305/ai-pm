---
title: Why does the batch_size in unet double during runtime?
type: issue
tags:
  - issue
---
# Why does the batch_size in unet double during runtime?

**State**: open | **Labels**: none
**Author**: Neyleer | **Comments**: 0

I want to extract the attention_map of each layer, and I found that the batch_size of attention_map doubles. Thus, I found out that the batch_size in unet will be doubled than what I set.
