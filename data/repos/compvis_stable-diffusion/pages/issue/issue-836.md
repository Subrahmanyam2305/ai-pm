---
title: Multiple API Response from SDXL Model
type: issue
slug: issue-836
createdAt: '2024-03-05T05:48:34Z'
number: 836
state: open
labels: []
author: Anbu-Divum
assignees: []
comments: 0
created_at: '2024-03-05T05:48:34Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/836'
---
# Multiple API Response from SDXL Model

**State**: open | **Labels**: none
**Author**: Anbu-Divum | **Comments**: 0

I have the generative AI stable diffusion SDXL model which is the text to image generation model. Currently, I have created a backend FastAPI script for the SDXL Model which handling multiple requests simultaneously. but However, the model processing one image request at a time (Queue pattern) and which causes delays in response when handling multiple requests.

Is there a solution to expedite the generation of multiple images for concurrent requests?

Thanks in Advance


