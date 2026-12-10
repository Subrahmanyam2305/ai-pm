---
title: >-
  OSError: CompVis/stable-diffusion-v1-4 does not appear to have a file named
  config.json.
type: issue
tags:
  - issue
---
# OSError: CompVis/stable-diffusion-v1-4 does not appear to have a file named config.json.

**State**: open | **Labels**: none
**Author**: XavierXiao | **Comments**: 20

When using SD Diffusers, I got errors when running this line

`text_encoder = CLIPTextModel.from_pretrained(
    'CompVis/stable-diffusion-v1-4', subfolder="text_encoder", use_auth_token=True
)`,

where the error is 

`OSError: CompVis/stable-diffusion-v1-4 does not appear to have a file named config.json.`

Any idea on why this happens?
