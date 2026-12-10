---
title: "# make sure you're logged in with `huggingface-cli login` from torch import autocast from diffusers import StableDiffusionPipeline  pipe = StableDiffusionPipeline.from_pretrained( \t\"CompVis/stable-diffusion-v1-4\",  \tuse_auth_token=True ).to(\"cuda\")  prompt = \"a photo of an astronaut riding a horse on mars\" with autocast(\"cuda\"):     image = pipe(prompt)[\"sample\"][0]        image.save(\"astronaut_rides_horse.png\")"
type: issue
slug: issue-716
createdAt: '2023-05-05T10:02:21Z'
number: 716
state: open
labels: []
author: monteza24
assignees: []
comments: 1
created_at: '2023-05-05T10:02:21Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/716'
---
# # make sure you're logged in with `huggingface-cli login` from torch import autocast from diffusers import StableDiffusionPipeline  pipe = StableDiffusionPipeline.from_pretrained( 	"CompVis/stable-diffusion-v1-4",  	use_auth_token=True ).to("cuda")  prompt = "a photo of an astronaut riding a horse on mars" with autocast("cuda"):     image = pipe(prompt)["sample"][0]        image.save("astronaut_rides_horse.png")

**State**: open | **Labels**: none
**Author**: monteza24 | **Comments**: 1

![images (14)](https://user-images.githubusercontent.com/132659584/236429624-b5cd36cc-0330-4312-884f-08e4a619e480.jpeg)

