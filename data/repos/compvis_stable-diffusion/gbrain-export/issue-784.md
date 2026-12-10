---
title: >-
  freezing some blocks in UNet, and has RuntimeError: One of the differentiated
  Tensors does not require grad  error
type: issue
tags:
  - issue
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
