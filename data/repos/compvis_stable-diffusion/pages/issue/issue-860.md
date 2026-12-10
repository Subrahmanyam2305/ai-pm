---
title: 'OverflowError: cannot fit ''int'' into an index-sized integer'
type: issue
slug: issue-860
createdAt: '2024-06-26T07:38:06Z'
number: 860
state: open
labels: []
author: zws98
assignees: []
comments: 4
created_at: '2024-06-26T07:38:06Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/860'
---
# OverflowError: cannot fit 'int' into an index-sized integer

**State**: open | **Labels**: none
**Author**: zws98 | **Comments**: 4

when I use the tokenizer, the error occurs: 
Info:File "/home/z/anaconda3/envs/t2v/lib/python3.9/site-packages/transformers/tokenization_utils_base.py", line 3737, in _pad
encoded_inputs["attention_mask"] = encoded_inputs["attention_mask"] + [0] * difference
!:OverflowError: cannot fit 'int' into an index-sized integer

I check the value of "difference" = 1000000000000000019884624838647
