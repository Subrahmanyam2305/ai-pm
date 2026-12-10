---
title: No module named 'ldm.util'; 'ldm' is not a package
type: issue
slug: issue-165
createdAt: '2022-09-02T04:50:03Z'
number: 165
state: open
labels: []
author: steve02081504
assignees: []
comments: 3
created_at: '2022-09-02T04:50:03Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/165'
---
# No module named 'ldm.util'; 'ldm' is not a package

**State**: open | **Labels**: none
**Author**: steve02081504 | **Comments**: 3

When I run the script after configuring it, it runs like this
```
E:\stable-diffusion>.\scripts\txt2img.py
[2022-09-02 12:44:09] E:\stable-diffusion\scripts\txt2img.py  -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   eprint(line:60) :: Error when calling Cognitive Face API:
        status_code: 401
        code: 401
        message: Access denied due to invalid subscription key or wrong API endpoint. Make sure to provide a valid key for an active subscription and use a correct regional API endpoint for your resource.

[2022-09-02 12:44:09] E:\stable-diffusion\scripts\txt2img.py  -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   eprint(line:60) :: img_url:https://raw.githubusercontent.com/Microsoft/Cognitive-Face-Windows/master/Data/detection1.jpg
[2022-09-02 12:44:09] E:\stable-diffusion\scripts\txt2img.py  -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   eprint(line:60) :: Error when calling Cognitive Face API:
        status_code: 401
        code: 401
        message: Access denied due to invalid subscription key or wrong API endpoint. Make sure to provide a valid key for an active subscription and use a correct regional API endpoint for your resource.

[2022-09-02 12:44:09] E:\stable-diffusion\scripts\txt2img.py  -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   -   eprint(line:60) :: img_url:/data1/mingmingzhao/label/data_sets_teacher_1w/47017613_1510574400_out-video-jzc70f41fa6f7145b4b66738f81f082b65_f_1510574403268_t_1510575931221.flv_0001.jpg
Traceback (most recent call last):
  File "E:\stable-diffusion\scripts\txt2img.py", line 17, in <module>
    from ldm.util import instantiate_from_config
ModuleNotFoundError: No module named 'ldm.util'; 'ldm' is not a package
E:\stable-diffusion>fk
No f**ks given
E:\stable-diffusion>
```
