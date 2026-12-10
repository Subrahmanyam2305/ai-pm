---
title: question about the attention mask of text embedding
type: issue
slug: issue-779
createdAt: '2023-08-03T12:40:56Z'
number: 779
state: open
labels: []
author: Microbiods
assignees: []
comments: 0
created_at: '2023-08-03T12:40:56Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/779'
---
# question about the attention mask of text embedding

**State**: open | **Labels**: none
**Author**: Microbiods | **Comments**: 0

Hi, I am new to SD, I'd like to ask since the shape of text embedding extracted from CLIP is (bs, 77, 768) when I input this embedding to the UNet to predict noise, do I need to input the 'attention_mask' of this sentence? Or the text embedding has already carried with the padding information from the CLIP text encoder thus it is no need to input the attention_mask? What is the setting of the official SD?

Thanks a lot!
