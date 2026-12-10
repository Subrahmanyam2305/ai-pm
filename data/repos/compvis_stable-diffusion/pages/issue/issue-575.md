---
title: About decode_firs_stage in sampling.
type: issue
slug: issue-575
createdAt: '2023-01-13T02:39:18Z'
number: 575
state: open
labels: []
author: LoveU3tHousand2
assignees: []
comments: 2
created_at: '2023-01-13T02:39:18Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/575'
---
# About decode_firs_stage in sampling.

**State**: open | **Labels**: none
**Author**: LoveU3tHousand2 | **Comments**: 2

I 've noticed that 'decode_to_img' function in taming-transformer and vq-vae using decode_code or get_codebook_entry, but in ldm, decode_first_stage is quantize -> decode if not set predict_cid = True, why is this?
What is the difference between quantize->decode and get_codebook_entry->decode?
