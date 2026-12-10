---
title: model initial error
type: issue
slug: issue-705
createdAt: '2023-04-21T03:35:26Z'
number: 705
state: open
labels: []
author: wuyuzhe
assignees: []
comments: 1
created_at: '2023-04-21T03:35:26Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/705'
---
# model initial error

**State**: open | **Labels**: none
**Author**: wuyuzhe | **Comments**: 1

### questions  when i  run python scripts/txt2img.py  it show this.
- This IS expected if you are initializing CLIPTextModel from the checkpoint of a model trained on another task or with another architecture (e.g. initializing a BertForSequenceClassification model from a BertForPreTraining model).
- This IS NOT expected if you are initializing CLIPTextModel from the checkpoint of a model that you expect to be exactly identical (initializing a BertForSequenceClassification model from a BertForSequenceClassification model).
Killed
