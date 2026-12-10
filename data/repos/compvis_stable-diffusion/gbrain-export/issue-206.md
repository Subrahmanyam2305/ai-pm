---
title: only using dedicated GPU memory and not shared GPU memory (using WSL2 Ubuntu)
type: issue
tags:
  - issue
---
# only using dedicated GPU memory and not shared GPU memory (using WSL2 Ubuntu)

**State**: open | **Labels**: none
**Author**: cellerysaunders | **Comments**: 4

I have managed to get this running on a WSL2 ubuntu instance after stuffing around with CUDA packages from NVIDIA.

Now that I am able to generate images I notice that only dedicated GPU memory is used when trying to genrate an image, I am unable to do larger images or more samples as I hit a GPU memory limit.

Anyone know if the shared memory is not suitable or if there is some way to use the entire cards memory?

I am using a 3070ti for reference.
