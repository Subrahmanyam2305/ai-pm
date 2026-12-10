---
title: No module named 'imwatermark'
type: issue
tags:
  - issue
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
