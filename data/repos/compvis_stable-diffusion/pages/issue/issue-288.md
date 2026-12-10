---
title: 'Run img2img.py (TypeError: NoneType)'
type: issue
slug: issue-288
createdAt: '2022-09-16T19:31:12Z'
number: 288
state: open
labels: []
author: matthiaspop
assignees: []
comments: 3
created_at: '2022-09-16T19:31:12Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/288'
---
# Run img2img.py (TypeError: NoneType)

**State**: open | **Labels**: none
**Author**: matthiaspop | **Comments**: 3

Hi out there,

I am a total beginner with python and so on but, when I tried to run the img2img.py application following error hit me.

Traceback (most recent call last):
  File "scripts/orig_scripts/img2img.py", line 296, in <module>
    main()
  File "scripts/orig_scripts/img2img.py", line 233, in main
    assert os.path.isfile(opt.init_img)
  File "C:\Users\Matthias\anaconda3\envs\ldm\lib\genericpath.py", line 30, in isfile
    st = os.stat(path)
TypeError: stat: path should be string, bytes, os.PathLike or integer, not NoneType

Does anyone know, what I'm doing wrong? Do I need a different weight?
I am gladful for any help
