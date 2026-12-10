---
title: Automatically put image generation parameters into the images metadata
type: issue
slug: issue-119
createdAt: '2022-08-29T15:40:11Z'
number: 119
state: open
labels: []
author: DasWookie
assignees: []
comments: 2
created_at: '2022-08-29T15:40:11Z'
url: 'https://github.com/CompVis/stable-diffusion/issues/119'
---
# Automatically put image generation parameters into the images metadata

**State**: open | **Labels**: none
**Author**: DasWookie | **Comments**: 2

It would be wonderful if the prompt for an image would automatically be saved into the images metadata. With popular and much liked images, a hugely repetitive ask is people requesting what prompt was used for the image generation.

It would also be terrific if the rest of the info for arguments passed in could also be embedded into the image. The most popular however would have to be the prompt.

something like adding after the watermark, but before the file save, some code like this for txt2img:
img.info["Prompt"] = opt.prompt
img.info["Model"] = opt.ckpt
img.info["Scale"] = opt.scale
img.info["Steps"] = opt.ddim_steps
img.info["Seed"] = seed_everything
img.info["Height"] = opt.H
img.info["Width"] = opt.W
img.info["Factor"] = opt.f
img.info["Channels"] = opt.C
img.info["Number of Samples"] = opt.n_samples
img.info["Skip Save"] = opt.skip_save
img.info["Skip Grid"] = opt.skip_grid
img.info["Config"] = opt.config
img.info["Output Directory"] = opt.outdir
img.info["Number of Rows"] = opt.n_rows
img.info["Iterations"] = opt.n_iter
if opt.laion400m:
  img.info["laion400m"] = "True"
if opt.plms:
  img.info["PLMS"] = "True"
if opt.from_file:
  img.info["Prompt File"] = opt.from_file
if opt.fixed_code:
  img.info["Fixed Input"] = opt.fixed_code
if opt.precision:
  img.info["Precision Scope"] = opt.precision

...and for img2img:
Image.info["Prompt"] = opt.prompt
Image.info["Input Image File"] = opt.init-img
Image.info["Output Directory"] = opt.outdir
Image.info["Skip Save"] = opt.skip_save
Image.info["Skip Grid"] = opt.skip_grid
Image.info["Number of Sampling Steps"] = opt.ddim_steps
Image.info["Deterministic ETA Sampling"] = opt.ddim_eta
Image.info["Iterations"] = opt.n_iter
Image.info["Channels"] = opt.C
Image.info["Factor"] = opt.f
Image.info["Number of Samples"] = opt.n_samples
Image.info["Number of Rows"] = opt.n_rows
Image.info["Scale"] = opt.scale
Image.info["Strength"] = opt.strength
Image.info["Config"] = opt.config
Image.info["Model"] = opt.ckpt
Image.info["Seed"] = seed_everything
if opt.laion400m:
  Image.info["laion400m"] = "True"
if opt.plms:
  Image.info["PLMS"] = "True"
if opt.from_file:
  Image.info["Prompt File"] = opt.from_file
if opt.fixed_code:
  Image.info["Fixed Input"] = opt.fixed_code
if opt.precision:
  Image.info["Precision Scope"] = opt.precision

I tried to test the changes, but without a GPU that can run the code yet, and CPU generation taking FOREVER I wasn't able to test to see if this code worked, but I figured if not maybe it would help get it included perhaps.
