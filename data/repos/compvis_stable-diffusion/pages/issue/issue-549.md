---
title: Segmentation fault (core dumped)
type: issue
slug: issue-549
createdAt: '2022-12-24T22:43:15Z'
number: 549
state: open
labels: []
author: karser
assignees: []
comments: 7
created_at: '2022-12-24T22:43:15Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/549'
---
# Segmentation fault (core dumped)

**State**: open | **Labels**: none
**Author**: karser | **Comments**: 7

Hello,

I'm running on Linux Mint 20.3 Una (Ubuntu 20.04 based).
I followed through with all the instructions in Requirements, everything went well without an error.

I tried running with anaconda and miniconda, but always get the same error:
```
python scripts/txt2img.py --prompt "a photograph of an astronaut riding a horse" --plms 
Segmentation fault (core dumped)
```

Even without parameters, I'm still getting this error:
```
python scripts/txt2img.py -h
Segmentation fault (core dumped)
```

Python is from the conda environment
```
python -V
Python 3.8.5
```
