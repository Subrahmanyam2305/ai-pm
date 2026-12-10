---
title: Seamless Tileables Texture (Tiling)
type: issue
tags:
  - issue
---
# Seamless Tileables Texture (Tiling)

**State**: open | **Labels**: none
**Author**: denizbinay | **Comments**: 1


I found this code on [gitlab](https://gitlab.com/-/snippets/2395088) to make the output seamless tileable. It works with [diffusers](https://github.com/huggingface/diffusers). But unfortunately I don't know how to include it here. Any Ideas?

```
import torch

def patch_conv(cls):
	init = cls.__init__
	def __init__(self, *args, **kwargs):
		return init(self, *args, **kwargs, padding_mode='circular')
	cls.__init__ = __init__

patch_conv(torch.nn.Conv2d)

from diffusers import StableDiffusionPipeline

pipe = StableDiffusionPipeline.from_pretrained("CompVis/stable-diffusion-v1-4", use_auth_token=YOUR_TOKEN)
pipe.to("cuda")
pipe("a photograph of an astronaut riding a horse")["sample"][0].save("output.png")
```
