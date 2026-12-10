---
title: How to load StableDiffusionPipeline cache
type: issue
tags:
  - issue
---
# How to load StableDiffusionPipeline cache

**State**: open | **Labels**: none
**Author**: sFinOe | **Comments**: 0

I'm loading the safetensors checkpoint using StableDiffusionPipeline.from_single_file(./model.safetensors), but the first time the pipeline downloads `openai/clip-vit-large-patch14` and `CompVis/stable-diffusion-safety-checker`. The issue is I'm using a serverless GPU and every time I want to generate an image, it needs to download the models.

Is there any solution to load them locally for lower latency?
