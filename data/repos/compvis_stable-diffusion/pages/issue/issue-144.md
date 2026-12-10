---
title: Loading into img2img.py
type: issue
slug: issue-144
createdAt: '2022-08-31T12:08:53Z'
number: 144
state: closed
labels: []
author: G600854
assignees: []
comments: 6
created_at: '2022-08-31T12:08:53Z'
closed_at: '2022-08-31T18:34:41Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/144'
---
# Loading into img2img.py

**State**: closed | **Labels**: none
**Author**: G600854 | **Comments**: 6

I get the following error when trying to load into img2img.py

- This IS NOT expected if you are initializing CLIPTextModel from the checkpoint of a model that you expect to be exactly identical (initializing a BertForSequenceClassification model from a BertForSequenceClassification model).
Traceback (most recent call last):
  File "scripts/img2img.py", line 293, in <module>
    main()
  File "scripts/img2img.py", line 232, in main
    assert os.path.isfile(opt.init_img)
  File "C:\Users\ <redacted> \.conda\envs\ldm\lib\genericpath.py", line 30, in isfile
    st = os.stat(path)
TypeError: stat: path should be string, bytes, os.PathLike or integer, not NoneType

I am relatively new to Python so if I am doing this wrong please let me know, text2img works perfectly, its not a memory issue as I haven't even been able to get into img2img to even test it.
