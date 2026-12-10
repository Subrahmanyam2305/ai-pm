---
title: Please default to CPU-only PyTorch if no suitable GPU is detected.
type: issue
tags:
  - issue
---
# Please default to CPU-only PyTorch if no suitable GPU is detected.

**State**: open | **Labels**: none
**Author**: fragmentshader2022 | **Comments**: 13

PyTorch is defaulting to NVIDIA GPU, but it would be good to fall back to CPU-only if no suitable GPU is found. 

Something like this perhaps? https://github.com/ModeratePrawn/stable-diffusion-cpu/pull/1

This would provide a better out-of-the-box setup experience for users with unsupported GPU’s (AMD) until those versions are implemented, and to users like me who have no GPU but want to run locally.
