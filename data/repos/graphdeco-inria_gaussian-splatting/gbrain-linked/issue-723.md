---
title: Why do all images have to be on GPU?
type: issue
tags:
  - issue
---
# Why do all images have to be on GPU?

**State**: open | **Labels**: none
**Author**: inuex35 | **Comments**: 7

Why is it necessary to keep images on the GPU? I have recently made a modification to load images onto the GPU only during training, and I can train with 8K images using only about 11GB of GPU memory with simple modification.

In research papers, it is necessary to do so in order to reduce training time, but for practical use, doing it this way reduces VRAM usage.

Are there any other reasons for keeping images on the GPU?
