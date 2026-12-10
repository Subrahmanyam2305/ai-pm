---
title: No module named 'ldm.util'; 'ldm' is not a package
type: issue
slug: issue-597
createdAt: '2023-01-28T10:55:14Z'
number: 597
state: open
labels: []
author: Giaagaa
assignees: []
comments: 5
created_at: '2023-01-28T10:55:14Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/597'
---
# No module named 'ldm.util'; 'ldm' is not a package

**State**: open | **Labels**: none
**Author**: Giaagaa | **Comments**: 5

hello everyone, I've reading other issues for this (issues #92 #3)

`(ldm) Giaia@MBP-di-Giada-2 stable-diffusion % python scripts/txt2img.py --prompt “seascape” --plms --ckpt sd-v1-4.ckpt --skip_grid --n_samples 1
[2023-01-28 11:45:16] scripts/txt2img.py  -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   eprint(line:60) :: Error when calling Cognitive Face API:
	status_code: 401
	code: 401
	message: Access denied due to invalid subscription key or wrong API endpoint. Make sure to provide a valid key for an active subscription and use a correct regional API endpoint for your resource.

[2023-01-28 11:45:16] scripts/txt2img.py  -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   eprint(line:60) :: img_url:https://raw.githubusercontent.com/Microsoft/Cognitive-Face-Windows/master/Data/detection1.jpg
[2023-01-28 11:45:16] scripts/txt2img.py  -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   eprint(line:60) :: Error when calling Cognitive Face API:
	status_code: 401
	code: 401
	message: Access denied due to invalid subscription key or wrong API endpoint. Make sure to provide a valid key for an active subscription and use a correct regional API endpoint for your resource.

[2023-01-28 11:45:16] scripts/txt2img.py  -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   eprint(line:60) :: img_url:/data1/mingmingzhao/label/data_sets_teacher_1w/47017613_1510574400_out-video-jzc70f41fa6f7145b4b66738f81f082b65_f_1510574403268_t_1510575931221.flv_0001.jpg
[]
Traceback (most recent call last):
  File "scripts/txt2img.py", line 17, in <module>
    from ldm.util import instantiate_from_config
ModuleNotFoundError: No module named 'ldm.util'; 'ldm' is not a package`

but I can't solve it. 
I have already performed `pip install -e .` and all package.
I tried moving one folder above the text2image.py but nothing happens. 
