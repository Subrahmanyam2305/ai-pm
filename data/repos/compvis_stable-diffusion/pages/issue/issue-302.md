---
title: >-
  OSError: CompVis/stable-diffusion-v1-4 does not appear to have a file named
  config.json.
type: issue
slug: issue-302
createdAt: '2022-09-19T23:06:42Z'
number: 302
state: open
labels: []
author: XavierXiao
assignees: []
comments: 20
created_at: '2022-09-19T23:06:42Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/302'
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
