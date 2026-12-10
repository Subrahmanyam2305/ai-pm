---
title: About decode_firs_stage in sampling.
type: issue
tags:
  - issue
---
# About decode_firs_stage in sampling.

**State**: open | **Labels**: none
**Author**: LoveU3tHousand2 | **Comments**: 2

I 've noticed that 'decode_to_img' function in taming-transformer and vq-vae using decode_code or get_codebook_entry, but in ldm, decode_first_stage is quantize -> decode if not set predict_cid = True, why is this?
What is the difference between quantize->decode and get_codebook_entry->decode?
