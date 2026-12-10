---
title: Set n_samples to 1 by default
type: issue
slug: issue-66
createdAt: '2022-08-23T15:16:59Z'
number: 66
state: open
labels: []
author: darthdeus
assignees: []
comments: 12
created_at: '2022-08-23T15:16:59Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/66'
---
# Set n_samples to 1 by default

**State**: open | **Labels**: none
**Author**: darthdeus | **Comments**: 12

The defaults of `n_samples=3` and `n_iter=2` cause a out of memory error on a RTX 2080/3060 that have 11/12GB VRAM respectively, which is completely unnecessary because the model fits fine with batch size of 1.

This seems to be a constant question everywhere and people are just running the model with defaults that have unnecessarily high memory consumption. The following command OOMs on a 12GB RTX 3060

```
python scripts/txt2img.py --prompt "a photograph of an astronaut riding a horse" --plms 
```

but this works fine

```
python scripts/txt2img.py --prompt "a photograph of an astronaut riding a horse" --plms --n_samples=1
```
