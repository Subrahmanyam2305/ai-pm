---
title: 'ImportError: cannot import name ''SAFE_WEIGHTS_NAME'' from ''transformers.utils'''
type: issue
slug: issue-706
createdAt: '2023-04-21T17:51:52Z'
number: 706
state: open
labels: []
author: bossman919
assignees: []
comments: 2
created_at: '2023-04-21T17:51:52Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/706'
---
# ImportError: cannot import name 'SAFE_WEIGHTS_NAME' from 'transformers.utils'

**State**: open | **Labels**: none
**Author**: bossman919 | **Comments**: 2

I get the following error when I try the test prompt "python scripts/txt2img.py --prompt "a close-up portrait of a cat by pablo picasso, vivid, abstract art, colorful, vibrant" --plms --n_iter 5 --n_samples 1"


ImportError: cannot import name 'SAFE_WEIGHTS_NAME' from 'transformers.utils' (C:\Users\georg\.conda\envs\ldm\lib\site-packages\transformers\utils\__init__.py)
