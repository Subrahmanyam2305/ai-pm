---
title: context_dim and query_dim in CrossAttention
type: issue
slug: issue-511
createdAt: '2022-11-27T20:59:59Z'
number: 511
state: open
labels: []
author: djFatNerd
assignees: []
comments: 0
created_at: '2022-11-27T20:59:59Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/511'
---
# context_dim and query_dim in CrossAttention

**State**: open | **Labels**: none
**Author**: djFatNerd | **Comments**: 0

class CrossAttention(nn.Module):
    def __init__(self, query_dim, context_dim=None, heads=8, dim_head=64, dropout=0.):
        super().__init__()

Hi, I am having some trouble setting the dimensions for modules in my code.

Could you please tell me how should I set "query_dim" and "context_dim" if  I were to use this function to calculate the cross attention between a feature map **X** and a **text**?

Is "query_dim" is the dimension of the feature map?
Is "context_dim" the dimension of the tensor I get after feeding a text into an text encoder?

Thank you so much!

