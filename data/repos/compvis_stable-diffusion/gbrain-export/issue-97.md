---
title: Error while running txt2img.py
type: issue
tags:
  - issue
---
# Error while running txt2img.py

**State**: closed | **Labels**: none
**Author**: akshay-ast | **Comments**: 10

Hello, this is the error I get when I try to run the script
- This IS expected if you are initializing CLIPTextModel from the checkpoint of a model trained on another task or with another architecture (e.g. initializing a BertForSequenceClassification model from a BertForPreTraining model).
- This IS NOT expected if you are initializing CLIPTextModel from the checkpoint of a model that you expect to be exactly identical (initializing a BertForSequenceClassification model from a BertForSequenceClassification model).
[1]    10125 killed     python scripts/txt2img.py --prompt  --plms --seed 777
