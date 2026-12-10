---
title: No module named 'imwatermark'
type: issue
slug: issue-139
createdAt: '2022-08-31T01:05:16Z'
number: 139
state: closed
labels: []
author: Neosettler
assignees: []
comments: 11
created_at: '2022-08-31T01:05:16Z'
closed_at: '2023-04-02T16:31:23Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/139'
---
# No module named 'imwatermark'

**State**: closed | **Labels**: none
**Author**: Neosettler | **Comments**: 11

Using Windows 10:

Install git
Install Miniconda3
Miniconda3 console:
conda env create -f environment.yaml
conda activate ldm

txt2img.py --prompt "robot, silver" --W 512 --H 512 --n_samples 1 --n_iter 4 --ddim_steps 50 --seed 435261183 --scale 7.5 --outdir "out" --plms

File "txt2img.py", line 8, in <module>
    from imwatermark import WatermarkEncoder
ModuleNotFoundError: No module named 'imwatermark'

same error even after : pip install imWatermark

What am I missing?
