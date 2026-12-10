---
title: >-
  freezing some blocks in UNet, and has RuntimeError: One of the differentiated
  Tensors does not require grad  error
type: issue
slug: issue-784
createdAt: '2023-08-11T12:44:30Z'
number: 784
state: closed
labels: []
author: lingtengqiu
assignees: []
comments: 8
created_at: '2023-08-11T12:44:30Z'
closed_at: '2024-02-29T03:27:54Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/784'
---
# freezing some blocks in UNet, and has RuntimeError: One of the differentiated Tensors does not require grad  error

**State**: closed | **Labels**: none
**Author**: lingtengqiu | **Comments**: 8

I add some code in ddpm to freeze crossattention layer
like following:
```
       if without_crossattn:                                                                                                                                                                                                                                                       
            for m in self.modules():                                                                                                                                                                                                                                                
                if isinstance(m, CrossAttention):                                                                                                                                                                                                                                   
                    for para in m.parameters():                                                                                                                                                                                                                                     
                        para.requires_grad=False   
```
and I face the following error.
``freezing some blocks in UNet, and has RuntimeError: One of the differentiated Tensors does not require grad  error``
