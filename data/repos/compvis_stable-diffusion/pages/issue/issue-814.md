---
title: "# make sure you're logged in with `huggingface-cli login` from torch import autocast from diffusers import StableDiffusionPipeline  pipe = StableDiffusionPipeline.from_pretrained( \t\"CompVis/stable-diffusion-v1-4\",  \tuse_auth_token=True ).to(\"cuda\")  prompt = \"a photo of an astronaut riding a horse on mars\" with autocast(\"cuda\"):     image = pipe(prompt)[\"sample\"][0]        image.save(\"astronaut_rides_horse.png\")"
type: issue
slug: issue-814
createdAt: '2023-12-01T04:41:44Z'
number: 814
state: open
labels: []
author: hnng2
assignees: []
comments: 0
created_at: '2023-12-01T04:41:44Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/814'
---
# # make sure you're logged in with `huggingface-cli login` from torch import autocast from diffusers import StableDiffusionPipeline  pipe = StableDiffusionPipeline.from_pretrained( 	"CompVis/stable-diffusion-v1-4",  	use_auth_token=True ).to("cuda")  prompt = "a photo of an astronaut riding a horse on mars" with autocast("cuda"):     image = pipe(prompt)["sample"][0]        image.save("astronaut_rides_horse.png")

**State**: open | **Labels**: none
**Author**: hnng2 | **Comments**: 0

