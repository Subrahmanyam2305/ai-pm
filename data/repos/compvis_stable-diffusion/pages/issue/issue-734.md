---
title: How to run it from a .BAT file
type: issue
slug: issue-734
createdAt: '2023-05-24T20:57:30Z'
number: 734
state: closed
labels: []
author: pdavis68
assignees: []
comments: 1
created_at: '2023-05-24T20:57:30Z'
closed_at: '2024-07-04T22:18:13Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/734'
---
# How to run it from a .BAT file

**State**: closed | **Labels**: none
**Author**: pdavis68 | **Comments**: 1

Can someone shed some light on how I can run this from a batch file? Specifically, I'm trying to run it from within a C# application (using a Process.Start() call). I figured I could do something like:

set args=%*
conda env create -f environment.yaml
conda activate ldm 
python scripts/txt2img.py --prompt %args% --ckpt checkpoints\sd-v1-4.ckpt --n_samples 1 --ddim_steps 25 --plms

within the .BAT file, but that doesn't seem to work at all. 

I've tried several variations, but can't seem to come up with a solution. Would appreciate any help. 
