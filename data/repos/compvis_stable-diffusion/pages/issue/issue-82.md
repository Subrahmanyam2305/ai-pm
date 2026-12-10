---
title: AssertionError when running img2img
type: issue
slug: issue-82
createdAt: '2022-08-25T00:01:22Z'
number: 82
state: closed
labels: []
author: sparta218
assignees: []
comments: 2
created_at: '2022-08-25T00:01:22Z'
closed_at: '2022-08-25T00:26:25Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/82'
---
# AssertionError when running img2img

**State**: closed | **Labels**: none
**Author**: sparta218 | **Comments**: 2

I've been running some img2img prompts all day with no hitch, but a few hours ago I started picking up an AssertionError

> Traceback (most recent call last):
> File "scripts/img2img.py", line 220, in
> assert os.path.isfile(opt.init_img)
> AssertionError

After a while of trying to fix it it began to say that ldm was having syntax errors around some print statements, saying the issue was that parentheses were missing. I tried reinstalling ldm and then it began saying that ldm couldn't be found as a module. I reinstalled the entire env and now I'm back to square one with the AssertionError above.
