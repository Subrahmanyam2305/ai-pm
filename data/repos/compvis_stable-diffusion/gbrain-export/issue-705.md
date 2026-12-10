---
title: model initial error
type: issue
tags:
  - issue
---
# model initial error

**State**: open | **Labels**: none
**Author**: wuyuzhe | **Comments**: 1

### questions  when i  run python scripts/txt2img.py  it show this.
- This IS expected if you are initializing CLIPTextModel from the checkpoint of a model trained on another task or with another architecture (e.g. initializing a BertForSequenceClassification model from a BertForPreTraining model).
- This IS NOT expected if you are initializing CLIPTextModel from the checkpoint of a model that you expect to be exactly identical (initializing a BertForSequenceClassification model from a BertForSequenceClassification model).
Killed
