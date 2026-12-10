---
title: AssertionError running img2img.py
type: issue
slug: issue-91
createdAt: '2022-08-25T13:24:43Z'
number: 91
state: open
labels: []
author: ahosama
assignees: []
comments: 4
created_at: '2022-08-25T13:24:43Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/91'
---
# AssertionError running img2img.py

**State**: open | **Labels**: none
**Author**: ahosama | **Comments**: 4

I'm running stable diffusion locally, txt2img works well. But I'm getting the following error when I try to run img2img:
  File "scripts/img2img.py", line 293, in <module>
    main()
  File "scripts/img2img.py", line 232, in main
    assert os.path.isfile(opt.init_img)
AssertionError
