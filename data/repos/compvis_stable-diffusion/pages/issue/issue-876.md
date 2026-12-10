---
title: Confused with nll_loss
type: issue
slug: issue-876
createdAt: '2024-11-26T04:29:43Z'
number: 876
state: open
labels: []
author: haichao2023
assignees: []
comments: 2
created_at: '2024-11-26T04:29:43Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/876'
---
# Confused with nll_loss

**State**: open | **Labels**: none
**Author**: haichao2023 | **Comments**: 2

Is this correct? Sum all pixels and divide by batch_size?
https://github.com/CompVis/stable-diffusion/blob/21f890f9da3cfbeaba8e2ac3c425ee9e998d5229/ldm/modules/losses/contperceptual.py#L57
