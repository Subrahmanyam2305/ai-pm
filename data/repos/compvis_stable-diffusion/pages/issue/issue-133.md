---
title: Stuck at loading checkpoint AWS AMI
type: issue
slug: issue-133
createdAt: '2022-08-30T13:02:07Z'
number: 133
state: open
labels: []
author: JustinGuese
assignees: []
comments: 0
created_at: '2022-08-30T13:02:07Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/133'
---
# Stuck at loading checkpoint AWS AMI

**State**: open | **Labels**: none
**Author**: JustinGuese | **Comments**: 0

Hi, 
I have created an AWS AMI including the sd-v1-4.cpt, but when I'm starting a machine with it the command that previously worked is stuck at 

`storage = zip_file.get_storage_from_record(name, numel, torch._UntypedStorage).storage()._untyped()`

It is a gpt-3 disk, so reading speed should't be an issue
IOPS 3000, Throughput 125 

any ideas what could be going wrong?
The machine is exactly the same (type), and it works during the first install...

command that had been run: `python scripts/txt2img.py --prompt "an image of a computer drawing itself" --plms --ckpt sd-v1-4.ckpt --skip_grid --n_samples 5 --n_iter 3`

remarks:
- conda env ldm is activated
- was g5.xlarge instance (NVIDIA A10G), 24 GB VRAM
- it ran the first time perfectly, so I guess it not necessarily the machine?

