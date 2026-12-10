---
title: 'how to implement x-transformers  to make the transformation memory efficient '
type: issue
tags:
  - issue
---
# how to implement x-transformers  to make the transformation memory efficient 

**State**: open | **Labels**: none
**Author**: wtliao | **Comments**: 0

Hi, anyone knows how to use  implement the x-transformers as mentioned in the codebase page to  make the transformation memory efficient? Stable diffusion 2 code base uses [xformers](https://github.com/facebookresearch/xformers) library and it works for me to increase the batchsize from 4 to 12 on A100 GPU. However, I cannot find how to use the x-transformers in this code base for the purpose. I only find a file x_transformer.py """shout-out to https://github.com/lucidrains/x-transformers/tree/main/x_transformers""" that has not been used by any of the function. Anyone has the idea to use it? Is necessary to install [x-transformers](https://github.com/lucidrains/x-transformers) ? Thanks!
